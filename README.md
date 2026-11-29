# 🔥 HOT BULLET - Retro Arena Online (Hasta 20 Jugadores)

> **1 ARMA. 1 BALA. 10 SEGUNDOS. QUIEN LA TENGA AL FINAL GANA.**  
> Desarrollado por **icerix** © 2026. Todos los derechos reservados.

Un juego arcade multijugador retro con estética cyberpunk/synthwave, física de rebote elástico, soporte de hasta 20 jugadores en simultáneo, mapas con paredes y laberintos, y backend WebSockets listo para **Render.com** con persistencia en **Supabase**.

---

## 🎮 Controles del Juego

| Acción | Teclado | Gamepad USB / Bluetooth |
| :--- | :--- | :--- |
| **Moverse** | `W`, `A`, `S`, `D` o Flechas | Stick Analógico / D-Pad |
| **Sprint (Correr)** | Mantener `Shift` o `C` | Gatillo R2 / Botón B |
| **Dash (Evasión Rápida)** | `Barra Espaciadora` | Botón A |
| **Disparar / Tackle** | `F` o `Enter` | Botón X / Gatillo R1 |

**Celular / Tablet (táctil):** joystick flotante en la mitad izquierda de la pantalla (empujarlo a fondo activa el sprint), botón **DASH** y botón de acción (tackle sin bala, disparo con bala; mantenerlo 2 s con la bala carga el boomerang). Los botones muestran el cooldown restante; en escritorio aparecen abajo a la izquierda como indicadores.

---

## 🚀 PASO 1: Cómo Subir el Juego a GitHub

Para subir este proyecto a tu cuenta de GitHub, abre la terminal (PowerShell o Git Bash) en la carpeta del juego (`c:\Users\ingsa\Downloads\hot bullet`) y ejecuta los siguientes comandos:

```bash
# 1. Inicializar el repositorio git local
git init

# 2. Agregar todos los archivos al commit
git add .

# 3. Crear el primer commit
git commit -m "Initial commit - Hot Bullet V4"

# 4. Cambiar el nombre de la rama principal a main
git branch -M main

# 5. Conectar con tu repositorio de GitHub (reemplaza con tu URL de GitHub)
git remote add origin https://github.com/TU_USUARIO/hot-bullet.git

# 6. Subir los archivos a GitHub
git push -u origin main
```

*(Si no has creado el repositorio en GitHub todavía, ve a [github.com/new](https://github.com/new), crea un repositorio público o privado llamado `hot-bullet`, copia su enlace HTTPS y úsalo en el paso 5).*

---

## 🌐 PASO 2: Cómo Desplegar en Render.com (Gratis)

1. Ingresa a tu panel en [render.com](https://dashboard.render.com).
2. Haz clic en el botón **New +** y selecciona **Web Service**.
3. Conecta tu cuenta de GitHub y elige tu repositorio `hot-bullet`.
4. Rellena los siguientes campos en la configuración:
   - **Name:** `hot-bullet` (o el nombre que elijas).
   - **Region:** Elige la más cercana (ej: *Ohio (US East)* o *Frankfurt*).
   - **Branch:** `main`.
   - **Runtime:** `Node`.
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`.
5. Haz clic en **Create Web Service**.
6. Render tardará 1-2 minutos en instalar las dependencias y levantar el servidor. Cuando finalice, verás un enlace arriba a la izquierda, por ejemplo:
   `https://hot-bullet.onrender.com`

---

## 🔗 ¿Dónde se ponen los Links? (Autoconexión Inteligente)

¡El juego está programado para **autoconectarse solo** sin que tengas que poner ningún link a mano!

1. **Si juegas abriendo tu enlace de Render** (`https://hot-bullet.onrender.com`):  
   El juego detecta automáticamente el dominio y se conecta a través de `wss://hot-bullet.onrender.com`.
2. **Si juegas en local (`index.html`) y quieres conectarte a tu servidor de Render**:  
   En la pantalla principal, entra en la pestaña **MULTIJUGADOR ONLINE (RENDER)**.  
   En el campo **"URL SERVIDOR (RENDER)"**, escribe:  
   `wss://tu-servicio.onrender.com`  
   *(Asegúrate de usar `wss://` para conexiones seguras SSL de Render).*
3. **Para jugar en red local de desarrollo**:  
   Usa `ws://localhost:3000`.

---

## 🗄️ PASO 3: Cómo Conectar Supabase (Base de Datos & Auth)

El juego cuenta con seguimiento de tiempo jugado y autenticación. Para activar la base de datos en Supabase:

1. Ve a [supabase.com](https://supabase.com) y entra a tu proyecto (o crea uno gratis).
2. Ve al menú lateral y abre el **SQL Editor**.
3. Abre el archivo local `supabase_setup.sql`, copia todo su contenido y pégalo en el editor SQL de Supabase.
4. Presiona **Run**. Esto creará automáticamente la tabla `player_stats`, el trigger de usuarios y las políticas de seguridad (RLS).
5. Ve a **Project Settings > API** en Supabase y copia:
   - `Project URL`
   - `Project API Key (anon/public)`
6. Puedes agregarlas en `supabaseClient.js` reemplazando los valores por defecto, o simplemente jugar en **Modo Invitado** (que guarda el tiempo jugado localmente sin requerir configuración previa).

---

## 🗺️ Arenas y Mapas (13 Mapas Únicos)

El juego cuenta con 13 arenas temáticas con paletas visuales, iluminación neón, bumpers de rebote y muros tácticos únicos:
1. **CYBER LABYRINTH:** Pasillos neón y esquinas tácticas para rebotes continuos en ángulos cerrados.
2. **THE 4 FORTRESSES:** 4 búnkeres esquineros con aberturas defensivas y un patio central de combate.
3. **NEON PILLARS:** Columnas y túneles rectos ideales para acelerar la bala y usar Dash.
4. **THE VORTEX:** Obstáculos orbitales concéntricos que canalizan la bala en trayectorias elípticas.
5. **ACID MATRIX:** Pasajes en zigzag con tinte radioactivo y bumpers esquineros.
6. **MAGMA CORE:** Caldera volcánica con bumpers de calor y paredes de choque frontales.
7. **VOID OMEGA:** Monolitos espaciales y vacío cósmico para combate a máxima velocidad.
8. **HYPER CUBE:** Anillos concéntricos y ángulos de 90 grados.
9. **CHAOS PINBALL:** Bumpers multiplicados de alto rebote estilo pinball frenético.
10. **GLACIAL SANCTUARY:** Búnker de diamante helado con corredores cristalinos y bumpers de alta velocidad.
11. **TOXIC REACTOR:** Núcleo de reactor nuclear con cámaras de contención y pasajes de estrangulamiento.
12. **SUPERNOVA CRUCIBLE:** Sistema orbital de doble núcleo y alerones deflectores de plasma.
13. **ECLIPSE RUINS:** Patios ceremoniales con monolitos solares y pórticos perimetrales.

---

## 👥 Soporte para 20 Jugadores
- **Modo Solo:** Elige entre 1 y 19 bots IA (hasta 20 jugadores en la arena) usando el slider continuo o botones de acceso rápido.
- **Modo Online:** Salas multijugador en tiempo real con WebSockets para hasta 20 jugadores reales por sala.
