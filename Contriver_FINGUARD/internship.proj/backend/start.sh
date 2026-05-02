#!/bin/bash
echo "Installing backend dependencies..."
pip install -r requirements.txt
echo ""
echo "Starting FinGuard API server..."
uvicorn main:app --reload --host 0.0.0.0 --port 8000
