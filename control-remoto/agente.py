#!/usr/bin/env python3
"""Control remoto: agente de PC.

Corre en la computadora que se quiere controlar. Sirve una pagina web
(carpeta web/) y un WebSocket por el que manda la pantalla como imagenes
JPEG y recibe los movimientos de mouse y teclado del celular.

Por defecto publica la pagina en internet con un tunel rapido de
Cloudflare (cloudflared). Con --local solo queda disponible en la red WiFi.
"""
import argparse
import asyncio
import array
import base64
import collections
import fractions
import hmac
import ipaddress
import io
import json
import math
import os
import platform
import re
import secrets
import shutil
import socket
import subprocess
import sys
import tarfile
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import uuid
import webbrowser
import zlib
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

if sys.platform == "win32":
    # Que la captura y el mouse usen los mismos pixeles fisicos con escalado de Windows.
    try:
        import ctypes

        ctypes.windll.shcore.SetProcessDpiAwareness(2)
    except Exception:
        pass

for _flujo in (sys.stdout, sys.stderr):
    try:
        _flujo.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
    except Exception:
        pass

import mss
import qrcode
from aiohttp import WSMsgType, web
from PIL import Image, ImageDraw
from pynput.keyboard import Controller as Teclado
from pynput.keyboard import Key
from pynput.mouse import Button
from pynput.mouse import Controller as Mouse

try:  # video en tiempo real (opcional): si falta, se usan solo imagenes JPEG
    import aiortc.codecs.h264 as _h264
    import aiortc.codecs.vpx as _vpx
    import av
    from aiortc import (MediaStreamTrack, RTCConfiguration, RTCIceServer, RTCPeerConnection,
                        RTCSessionDescription, VideoStreamTrack)

    # Los limites de fabrica son bajos para texto de pantalla.
    for _codec in (_vpx, _h264):
        _codec.DEFAULT_BITRATE = 2_000_000
        _codec.MAX_BITRATE = 6_000_000
    HAY_VIDEO = True
except Exception:
    VideoStreamTrack = MediaStreamTrack = object
    HAY_VIDEO = False

try:  # portapapeles (opcional)
    import pyperclip
except Exception:
    pyperclip = None

# Empaquetado como .exe (PyInstaller): la pagina va adentro del ejecutable y los
# archivos propios (clave, cloudflared) quedan en la carpeta del .exe.
CONGELADO = getattr(sys, "frozen", False)
BASE = Path(sys.executable).resolve().parent if CONGELADO else Path(__file__).resolve().parent
WEB = (Path(getattr(sys, "_MEIPASS", BASE)) if CONGELADO else BASE) / "web"
LIMITE_SUBIDA = 2 * 1024 ** 3

CALIDADES = {"low": (960, 35), "mid": (1280, 50), "high": (1920, 70)}
FPS_MAX = 12
FPS_VIDEO = 24
STUN = "stun:stun.l.google.com:19302"

TECLAS = {
    "enter": Key.enter, "esc": Key.esc, "tab": Key.tab, "backspace": Key.backspace,
    "delete": Key.delete, "space": Key.space, "up": Key.up, "down": Key.down,
    "left": Key.left, "right": Key.right, "home": Key.home, "end": Key.end,
    "pageup": Key.page_up, "pagedown": Key.page_down, "win": Key.cmd,
    **{f"f{n}": getattr(Key, f"f{n}") for n in range(1, 13)},
}
MODS = {"ctrl": Key.ctrl, "alt": Key.alt, "shift": Key.shift, "win": Key.cmd}
BOTONES = {"left": Button.left, "right": Button.right, "middle": Button.middle}


def numero(valor, limite):
    """Devuelve valor como float acotado a [-limite, limite], o 0 si no es valido."""
    try:
        x = float(valor)
    except (TypeError, ValueError):
        return 0.0
    if not math.isfinite(x):
        return 0.0
    return max(-limite, min(limite, x))


class Pantalla:
    """Captura de pantalla. Se usa siempre desde un unico hilo.

    Para el video usa, si puede, DXGI Desktop Duplication (dxcam) en Windows,
    que es por hardware y gasta mucha menos CPU. Si no esta disponible o falla,
    vuelve solo a mss. Las imagenes JPEG (modo sin video) siempre usan mss.
    """

    def __init__(self):
        self._sct = None
        self._dx = {}          # una camara dxcam por monitor
        self._dx_ok = None     # None=sin probar, True/False
        self.backend = "mss"

    def _mss(self):
        if self._sct is None:
            self._sct = (getattr(mss, "MSS", None) or mss.mss)()
        return self._sct

    def monitores(self):
        return list(self._mss().monitors[1:])

    def _camara_dx(self, indice):
        """Camara dxcam para ese monitor, o None si DXGI no sirve en esta PC."""
        if self._dx_ok is False or sys.platform != "win32":
            return None
        try:
            import dxcam
        except Exception:
            self._dx_ok = False
            return None
        cam = self._dx.get(indice)
        if cam is None:
            try:
                cam = dxcam.create(output_idx=indice, output_color="RGB")
                if cam is None:
                    raise RuntimeError("sin salida DXGI")
            except Exception:
                self._dx_ok = False
                return None
            self._dx[indice] = cam
        return cam

    def capturar(self, indice, ancho_max, calidad, firma_previa):
        mons = self.monitores()
        indice = max(0, min(indice, len(mons) - 1))
        mon = mons[indice]
        toma = self._mss().grab(mon)
        crudo = toma.bgra
        firma = (zlib.adler32(crudo), indice, ancho_max, calidad)
        if firma == firma_previa:
            return None, firma, mon
        img = Image.frombytes("RGB", toma.size, crudo, "raw", "BGRX")
        if img.width > ancho_max:
            alto = max(1, round(img.height * ancho_max / img.width))
            img = img.resize((ancho_max, alto), Image.BILINEAR)
        salida = io.BytesIO()
        img.save(salida, "JPEG", quality=calidad)
        return salida.getvalue(), firma, mon

    def _achicar(self, img, ancho_max):
        ancho = min(img.width, ancho_max)
        alto = round(img.height * ancho / img.width)
        ancho, alto = max(2, ancho - ancho % 2), max(2, alto - alto % 2)
        if (ancho, alto) != img.size:
            img = img.resize((ancho, alto), Image.BILINEAR)
        return img

    def capturar_video(self, indice, ancho_max, firma_previa):
        """Devuelve (imagen PIL de lados pares, firma). imagen es None si no cambio nada."""
        mons = self.monitores()
        indice = max(0, min(indice, len(mons) - 1))
        mon = mons[indice]

        cam = self._camara_dx(indice)
        if cam is not None:
            try:
                cuadro = cam.grab()  # None = no cambio desde la toma anterior
                if cuadro is None:
                    return None, (firma_previa if isinstance(firma_previa, tuple) else ("dx",))
                alto_px, ancho_px = cuadro.shape[0], cuadro.shape[1]
                # Si el tamano no coincide con el monitor (ej. indices distintos), usar mss.
                if (ancho_px, alto_px) == (mon["width"], mon["height"]):
                    if self.backend != "dxgi":
                        self.backend = "dxgi"
                    img = Image.fromarray(cuadro)
                    return self._achicar(img, ancho_max), ("dx",)
                self._dx_ok = False  # tamano raro: dejar DXGI y seguir con mss
            except Exception:
                self._dx_ok = False  # cualquier falla de DXGI: volver a mss sin cortar

        toma = self._mss().grab(mon)
        crudo = toma.bgra
        firma = (zlib.adler32(crudo), indice, ancho_max)
        if firma == firma_previa:
            return None, firma
        img = Image.frombytes("RGB", toma.size, crudo, "raw", "BGRX")
        return self._achicar(img, ancho_max), firma


class PistaPantalla(VideoStreamTrack):
    """Pista de video WebRTC con la pantalla."""

    def __init__(self, agente, estado):
        super().__init__()
        self.agente = agente
        self.estado = estado
        self.firma = None
        self.cuadro = None
        self.inicio = None
        self.intento = 0.0   # ultima captura
        self.enviado = 0.0   # ultimo cuadro entregado

    async def recv(self):
        if self.inicio is None:
            self.inicio = time.monotonic()
        while True:
            falta = self.intento + 1 / FPS_VIDEO - time.monotonic()
            if falta > 0:
                await asyncio.sleep(falta)
            self.intento = time.monotonic()
            ancho = CALIDADES[self.estado["calidad"]][0]
            img, self.firma = await self.agente._captura(
                self.agente.pantalla.capturar_video, self.estado["mon"], ancho, self.firma)
            if img is not None:
                self.cuadro = img
                break
            # Pantalla quieta: repetir el ultimo cuadro solo 4 veces por segundo.
            if self.cuadro is not None and time.monotonic() - self.enviado >= 0.25:
                break
        self.enviado = time.monotonic()
        cuadro = av.VideoFrame.from_image(self.cuadro)
        cuadro.pts = int((self.enviado - self.inicio) * 90000)
        cuadro.time_base = fractions.Fraction(1, 90000)
        return cuadro


class FuenteSonido:
    """Graba en un hilo lo que suena por los parlantes de la PC (bloques de 20 ms)."""

    BLOQUE = 960  # muestras por bloque a 48 kHz

    def __init__(self):
        self.cola = collections.deque(maxlen=10)
        self.error = None
        self.activo = True
        threading.Thread(target=self._hilo, daemon=True).start()

    def _hilo(self):
        try:
            if os.environ.get("CONTROL_REMOTO_SONIDO_PRUEBA"):
                self._tono()
                return
            if sys.platform == "win32":
                import ctypes

                ctypes.windll.ole32.CoInitializeEx(None, 0)
            import warnings

            import numpy as np
            import soundcard as sc

            warnings.filterwarnings("ignore", category=sc.SoundcardRuntimeWarning)
            parlante = sc.default_speaker()
            entrada = sc.get_microphone(id=str(parlante.name), include_loopback=True)
            with entrada.recorder(samplerate=48000, channels=2, blocksize=self.BLOQUE) as grabador:
                while self.activo:
                    datos = grabador.record(numframes=self.BLOQUE)
                    self.cola.append((np.clip(datos, -1, 1) * 32767).astype("<i2").tobytes())
        except Exception as e:
            self.error = e
            print(f"Aviso: no se puede transmitir el sonido de la PC ({e!r}).")

    def _tono(self):
        """Tono de prueba, para verificar la transmision sin placa de sonido."""
        fase = 0
        while self.activo:
            bloque = array.array("h")
            for _ in range(self.BLOQUE):
                v = int(8000 * math.sin(fase * 2 * math.pi * 440 / 48000))
                bloque.extend((v, v))
                fase += 1
            self.cola.append(bloque.tobytes())
            time.sleep(0.02)


class PistaSonido(MediaStreamTrack):
    """Pista de audio WebRTC con el sonido de la PC."""

    kind = "audio"
    SILENCIO = bytes(FuenteSonido.BLOQUE * 4)

    def __init__(self, fuente):
        super().__init__()
        self.fuente = fuente
        self.inicio = None
        self.n = 0

    async def recv(self):
        if self.inicio is None:
            self.inicio = time.monotonic()
            self.fuente.cola.clear()
        self.n += 1
        espera = self.inicio + self.n * 0.02 - time.monotonic()
        if espera > 0:
            await asyncio.sleep(espera)
        try:
            pcm = self.fuente.cola.popleft()
        except IndexError:  # nada sonando: WASAPI no entrega datos durante el silencio
            pcm = self.SILENCIO
        cuadro = av.AudioFrame(format="s16", layout="stereo", samples=FuenteSonido.BLOQUE)
        cuadro.planes[0].update(pcm)
        cuadro.sample_rate = 48000
        cuadro.pts = self.n * FuenteSonido.BLOQUE
        cuadro.time_base = fractions.Fraction(1, 48000)
        return cuadro


def carpeta_compartida():
    """Carpeta de la PC para intercambiar archivos con el celular."""
    base = Path.home() / "Downloads"
    if not base.is_dir():
        base = Path.home()
    carpeta = base / "ControlRemoto"
    carpeta.mkdir(exist_ok=True)
    return carpeta


def nombre_seguro(nombre):
    """Solo el nombre del archivo, sin rutas ni caracteres que Windows rechaza."""
    nombre = re.sub(r'[\x00-\x1f<>:"/\\|?*]', "_", str(nombre)).strip(" .")
    return nombre[:150]


class Entrada:
    """Mouse y teclado. Se usa siempre desde un unico hilo."""

    def __init__(self):
        self.mouse = Mouse()
        self.teclado = Teclado()
        self.apretados = set()

    def posicion(self):
        return self.mouse.position

    def mover_a(self, x, y):
        self.mouse.position = (int(x), int(y))

    def mover(self, dx, dy, mon):
        x, y = self.mouse.position
        x = max(mon["left"], min(mon["left"] + mon["width"] - 1, x + dx))
        y = max(mon["top"], min(mon["top"] + mon["height"] - 1, y + dy))
        self.mouse.position = (int(x), int(y))

    def boton(self, nombre, abajo):
        b = BOTONES.get(nombre)
        if b is None:
            return
        if abajo:
            self.mouse.press(b)
            self.apretados.add(b)
        else:
            self.mouse.release(b)
            self.apretados.discard(b)

    def clic(self, nombre, veces):
        b = BOTONES.get(nombre)
        if b is not None:
            self.mouse.click(b, max(1, min(3, veces)))

    def rueda(self, dx, dy):
        self.mouse.scroll(int(dx), int(dy))

    def texto(self, s):
        self.teclado.type(s)

    def tecla(self, nombre, mods):
        tecla = TECLAS.get(nombre)
        if tecla is None and isinstance(nombre, str) and len(nombre) == 1:
            tecla = nombre
        if tecla is None:
            return
        activos = [MODS[m] for m in mods if m in MODS]
        for m in activos:
            self.teclado.press(m)
        try:
            self.teclado.press(tecla)
            self.teclado.release(tecla)
        finally:
            for m in reversed(activos):
                self.teclado.release(m)

    def soltar_todo(self):
        for b in list(self.apretados):
            try:
                self.mouse.release(b)
            except Exception:
                pass
        self.apretados.clear()


class Agente:
    def __init__(self, token, stun=False, sonido=True):
        self.token = token
        self.stun = stun
        self.sonido = FuenteSonido() if (sonido and HAY_VIDEO) else None
        self.carpeta = carpeta_compartida()
        self.clip = False
        if pyperclip is not None:
            try:  # en Linux hace falta xclip o similar
                pyperclip.paste()
                self.clip = True
            except Exception:
                pass
        self.pantalla = Pantalla()
        self.entrada = Entrada()
        self.hilo_captura = ThreadPoolExecutor(1)
        self.hilo_entrada = ThreadPoolExecutor(1)
        self.activo = None  # WebSocket que tiene el control

    async def _entrada(self, fn, *args):
        return await asyncio.get_running_loop().run_in_executor(self.hilo_entrada, fn, *args)

    async def _captura(self, fn, *args):
        return await asyncio.get_running_loop().run_in_executor(self.hilo_captura, fn, *args)

    async def pagina(self, request):
        return web.FileResponse(
            WEB / "index.html",
            headers={"Cache-Control": "no-store", "Referrer-Policy": "no-referrer"},
        )

    async def ws(self, request):
        ws = web.WebSocketResponse(heartbeat=20, max_msg_size=1024 * 1024)
        await ws.prepare(request)

        try:
            primero = await ws.receive(timeout=10)
            datos = json.loads(primero.data) if primero.type == WSMsgType.TEXT else {}
        except Exception:
            datos = {}
        dado = datos.get("token") if isinstance(datos, dict) else None
        if not isinstance(dado, str) or not hmac.compare_digest(dado.encode(), self.token.encode()):
            await asyncio.sleep(1)
            await ws.close(code=4001, message=b"token")
            return ws

        if self.activo is not None and not self.activo.closed:
            await self.activo.close(code=4002, message=b"reemplazado")
        self.activo = ws
        print(f"[{time.strftime('%H:%M:%S')}] Se conecto un dispositivo.")

        mons = await self._captura(self.pantalla.monitores)
        estado = {"mon": 0, "calidad": "mid", "ack": asyncio.Event(), "geo": mons[0], "n": len(mons),
                  "video": False, "pc": None, "ws": ws}
        await ws.send_json({"t": "hello", "monitors": len(mons), "mon": 0,
                            "w": mons[0]["width"], "h": mons[0]["height"],
                            "video": HAY_VIDEO, "stun": STUN if self.stun else None,
                            "audio": self._hay_sonido(), "clip": self.clip})
        transmision = asyncio.create_task(self._transmitir(ws, estado))
        try:
            async for msg in ws:
                if msg.type != WSMsgType.TEXT:
                    continue
                try:
                    m = json.loads(msg.data)
                    if isinstance(m, dict):
                        await self._orden(m, estado)
                except Exception as e:  # una orden mala no corta la sesion
                    print(f"Orden ignorada: {e!r}")
        finally:
            transmision.cancel()
            await self._cerrar_video(estado)
            await self._entrada(self.entrada.soltar_todo)
            if self.activo is ws:
                self.activo = None
            print(f"[{time.strftime('%H:%M:%S')}] Dispositivo desconectado.")
        return ws

    def _hay_sonido(self):
        return self.sonido is not None and self.sonido.error is None

    # ---------- archivos ----------

    def _autorizado(self, request):
        dado = request.headers.get("X-Clave", "")
        return hmac.compare_digest(dado.encode(), self.token.encode())

    def _listar(self):
        archivos = [f for f in self.carpeta.iterdir() if f.is_file() and not f.name.endswith(".part")]
        archivos.sort(key=lambda f: f.stat().st_mtime, reverse=True)
        return [{"n": f.name, "tam": f.stat().st_size} for f in archivos[:200]]

    async def archivos(self, request):
        if not self._autorizado(request):
            return web.Response(status=403)
        return web.json_response({"carpeta": str(self.carpeta), "archivos": self._listar()},
                                 headers={"Cache-Control": "no-store"})

    async def info(self, request):
        """Datos de la PC para la app: MAC (para Wake-on-LAN) y nombre."""
        if not self._autorizado(request):
            return web.Response(status=403)
        n = uuid.getnode()
        mac = ":".join(f"{(n >> b) & 0xff:02x}" for b in range(40, -1, -8))
        # Si getnode() inventó una MAC (bit 'local' en el primer byte), no sirve para WoL.
        confiable = not (n >> 40) & 0x01
        return web.json_response(
            {"mac": mac if confiable else None, "host": socket.gethostname()},
            headers={"Cache-Control": "no-store"})

    async def bajar(self, request):
        if not self._autorizado(request):
            return web.Response(status=403)
        nombre = nombre_seguro(request.match_info["nombre"])
        ruta = self.carpeta / nombre
        if not nombre or ruta.parent != self.carpeta or not ruta.is_file():
            return web.Response(status=404)
        return web.FileResponse(ruta, headers={"Cache-Control": "no-store"})

    async def subir(self, request):
        if not self._autorizado(request):
            return web.Response(status=403)
        nombre = nombre_seguro(urllib.parse.unquote(request.headers.get("X-Nombre", "")))
        if not nombre:
            return web.Response(status=400)
        destino = self.carpeta / nombre
        n = 1
        while destino.exists():  # no pisar archivos existentes
            destino = self.carpeta / f"{Path(nombre).stem} ({n}){Path(nombre).suffix}"
            n += 1
        parcial = destino.with_name(destino.name + ".part")
        total = 0
        try:
            with open(parcial, "wb") as f:
                async for trozo in request.content.iter_chunked(256 * 1024):
                    total += len(trozo)
                    if total > LIMITE_SUBIDA:
                        raise ValueError("archivo demasiado grande")
                    f.write(trozo)
            parcial.replace(destino)
        except Exception:
            parcial.unlink(missing_ok=True)
            return web.Response(status=413 if total > LIMITE_SUBIDA else 500)
        print(f"[{time.strftime('%H:%M:%S')}] Archivo recibido: {destino}")
        return web.json_response({"n": destino.name})

    async def _cerrar_video(self, estado):
        pc, estado["pc"], estado["video"] = estado["pc"], None, False
        if pc is not None:
            try:
                await pc.close()
            except Exception:
                pass

    async def _negociar_video(self, estado, sdp):
        """Responde la oferta WebRTC del celular con una pista de la pantalla."""
        ws = estado["ws"]
        await self._cerrar_video(estado)
        servidores = [RTCIceServer(urls=STUN)] if self.stun else []
        pc = RTCPeerConnection(RTCConfiguration(iceServers=servidores))
        estado["pc"] = pc

        @pc.on("connectionstatechange")
        async def _cambio():
            if pc.connectionState in ("failed", "closed") and estado["pc"] is pc:
                await self._cerrar_video(estado)
                if not ws.closed:
                    await ws.send_json({"t": "rtc-off"})

        try:
            pc.addTrack(PistaPantalla(self, estado))
            if self._hay_sonido() and "m=audio" in sdp:
                pc.addTrack(PistaSonido(self.sonido))
            await pc.setRemoteDescription(RTCSessionDescription(sdp=sdp, type="offer"))
            await pc.setLocalDescription(await pc.createAnswer())
            await ws.send_json({"t": "rtc-answer", "sdp": pc.localDescription.sdp})
        except Exception as e:
            print(f"No se pudo iniciar el video, se sigue con imagenes: {e!r}")
            if estado["pc"] is pc:
                await self._cerrar_video(estado)
            if not ws.closed:
                await ws.send_json({"t": "rtc-off"})

    async def _orden(self, m, estado):
        t = m.get("t")
        mon = estado["geo"]
        e = self.entrada
        if t == "ack":
            estado["ack"].set()
        elif t == "ping":
            await estado["ws"].send_json({"t": "pong", "ts": m.get("ts")})
        elif t == "move":
            await self._entrada(e.mover, numero(m.get("dx"), 5000), numero(m.get("dy"), 5000), mon)
        elif t == "pos":
            x = max(0.0, min(1.0, numero(m.get("x"), 1)))
            y = max(0.0, min(1.0, numero(m.get("y"), 1)))
            await self._entrada(e.mover_a, mon["left"] + x * (mon["width"] - 1),
                                mon["top"] + y * (mon["height"] - 1))
        elif t == "btn":
            await self._entrada(e.boton, m.get("b"), bool(m.get("down")))
        elif t == "click":
            await self._entrada(e.clic, m.get("b", "left"), int(numero(m.get("n", 1), 3)))
        elif t == "scroll":
            await self._entrada(e.rueda, numero(m.get("dx"), 20), numero(m.get("dy"), 20))
        elif t == "text":
            s = m.get("s")
            if isinstance(s, str) and s:
                await self._entrada(e.texto, s[:500])
        elif t == "key":
            mods = m.get("mods") if isinstance(m.get("mods"), list) else []
            await self._entrada(e.tecla, m.get("k"), mods)
        elif t == "clip-get" and self.clip:
            try:
                texto = await self._entrada(pyperclip.paste)
            except Exception:
                texto = ""
            await estado["ws"].send_json({"t": "clip", "s": str(texto or "")[:200_000]})
        elif t == "clip-set" and self.clip:
            if isinstance(m.get("s"), str):
                await self._entrada(pyperclip.copy, m["s"][:200_000])
                if m.get("pegar"):
                    await self._entrada(e.tecla, "v", ["ctrl"])
                await estado["ws"].send_json({"t": "clip-ok"})
        elif t == "rtc-offer":
            if HAY_VIDEO and isinstance(m.get("sdp"), str):
                asyncio.create_task(self._negociar_video(estado, m["sdp"]))
        elif t == "rtc-stop":
            await self._cerrar_video(estado)
        elif t == "cfg":
            if "video" in m:  # el celular avisa cuando ya esta mostrando el video
                estado["video"] = bool(m["video"]) and estado["pc"] is not None
            if m.get("q") in CALIDADES:
                estado["calidad"] = m["q"]
            if "mon" in m:
                estado["mon"] = int(numero(m["mon"], 16)) % estado["n"]

    async def _transmitir(self, ws, estado):
        firma = None
        cursor_previo = None
        mon_previo = None
        while not ws.closed:
            inicio = time.monotonic()
            en_video = estado["video"]
            if en_video:
                mons = await self._captura(self.pantalla.monitores)
                jpeg, firma, mon = None, None, mons[min(estado["mon"], len(mons) - 1)]
            else:
                ancho, calidad = CALIDADES[estado["calidad"]]
                jpeg, firma, mon = await self._captura(
                    self.pantalla.capturar, estado["mon"], ancho, calidad, firma)
            estado["geo"] = mon
            clave_mon = (estado["mon"], mon["width"], mon["height"])
            if clave_mon != mon_previo:
                mon_previo = clave_mon
                await ws.send_json({"t": "mon", "mon": estado["mon"],
                                    "w": mon["width"], "h": mon["height"]})

            px, py = await self._entrada(self.entrada.posicion)
            cursor = (round((px - mon["left"]) / max(1, mon["width"] - 1), 4),
                      round((py - mon["top"]) / max(1, mon["height"] - 1), 4))
            if cursor != cursor_previo:
                cursor_previo = cursor
                await ws.send_json({"t": "cur", "x": cursor[0], "y": cursor[1]})

            if jpeg is not None:
                estado["ack"].clear()
                await ws.send_bytes(jpeg)
                try:  # no mandar otra imagen hasta que el celular dibuje esta
                    await asyncio.wait_for(estado["ack"].wait(), 5)
                except asyncio.TimeoutError:
                    pass
            resto = 1 / (30 if en_video else FPS_MAX) - (time.monotonic() - inicio)
            await asyncio.sleep(max(0.005, resto))


# ---------- tunel de Cloudflare ----------

def _nombre_descarga():
    sistema = platform.system()
    maquina = platform.machine().lower()
    arm = maquina in ("arm64", "aarch64")
    if sistema == "Windows":
        return "cloudflared-windows-amd64.exe"
    if sistema == "Darwin":
        return "cloudflared-darwin-arm64.tgz" if arm else "cloudflared-darwin-amd64.tgz"
    return "cloudflared-linux-arm64" if arm else "cloudflared-linux-amd64"


def buscar_cloudflared():
    en_path = shutil.which("cloudflared")
    if en_path:
        return en_path
    exe = BASE / "bin" / ("cloudflared.exe" if sys.platform == "win32" else "cloudflared")
    if exe.exists():
        return str(exe)
    nombre = _nombre_descarga()
    url = f"https://github.com/cloudflare/cloudflared/releases/latest/download/{nombre}"
    print("Descargando cloudflared (solo la primera vez, unos 20-40 MB)...")
    exe.parent.mkdir(exist_ok=True)
    temporal = exe.parent / (nombre + ".part")
    urllib.request.urlretrieve(url, temporal)
    if nombre.endswith(".tgz"):
        with tarfile.open(temporal) as tar:
            miembro = tar.getmember("cloudflared")
            with tar.extractfile(miembro) as origen, open(exe, "wb") as destino:
                shutil.copyfileobj(origen, destino)
        temporal.unlink()
    else:
        temporal.replace(exe)
    if sys.platform != "win32":
        exe.chmod(0o755)
    return str(exe)


def abrir_tunel(puerto, espera=60):
    """Lanza cloudflared y devuelve (proceso, url publica)."""
    exe = buscar_cloudflared()
    proc = subprocess.Popen(
        [exe, "tunnel", "--no-autoupdate", "--url", f"http://127.0.0.1:{puerto}"],
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL,
        text=True, encoding="utf-8", errors="replace",
    )
    encontrada = []
    listo = threading.Event()
    ultimas = []

    def leer():
        for linea in proc.stdout:  # hay que seguir leyendo para que no se trabe
            ultimas.append(linea.rstrip())
            del ultimas[:-15]
            if not encontrada:
                m = re.search(r"https://[a-z0-9-]+\.trycloudflare\.com", linea)
                if m:
                    encontrada.append(m.group(0))
                    listo.set()
        listo.set()

    threading.Thread(target=leer, daemon=True).start()
    listo.wait(espera)
    if not encontrada:
        proc.terminate()
        raise RuntimeError("No se pudo abrir el tunel de Cloudflare.\n" + "\n".join(ultimas))
    return proc, encontrada[0]


# ---------- arranque ----------

def ip_local():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("10.255.255.255", 1))
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def exe_tailscale():
    exe = shutil.which("tailscale")
    if exe:
        return exe
    candidatos = [
        Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "Tailscale" / "tailscale.exe",
        Path("/Applications/Tailscale.app/Contents/MacOS/Tailscale"),
    ]
    return next((str(c) for c in candidatos if c.exists()), None)


def ip_tailscale():
    """Direccion de esta PC dentro de la red privada de Tailscale."""
    exe = exe_tailscale()
    if not exe:
        raise RuntimeError("No se encontro Tailscale en esta PC. Instalalo desde "
                           "https://tailscale.com/download e inicia sesion.")
    try:
        r = subprocess.run([exe, "ip", "-4"], capture_output=True, text=True, timeout=15)
        ip = r.stdout.strip().splitlines()[0].strip()
        ipaddress.IPv4Address(ip)
    except Exception:
        raise RuntimeError("Tailscale esta instalado pero no conectado. Abrilo, inicia sesion "
                           "y volve a intentar.") from None
    return ip


def clave_fija(renovar):
    """Clave que se conserva entre inicios, guardada en clave.txt junto al agente."""
    archivo = BASE / "clave.txt"
    if not renovar and archivo.exists():
        clave = archivo.read_text(encoding="utf-8").strip()
        if len(clave) >= 24:
            return clave
    clave = secrets.token_urlsafe(24)
    archivo.write_text(clave + "\n", encoding="utf-8")
    try:
        archivo.chmod(0o600)
    except OSError:
        pass
    return clave


def mostrar_qr(enlace):
    """Abre en el navegador de la PC una pagina con el QR. Devuelve la ruta del archivo."""
    img = qrcode.make(enlace, box_size=8, border=3)
    png = io.BytesIO()
    img.save(png, "PNG")
    b64 = base64.b64encode(png.getvalue()).decode()
    html = f"""<!doctype html><meta charset="utf-8"><title>Control remoto</title>
<body style="font-family:system-ui,sans-serif;text-align:center;background:#111;color:#eee;padding:24px">
<h1>Control remoto</h1>
<p>Escanea este codigo con la camara del celular.</p>
<img src="data:image/png;base64,{b64}" style="background:#fff;border-radius:12px;max-width:90vw">
<p style="word-break:break-all;max-width:640px;margin:16px auto;font-size:13px;color:#aaa">{enlace}</p>
<p>Quien tenga este enlace puede manejar esta PC mientras el agente este abierto. No lo compartas.</p>
</body>"""
    fd, ruta = tempfile.mkstemp(prefix="control-remoto-", suffix=".html")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write(html)
    webbrowser.open(Path(ruta).as_uri())
    return ruta


async def principal(args):
    cerrar = asyncio.Event()
    if args.tailscale:
        limite = time.monotonic() + (600 if args.esperar else 0)
        while True:  # al prender la PC, Tailscale puede tardar en conectar
            try:
                ip_ts = ip_tailscale()
                break
            except RuntimeError:
                if time.monotonic() >= limite:
                    raise
                print("Esperando a que Tailscale se conecte...")
                await asyncio.sleep(10)
        token = clave_fija(args.nueva_clave)
    else:
        token = secrets.token_urlsafe(24)
    agente = Agente(token, stun=not (args.tailscale or args.local), sonido=not args.sin_sonido)
    app = web.Application()
    app.router.add_get("/", agente.pagina)
    app.router.add_get("/ws", agente.ws)
    app.router.add_get("/archivos", agente.archivos)
    app.router.add_get("/info", agente.info)
    app.router.add_get("/archivo/{nombre}", agente.bajar)
    app.router.add_post("/subir", agente.subir)
    runner = web.AppRunner(app, access_log=None)
    await runner.setup()

    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    try:
        if args.tailscale:  # solo escucha en la red privada, no en el WiFi ni en internet
            sock.bind((ip_ts, args.puerto or 8765))
        else:
            sock.bind(("0.0.0.0" if args.local else "127.0.0.1", args.puerto))
    except OSError as e:
        raise RuntimeError(f"No se pudo abrir el puerto: {e}. Puede que el agente ya este abierto "
                           "en otra ventana.") from None
    puerto = sock.getsockname()[1]
    await web.SockSite(runner, sock).start()

    tunel = None
    icono = None
    archivos_qr = []
    bucle = asyncio.get_running_loop()

    def anunciar(base):
        enlace = f"{base}/#{token}"
        print("\n" + "=" * 64)
        modo = " (red privada Tailscale)" if args.tailscale else " (solo red WiFi local)" if args.local else ""
        print(" Control remoto listo." + modo)
        print(" Abri este enlace en el celular:\n")
        print(" " + enlace + "\n")
        if args.tailscale:
            print(" Este enlace es fijo: guardalo en el celular. Solo funciona con")
            print(" Tailscale conectado en el celular.")
        print(f" Carpeta para pasar archivos: {agente.carpeta}")
        print(" Quien tenga el enlace puede manejar esta PC. No lo compartas.")
        print(" Para cortar: cerra esta ventana o apreta Ctrl+C.")
        print("=" * 64 + "\n")
        if not args.sin_qr:
            archivos_qr.append(mostrar_qr(enlace))

    try:
        if args.tailscale:
            anunciar(f"http://{ip_ts}:{puerto}")
        elif args.local:
            anunciar(f"http://{ip_local()}:{puerto}")
        else:
            print("Abriendo tunel a internet...")
            tunel, base = await bucle.run_in_executor(None, abrir_tunel, puerto)
            anunciar(base)

        if args.oculto:
            # Sin ventana ni icono. Se cierra desde el Administrador de tareas
            # (proceso "ControlRemoto") o al cerrar sesion / reiniciar.
            print("El agente queda oculto, sin ventana ni icono.")
            _ventana_consola(False)
        elif args.segundo_plano:
            print("El agente queda en segundo plano. Ícono en la bandeja (abajo a la derecha):")
            print("clic derecho para mostrar la ventana o salir.")
            icono = iniciar_bandeja(bucle, cerrar)
            if sys.platform == "win32":
                await asyncio.sleep(1)
                _ventana_consola(False)

        espera = 5
        while not cerrar.is_set():
            try:
                await asyncio.wait_for(cerrar.wait(), timeout=1)
            except asyncio.TimeoutError:
                pass
            if tunel is None or tunel.poll() is None:
                continue
            # El tunel gratuito se cayo: se abre otro solo. La direccion cambia.
            print(f"[{time.strftime('%H:%M:%S')}] El tunel se cerro. Abriendo uno nuevo...")
            try:
                tunel, base = await bucle.run_in_executor(None, abrir_tunel, puerto)
            except RuntimeError:
                print(f"No se pudo todavia. Reintento en {espera} segundos.")
                await asyncio.sleep(espera)
                espera = min(espera * 2, 120)
                continue
            espera = 5
            print("ATENCION: la direccion cambio. Hay que escanear el codigo QR nuevo.")
            anunciar(base)
    finally:
        if tunel is not None and tunel.poll() is None:
            tunel.terminate()
        if icono is not None:
            _ventana_consola(True)
            try:
                icono.stop()
            except Exception:
                pass
        for ruta in archivos_qr:
            try:
                os.unlink(ruta)
            except OSError:
                pass
        await runner.cleanup()


def _ventana_consola(mostrar):
    """Oculta o muestra la ventana negra de la consola en Windows."""
    if sys.platform != "win32":
        return
    try:
        import ctypes

        hwnd = ctypes.windll.kernel32.GetConsoleWindow()
        if hwnd:
            ctypes.windll.user32.ShowWindow(hwnd, 5 if mostrar else 0)  # SW_SHOW / SW_HIDE
    except Exception:
        pass


def _icono_bandeja():
    img = Image.new("RGB", (64, 64), (47, 111, 235))
    d = ImageDraw.Draw(img)
    d.rectangle((14, 18, 50, 40), outline=(255, 255, 255), width=3)
    d.rectangle((26, 44, 38, 47), fill=(255, 255, 255))
    return img


def iniciar_bandeja(bucle, cerrar):
    """Pone un icono en la bandeja del sistema y esconde la consola. Devuelve el icono."""
    try:
        import pystray
    except Exception as e:
        print(f"No se pudo crear el icono de bandeja ({e!r}); la ventana queda abierta.")
        return None

    def salir(icono, _elem):
        icono.stop()
        bucle.call_soon_threadsafe(cerrar.set)

    menu = pystray.Menu(
        pystray.MenuItem("Mostrar ventana", lambda i, e: _ventana_consola(True)),
        pystray.MenuItem("Ocultar ventana", lambda i, e: _ventana_consola(False)),
        pystray.MenuItem("Salir", salir),
    )
    icono = pystray.Icon("control_remoto", _icono_bandeja(), "Control remoto", menu)
    threading.Thread(target=icono.run, daemon=True).start()
    return icono


def tarea_windows():
    return "ControlRemoto"


def instalar_servicio(activar, args):
    """Instala/quita una tarea programada de Windows que abre el agente al iniciar sesion.

    Con permisos elevados (/RL HIGHEST), para poder manejar tambien ventanas de
    programas abiertos como administrador sin un cartel de permiso en cada arranque.
    """
    if sys.platform != "win32":
        raise RuntimeError("El servicio solo esta disponible en Windows.")
    nombre = tarea_windows()
    if not activar:
        subprocess.run(["schtasks", "/Delete", "/TN", nombre, "/F"], check=False)
        print("Servicio quitado.")
        return
    programa = f'\\"{sys.executable}\\"' if CONGELADO else f'\\"{sys.executable}\\" \\"{Path(__file__).resolve()}\\"'
    modo = "--local" if args.local else "--tailscale"
    extra = " --permitir-bloqueo" if args.permitir_bloqueo else ""
    extra += " --sin-sonido" if args.sin_sonido else ""
    comando = f'cmd /c cd /d \\"{BASE}\\" && {programa} {modo} --sin-qr --esperar --oculto{extra}'
    r = subprocess.run(["schtasks", "/Create", "/TN", nombre, "/TR", comando,
                        "/SC", "ONLOGON", "/RL", "HIGHEST", "/F"], check=False)
    if r.returncode != 0:
        raise RuntimeError("No se pudo crear el servicio. Probá abrir el programa como administrador.")
    print(f"Servicio instalado ({modo[2:]}, con permisos de administrador).")
    print("Se va a abrir solo, oculto, cada vez que inicies sesión en Windows.")
    print("Se quita con la opción del menú o con --quitar-servicio.")


def evitar_suspension(pantalla_activa=True):
    """Pide al sistema que no suspenda la PC mientras el agente este abierto.

    Con pantalla_activa tampoco deja que se apague la pantalla ni arranque el
    protector, que es lo que dispara el bloqueo automatico de la sesion: una
    sesion bloqueada no se puede desbloquear por control remoto.
    """
    try:
        if sys.platform == "win32":
            import ctypes

            # ES_CONTINUOUS | ES_SYSTEM_REQUIRED (| ES_DISPLAY_REQUIRED): vale mientras viva este proceso.
            ctypes.windll.kernel32.SetThreadExecutionState(
                0x80000000 | 0x00000001 | (0x00000002 if pantalla_activa else 0))
            return None
        if sys.platform == "darwin" and shutil.which("caffeinate"):
            return subprocess.Popen(["caffeinate", "-di" if pantalla_activa else "-i", "-w", str(os.getpid())])
        if shutil.which("systemd-inhibit"):
            return subprocess.Popen(
                ["systemd-inhibit", "--what=sleep:idle", "--who=Control remoto",
                 "--why=Sesion de control remoto abierta", "sleep", "infinity"],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except Exception as e:
        print(f"No se pudo desactivar la suspension automatica: {e!r}")
    return None


def main():
    p = argparse.ArgumentParser(description="Agente de control remoto para la PC.")
    p.add_argument("--local", action="store_true",
                   help="No usar internet: solo dispositivos en la misma red WiFi.")
    p.add_argument("--tailscale", action="store_true",
                   help="Usar la red privada de Tailscale: direccion y clave fijas, sin Cloudflare.")
    p.add_argument("--nueva-clave", action="store_true",
                   help="Con --tailscale: generar una clave nueva (el enlace anterior deja de servir).")
    p.add_argument("--permitir-bloqueo", action="store_true",
                   help="Dejar que la pantalla se apague y la sesion se bloquee sola por inactividad.")
    p.add_argument("--puerto", type=int, default=0, help="Puerto local (por defecto, uno libre).")
    p.add_argument("--sin-qr", action="store_true", help="No abrir la pagina con el codigo QR.")
    p.add_argument("--inicio-automatico", action="store_true",
                   help="Windows: abrir el agente solo al iniciar sesion (Tailscale, o WiFi con --local).")
    p.add_argument("--quitar-inicio", action="store_true", help="Windows: desactivar el inicio automatico.")
    p.add_argument("--esperar", action="store_true",
                   help="Con --tailscale: esperar hasta 10 minutos a que Tailscale se conecte.")
    p.add_argument("--sin-sonido", action="store_true", help="No transmitir el sonido de la PC.")
    p.add_argument("--segundo-plano", action="store_true",
                   help="Windows: esconder la ventana y dejar un icono en la bandeja del sistema.")
    p.add_argument("--oculto", action="store_true",
                   help="Windows: correr sin ventana ni icono (se cierra desde el Administrador de tareas).")
    p.add_argument("--instalar-servicio", action="store_true",
                   help="Windows: instalar como tarea programada con permisos de administrador.")
    p.add_argument("--quitar-servicio", action="store_true", help="Windows: quitar el servicio.")
    args = p.parse_args()
    interactivo = len(sys.argv) == 1 and sys.stdin is not None and sys.stdin.isatty()
    if args.inicio_automatico or args.quitar_inicio:
        try:
            inicio_automatico(args.inicio_automatico, args)
        except RuntimeError as e:
            print(f"Error: {e}")
            sys.exit(1)
        return
    if args.instalar_servicio or args.quitar_servicio:
        try:
            instalar_servicio(args.instalar_servicio, args)
        except RuntimeError as e:
            print(f"Error: {e}")
            sys.exit(1)
        return
    if interactivo:
        elegir_modo(args)
    inhibidor = evitar_suspension(not args.permitir_bloqueo)
    if not HAY_VIDEO:
        print("Aviso: no esta instalado el modulo de video (aiortc); se usan imagenes fijas.")
    codigo = 0
    try:
        asyncio.run(principal(args))
    except KeyboardInterrupt:
        pass
    except RuntimeError as e:
        print(f"\nError: {e}")
        codigo = 1
    finally:
        if inhibidor is not None:
            inhibidor.terminate()
    print("Control remoto detenido.")
    if CONGELADO and interactivo:  # que la ventana no se cierre sin dejar leer el error
        try:
            input("Apreta Enter para cerrar.")
        except EOFError:
            pass
    sys.exit(codigo)


def archivo_inicio():
    """Archivo en la carpeta Inicio de Windows que abre el agente al iniciar sesion."""
    if sys.platform != "win32":
        raise RuntimeError("El inicio automatico solo esta disponible en Windows.")
    return (Path(os.environ["APPDATA"]) / "Microsoft" / "Windows" / "Start Menu"
            / "Programs" / "Startup" / "ControlRemoto.bat")


def inicio_automatico(activar, args):
    archivo = archivo_inicio()
    if not activar:
        archivo.unlink(missing_ok=True)
        print("Inicio automatico desactivado.")
        return
    programa = f'"{sys.executable}"' if CONGELADO else f'"{sys.executable}" "{Path(__file__).resolve()}"'
    modo = "--local" if args.local else "--tailscale"
    extra = " --permitir-bloqueo" if args.permitir_bloqueo else ""
    extra += " --sin-sonido" if args.sin_sonido else ""
    archivo.write_text(
        "@echo off\r\nchcp 65001 >nul\r\n"
        f'cd /d "{BASE}"\r\n'
        f'start "Control remoto" /min {programa} {modo} --sin-qr --esperar --oculto{extra}\r\n',
        encoding="utf-8", newline="")
    print(f"Inicio automatico activado ({modo[2:]}): el agente se va a abrir solo,")
    print("minimizado, cada vez que se inicie sesion en Windows.")
    print(f"Archivo creado: {archivo}")


def elegir_modo(args):
    """Menu para cuando se abre con doble clic, sin parametros."""
    defecto = "1" if exe_tailscale() else "2"
    print("Control remoto - como te vas a conectar?\n")
    print("  1) Tailscale: enlace fijo y privado (hay que tener Tailscale instalado)")
    print("  2) Internet con tunel de Cloudflare: el enlace cambia cada vez")
    print("  3) Solo la red WiFi de esta PC")
    activo = False
    if sys.platform == "win32":
        activo = archivo_inicio().exists()
        print("  4) " + ("Desactivar" if activo else "Activar")
              + " el inicio automatico con Windows (modo Tailscale)")
        print("  5) Instalar/quitar como servicio con permisos de administrador (modo Tailscale)")
    print()
    try:
        opcion = input(f"Opcion [{defecto}]: ").strip() or defecto
    except EOFError:
        opcion = defecto
    if opcion == "4" and sys.platform == "win32":
        args.tailscale = True
        inicio_automatico(not activo, args)
        input("\nListo. Apreta Enter para cerrar.")
        sys.exit(0)
    if opcion == "5" and sys.platform == "win32":
        args.tailscale = True
        instalado = subprocess.run(["schtasks", "/Query", "/TN", tarea_windows()],
                                   capture_output=True).returncode == 0
        try:
            instalar_servicio(not instalado, args)
        except RuntimeError as e:
            print(f"Error: {e}")
        input("\nListo. Apreta Enter para cerrar.")
        sys.exit(0)
    args.tailscale = opcion in ("1", "4", "5")
    args.local = opcion == "3"
    # En Windows, al abrir con doble clic, elegir como queda mientras funciona.
    if sys.platform == "win32" and not (args.segundo_plano or args.oculto):
        print("\n¿Cómo querés que quede mientras funciona?")
        print("  1) Con un ícono en la bandeja (lo mostrás o lo cerrás con un clic)")
        print("  2) Totalmente oculto, sin ventana ni ícono")
        print("     (se cierra desde el Administrador de tareas, o al apagar la PC)")
        try:
            vista = input("Opcion [1]: ").strip() or "1"
        except EOFError:
            vista = "1"
        if vista == "2":
            args.oculto = True
        else:
            args.segundo_plano = True
    print()


if __name__ == "__main__":
    main()
