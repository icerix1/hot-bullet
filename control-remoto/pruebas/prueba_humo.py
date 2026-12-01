"""Prueba de humo del agente: lo inicia y verifica las funciones principales.

Uso: python pruebas/prueba_humo.py <comando del agente...>
  python pruebas/prueba_humo.py python agente.py
  python pruebas/prueba_humo.py dist\\ControlRemoto.exe
"""
import asyncio
import json
import re
import subprocess
import sys
import threading

import aiohttp

PUERTO = 8799
BASE = f"http://127.0.0.1:{PUERTO}"


async def esperar(ws, tipo, espera=15):
    """Devuelve el primer mensaje JSON de ese tipo (o el primer binario si tipo es bytes)."""
    async def _leer():
        async for msg in ws:
            if msg.type == aiohttp.WSMsgType.BINARY:
                await ws.send_json({"t": "ack"})
                if tipo is bytes:
                    return msg.data
            elif msg.type == aiohttp.WSMsgType.TEXT:
                m = json.loads(msg.data)
                if m.get("t") == tipo:
                    return m
        raise RuntimeError(f"la conexion se cerro esperando {tipo}")
    return await asyncio.wait_for(_leer(), espera)


async def probar(token):
    clave = {"X-Clave": token}
    async with aiohttp.ClientSession() as http:
        async with http.get(BASE + "/") as r:
            assert r.status == 200 and "Control remoto" in await r.text(), "pagina"
        print("ok  pagina web")

        async with http.ws_connect(BASE + "/ws") as mala:
            await mala.send_json({"t": "auth", "token": "incorrecta"})
            msg = await mala.receive(timeout=10)
            assert msg.type in (aiohttp.WSMsgType.CLOSE, aiohttp.WSMsgType.CLOSED) or mala.close_code == 4001, msg
        print("ok  rechaza clave incorrecta")

        async with http.ws_connect(BASE + "/ws", max_msg_size=8 * 1024 * 1024) as ws:
            await ws.send_json({"t": "auth", "token": token})
            hola = await esperar(ws, "hello")
            print("ok  sesion:", {k: hola[k] for k in ("monitors", "w", "h", "video", "audio", "clip")})

            jpeg = await esperar(ws, bytes)
            assert jpeg[:2] == b"\xff\xd8", "la captura no es JPEG"
            print(f"ok  captura de pantalla ({len(jpeg)} bytes)")

            for x, y in ((0.25, 0.30), (0.60, 0.45)):
                await ws.send_json({"t": "pos", "x": x, "y": y})
                for _ in range(40):
                    cur = await esperar(ws, "cur")
                    if abs(cur["x"] - x) < 0.02 and abs(cur["y"] - y) < 0.02:
                        break
                else:
                    raise AssertionError(f"el mouse no llego a {x},{y}: {cur}")
            print("ok  mueve el mouse")

            await ws.send_json({"t": "key", "k": "shift", "mods": []})
            await ws.send_json({"t": "text", "s": ""})
            print("ok  acepta ordenes de teclado")

            if hola["clip"]:
                texto = "prueba ñandú 123"
                await ws.send_json({"t": "clip-set", "s": texto})
                await esperar(ws, "clip-ok")
                await ws.send_json({"t": "clip-get"})
                assert (await esperar(ws, "clip"))["s"] == texto, "portapapeles"
                print("ok  portapapeles ida y vuelta")
            else:
                print("--  portapapeles no disponible")

            contenido = b"archivo de prueba \xc3\xb1" * 1000
            async with http.post(BASE + "/subir", data=contenido,
                                 headers={**clave, "X-Nombre": "prueba%20humo.bin"}) as r:
                assert r.status == 200, f"subir {r.status}"
                nombre = (await r.json())["n"]
            async with http.get(BASE + "/archivos", headers=clave) as r:
                lista = await r.json()
                assert any(f["n"] == nombre for f in lista["archivos"]), "lista"
            async with http.get(BASE + "/archivo/" + nombre, headers=clave) as r:
                assert await r.read() == contenido, "bajar"
            async with http.get(BASE + "/archivos") as r:
                assert r.status == 403, "archivos sin clave"
            async with http.get(BASE + "/info", headers=clave) as r:
                info = await r.json()
                assert "mac" in info and info.get("host"), "info"
            async with http.get(BASE + "/info") as r:
                assert r.status == 403, "info sin clave"
            print("ok  info de la PC (MAC / nombre)")
            import pathlib
            (pathlib.Path(lista["carpeta"]) / nombre).unlink()
            print("ok  archivos: subir, listar, bajar")

            if hola["video"]:
                from aiortc import RTCPeerConnection, RTCSessionDescription
                pc = RTCPeerConnection()
                pc.addTransceiver("video", direction="recvonly")
                pista = asyncio.get_running_loop().create_future()
                pc.on("track", lambda t: pista.done() or pista.set_result(t))
                await pc.setLocalDescription(await pc.createOffer())
                await ws.send_json({"t": "rtc-offer", "sdp": pc.localDescription.sdp})
                resp = await esperar(ws, "rtc-answer", 30)
                await pc.setRemoteDescription(RTCSessionDescription(sdp=resp["sdp"], type="answer"))
                cuadro = await asyncio.wait_for((await asyncio.wait_for(pista, 20)).recv(), 30)
                print(f"ok  video WebRTC ({cuadro.width}x{cuadro.height})")
                await pc.close()
            else:
                raise AssertionError("el agente no tiene video")


def main():
    comando = sys.argv[1:] + ["--local", "--sin-qr", "--puerto", str(PUERTO), "--sin-sonido"]
    proc = subprocess.Popen(comando, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                            stdin=subprocess.DEVNULL, text=True, encoding="utf-8", errors="replace")
    lineas, token = [], threading.Event()

    def leer():
        for linea in proc.stdout:
            lineas.append(linea.rstrip())
            if re.search(r"/#\S+", linea):
                token.set()

    threading.Thread(target=leer, daemon=True).start()
    try:
        if not token.wait(90):
            raise RuntimeError("el agente no arranco")
        clave = next(re.search(r"/#(\S+)", l).group(1) for l in lineas if "/#" in l)
        asyncio.run(probar(clave))
        print("\nTODO OK")
    except BaseException:
        print("\n--- salida del agente ---\n" + "\n".join(lineas))
        raise
    finally:
        proc.terminate()


if __name__ == "__main__":
    main()
