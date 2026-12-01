# Control remoto: manejar la PC desde el celular

Permite ver la pantalla de una PC y manejar el mouse y el teclado desde un
celular Android (o cualquier dispositivo con navegador), por internet.

Es independiente del juego: todo vive en esta carpeta.

## Cómo funciona

- **En la PC** corre un programa chico en Python (`agente.py`) que captura la
  pantalla y mueve el mouse y el teclado.
- **En el celular** no se instala nada: se abre una página web escaneando un
  código QR.
- La conexión por internet sale por un túnel gratuito de Cloudflare
  (`cloudflared`), así que no hay que abrir puertos en el router ni tener un
  servidor propio.

## Uso en Windows con el .exe (sin instalar Python)

`ControlRemoto.exe` trae todo adentro. Se arma solo en GitHub cada vez que
cambia esta carpeta: en la página del repositorio, pestaña **Actions** →
"control-remoto (Windows)" → última ejecución en verde → **Artifacts** →
`ControlRemoto-windows`.

Doble clic en `ControlRemoto.exe` y elegir cómo conectarse (Tailscale,
internet o WiFi). Como no está firmado, Windows SmartScreen puede mostrar
"Windows protegió su PC": tocar "Más información" → "Ejecutar de todas formas".
Acepta los mismos parámetros que `iniciar.bat` (por ejemplo
`ControlRemoto.exe --tailscale`).

## Uso en Windows con Python

1. Instalar [Python](https://www.python.org/downloads/) marcando la casilla
   **"Add python.exe to PATH"** (solo la primera vez).
2. Copiar la carpeta `control-remoto` a la PC y hacer doble clic en
   **`iniciar.bat`**. La primera vez instala lo necesario y descarga
   `cloudflared`; tarda un par de minutos.
3. Se abre en el navegador de la PC una página con un **código QR**.
   Escanearlo con la cámara del celular.
4. Para cortar, cerrar la ventana negra del agente.

Si Windows pregunta por el firewall o SmartScreen al descargar `cloudflared`,
hay que permitirlo.

En Linux o macOS: `./iniciar.sh`. En macOS hay que darle a la terminal los
permisos de *Grabación de pantalla* y *Accesibilidad*.

### Dirección fija con Tailscale (sin Cloudflare)

[Tailscale](https://tailscale.com/download) es una red privada gratuita entre
tus propios dispositivos. Con este modo el enlace **no cambia nunca** y la PC
no queda expuesta a internet.

1. Instalar Tailscale en la PC y en el celular, e iniciar sesión en los dos
   con **la misma cuenta**.
2. En la PC, hacer doble clic en **`iniciar-tailscale.bat`**.
3. Escanear el QR una sola vez y guardar la página en los favoritos o en la
   pantalla de inicio del celular. Sirve para siempre.

El celular tiene que tener Tailscale conectado para entrar. La clave del
enlace se guarda en `clave.txt`; para cambiarla (por ejemplo, si el enlace se
filtró) usar `iniciar-tailscale.bat --nueva-clave`. Windows puede pedir
permiso de firewall la primera vez: hay que aceptarlo.

### Solo en la red WiFi (sin internet)

`iniciar.bat --local` no usa el túnel: sirve únicamente a los dispositivos
conectados al mismo WiFi. Es más rápido, y Windows va a pedir permiso de
firewall para redes privadas.

## Controles en el celular

| Gesto | Acción |
| --- | --- |
| Arrastrar un dedo | Mover el cursor (modo Touchpad) |
| Toque | Clic izquierdo |
| Dos toques seguidos | Doble clic |
| Toque y enseguida arrastrar | Arrastrar con el botón apretado |
| Mantener apretado, o toque con dos dedos | Clic derecho |
| Arrastrar con dos dedos | Rueda del mouse (y, con zoom, mover la vista) |
| Pellizcar con dos dedos | Acercar o alejar la imagen |

Arriba a la derecha hay un punto de color con el retardo de la conexión:
verde es fluido, amarillo va con demora, rojo es lento o sin respuesta.

### App para Android (opcional)

`ControlRemoto.apk` muestra la misma página dentro de una app: pantalla
completa, pantalla siempre encendida, enlace guardado y lector de QR propio.
Se arma en GitHub junto con el `.exe` (Actions → última ejecución →
Artifacts → `ControlRemoto-android`).

1. Pasar la APK al celular y abrirla. Android pide permitir la instalación
   desde ese origen; Play Protect puede advertir que no conoce la app.
2. Abrir la app, tocar **Escanear código QR** y apuntar al QR de la PC.
3. El botón **Atrás** del celular abre el menú: cambiar de PC, activar o
   desactivar el desbloqueo, o salir.

La app agrega sobre la página web:

- **Varias PCs guardadas.** Cada QR nuevo queda en una lista con el nombre que
  le pongas ("Oficina", "Casa"); se elige cuál abrir.
- **Huella o PIN al abrir.** Si el celular tiene huella o PIN, la app lo pide
  al entrar, así nadie que agarre el celular desbloqueado maneja tu PC. Se
  desactiva desde el menú de Atrás.
- **Pantalla completa y siempre encendida.**

La app también puede **encender la PC a distancia (Wake-on-LAN)**: cuando te
conectás una vez, guarda la dirección de red de la PC, y después, si la PC
quedó suspendida o apagada, el botón **⏻** al lado de su nombre le manda la
señal de encendido. Para que funcione:

- El celular tiene que estar en la **misma red WiFi** que la PC (no sirve por
  Tailscale ni por internet).
- En la PC hay que tener activado Wake-on-LAN en la BIOS/UEFI y en las
  propiedades del adaptador de red (y, para despertarla desde apagada, que la
  placa quede alimentada).

Requiere Android 10 o superior. Los cambios de la página no necesitan
reinstalar la app, porque la sirve la PC. Para que las actualizaciones de la
app se instalen encima sin desinstalar, hay que configurar una firma estable
(ver abajo); sin eso, cada compilación sale con una firma distinta y hay que
desinstalar la anterior.

### Firma estable de la app (opcional)

Para que las versiones nuevas de la APK se instalen sobre la anterior, se
firma siempre con la misma clave, guardada como secreto en GitHub:

1. En Settings → Secrets and variables → Actions del repositorio, crear:
   - `ANDROID_KEYSTORE_B64`: el keystore en base64.
   - `ANDROID_KEYSTORE_PASS`: su contraseña.
   - `ANDROID_KEY_ALIAS`: el alias (por defecto `controlremoto`).
2. La próxima compilación ya firma con esa clave.

Sin estos secretos, la app se firma con la clave de depuración, que cambia
entre compilaciones. **Guardá el keystore**: si se pierde, no se pueden
publicar actualizaciones que se instalen encima.

### Desde otra computadora

El mismo enlace se puede abrir en el navegador de otra PC (con Tailscale
conectado en esa PC si se usa ese modo). Ahí se maneja con el mouse y el
teclado normales: clic, clic derecho, rueda y teclas. Los atajos que captura
el propio sistema o navegador (Alt+Tab, Ctrl+W, tecla Windows) no llegan a la
PC remota; para esos están los botones de **Teclas**.

Botones de abajo:

- **Teclado**: abre el teclado del celular para escribir en la PC.
- **Teclas**: Esc, Tab, flechas, Ctrl/Alt/Shift (se apretan antes de la tecla),
  copiar, pegar, Alt+Tab, etc.
- **Touchpad / Táctil directo**: en táctil directo el clic va donde se toca.
- **Zoom**: agranda la imagen siguiendo al cursor.
- **Calidad**: por defecto está en **automática**: sube la nitidez cuando la
  conexión va holgada y la baja cuando hay demora o se pierden cuadros. El
  botón cambia a una calidad fija (baja/media/alta) y vuelve a automática.
- **Video / Imagen fija**: por defecto la pantalla llega como video en tiempo
  real (más fluido, menos datos). "Imagen fija" manda capturas sueltas, más
  lentas pero a veces más nítidas. Si el video no logra conectar, pasa solo a
  imagen fija.
- **Sonido**: activa el sonido de la PC en el celular (solo en modo Video).
- **Pantalla**: aparece si la PC tiene más de un monitor.
- **Más**: portapapeles y archivos.
  - *Portapapeles*: "Traer de la PC" muestra el texto copiado en la PC;
    "Copiar en la PC" / "Pegar en la PC" mandan el texto del cuadro.
  - *Archivos*: "Enviar archivos a la PC" los guarda en la carpeta
    `Descargas\ControlRemoto` de la PC. Lo que se ponga en esa carpeta aparece
    en la lista y se puede bajar al celular. Máximo 2 GB por archivo (100 MB
    por el túnel de Cloudflare).

## Que arranque solo con Windows

Abrir `ControlRemoto.exe` y elegir la opción **4**, o ejecutar
`ControlRemoto.exe --inicio-automatico`. Desde entonces el agente se abre
solo y oculto, en modo Tailscale, cada vez que se inicia sesión en
Windows; el enlace guardado en el celular sigue sirviendo. Se desactiva con
la misma opción 4 o con `--quitar-inicio`. Si se mueve el `.exe` de carpeta,
hay que activarlo de nuevo.

Arranca al **iniciar sesión**, no al prender la PC: si Windows pide
contraseña, alguien tiene que escribirla (o configurar el inicio de sesión
automático con `netplwiz`).

### En segundo plano u oculto

Al abrir `ControlRemoto.exe` con doble clic, después de mostrar el QR pregunta
cómo querés que quede mientras funciona:

- **Con ícono en la bandeja** (abajo a la derecha, junto al reloj): clic
  derecho para mostrar la ventana de nuevo o salir.
- **Totalmente oculto**: sin ventana ni ícono. Se cierra desde el Administrador
  de tareas (proceso "ControlRemoto") o al apagar/reiniciar la PC. El QR igual
  se abre en el navegador para que puedas escanearlo.

El inicio automático y el servicio (opciones 4 y 5) arrancan **ocultos**.
Aun oculto, el proceso sigue figurando como "ControlRemoto" en el
Administrador de tareas: no se esconde de ahí.

### Como servicio con permisos de administrador (opción 5)

La opción **5** del menú (o `ControlRemoto.exe --instalar-servicio`) lo
instala como **tarea programada de Windows** que se abre sola al iniciar
sesión, con permisos de administrador. Qué cambia respecto del inicio
automático común:

- Arranca **con permisos elevados**, así que puede manejar también ventanas de
  programas abiertos como administrador, sin pedir permiso en cada arranque
  (es lo que antes requería `iniciar-admin.bat`).
- Queda registrado en el sistema, no en una carpeta que se puede vaciar.

Lo que **sigue sin poder hacer**, porque Windows no deja que un programa común
llegue ahí: mostrar la **pantalla de bloqueo** ni la de inicio de sesión, y
ver o aceptar los carteles de **"Control de cuentas de usuario" (UAC)**. Esos
aparecen en una pantalla protegida aparte que no se captura ni se controla a
distancia. Para que la PC quede del todo sola hay que, además, desactivar el
bloqueo por inactividad (ya lo hace el agente) y configurar el inicio de
sesión automático de Windows. Se quita con la misma opción 5 o con
`--quitar-servicio`.

## Para que no se corte

- **La PC no se suspende sola** mientras el agente está abierto (la pantalla sí
  se puede apagar). En una notebook, cerrar la tapa o quedarse sin batería la
  suspende igual, salvo que se cambie en la configuración de energía de Windows.
- **La sesión de Windows no se bloquea sola**: mientras el agente está abierto,
  la pantalla de la PC no se apaga ni arranca el protector, que es lo que
  dispara el bloqueo por inactividad. El monitor queda encendido; para volver
  al comportamiento normal, iniciar con `--permitir-bloqueo`.
- **El celular no apaga la pantalla** mientras se ve la PC. Con el enlace por
  internet (HTTPS) funciona siempre; con Tailscale o `--local` funciona
  mientras esté activo el modo Video.
- Si la conexión se corta (cambio de app, bloqueo manual, falla de internet),
  la página **se reconecta sola** al volver.

## Seguridad

- El enlace lleva una clave aleatoria que **cambia cada vez** que se inicia el
  agente. Quien tenga el enlace puede manejar la PC mientras el agente esté
  abierto: no compartirlo ni dejar el QR a la vista.
- Solo hay acceso mientras la ventana del agente está abierta. No se instala
  ningún servicio ni queda nada corriendo al cerrarla.
- Un solo dispositivo controla a la vez; si entra otro, el anterior se desconecta.
- El tráfico viaja cifrado (HTTPS) pero pasa por los servidores de Cloudflare.
- Usarlo únicamente en computadoras propias o con permiso de su dueño.

## Limitaciones

- La dirección del túnel gratuito cambia en cada inicio; hay que escanear el QR
  de nuevo. Si el túnel se cae, el agente abre otro solo, pero la dirección
  también cambia y hay que escanear el QR nuevo desde la PC. Una dirección
  fija se consigue con el modo Tailscale (ver arriba).
- La captura de pantalla usa **DXGI (aceleración de Windows)** cuando está
  disponible, que gasta mucha menos CPU; si no, usa captura normal sin que
  tengas que hacer nada.
- El video viaja directo entre la PC y el celular (WebRTC). Con Tailscale o
  en el mismo WiFi conecta siempre; por el túnel de Cloudflare depende de los
  routers de cada lado y, si no puede, queda en imagen fija. En ese modo se
  consulta un servidor STUN público de Google para encontrar el camino.
- El sonido se toma de la salida de audio predeterminada de Windows. Esa parte
  no se pudo probar con una placa de sonido real.
- **Pantalla de bloqueo:** si la sesión se bloquea igual (Win+L, reinicio,
  cierre de sesión) no se puede desbloquear desde el celular. Windows muestra
  esa pantalla en un escritorio protegido al que un programa común no llega.
- **Carteles de "Control de cuentas de usuario" (UAC):** aparecen en ese mismo
  escritorio protegido y no se ven ni se pueden aceptar a distancia. Para
  manejar programas que ya están abiertos como administrador, iniciar con
  `iniciar-admin.bat` (acepta los mismos parámetros, por ejemplo
  `iniciar-admin.bat --tailscale`). No se puede enviar Ctrl+Alt+Supr.
- Probado de punta a punta en Linux. `iniciar.bat` y el comportamiento en
  Windows no se pudieron probar en el entorno donde se desarrolló.
