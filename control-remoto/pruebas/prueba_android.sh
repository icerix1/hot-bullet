#!/usr/bin/env bash
# Prueba de la app Android en un emulador: la instala, le pasa el enlace del
# agente (que corre en la maquina anfitriona) y verifica que se conecte.
# Uso: prueba_android.sh <apk> <registro del agente>
set -euo pipefail
APK="$1"; REGISTRO="$2"
TOKEN=$(grep -o '/#[^ ]*' "$REGISTRO" | head -1 | cut -c3-)
adb install -r "$APK"
adb logcat -c
# 10.0.2.2 es la maquina anfitriona vista desde el emulador
adb shell "am start -W -n app.controlremoto/.MainActivity -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT 'http://10.0.2.2:8799/#$TOKEN'"
ok=0
for _ in $(seq 1 45); do
  if grep -q "Se conecto un dispositivo" "$REGISTRO"; then ok=1; break; fi
  sleep 2
done
sleep 8
adb exec-out screencap -p > captura-android.png || true
adb logcat -d -s AndroidRuntime:E chromium:I > logcat.txt || true
tail -5 "$REGISTRO"
if [ "$ok" != 1 ]; then echo "La app no se conecto al agente"; tail -40 logcat.txt; exit 1; fi
if grep -q "FATAL EXCEPTION" logcat.txt; then echo "La app se cerro con error"; cat logcat.txt; exit 1; fi
adb shell pidof app.controlremoto
echo "APP OK"
