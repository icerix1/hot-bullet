#!/usr/bin/env bash
# Inicia el agente en Linux o macOS.
set -e
cd "$(dirname "$0")"
if [ ! -f .venv/instalado ]; then
  echo "Preparando todo por primera vez..."
  python3 -m venv .venv
  .venv/bin/python -m pip install --disable-pip-version-check -q -r requirements.txt
  touch .venv/instalado
fi
exec .venv/bin/python agente.py "$@"
