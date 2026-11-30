#!/usr/bin/env bash
# Inicia el agente en Linux o macOS.
set -e
cd "$(dirname "$0")"
if [ ! -f .venv/instalado2 ]; then
  echo "Preparando todo por primera vez..."
  python3 -m venv .venv
  .venv/bin/python -m pip install --disable-pip-version-check -q -r requirements.txt
  .venv/bin/python -m pip install --disable-pip-version-check -q -r requirements-video.txt \
    || echo "Aviso: no se pudo instalar el modulo de video. Va a funcionar con imagenes fijas."
  touch .venv/instalado2
fi
exec .venv/bin/python agente.py "$@"
