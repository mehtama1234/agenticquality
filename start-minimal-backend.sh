#!/bin/bash

# Start minimal-app backend for live integration testing

echo "🚀 Starting minimal-app backend for live integration..."

# Check if minimal-app directory exists
if [ ! -d "minimal-app" ]; then
    echo "❌ Error: minimal-app directory not found"
    echo "Make sure you're running this script from the agenticquality root directory"
    exit 1
fi

cd minimal-app/backend

# Check if requirements are installed
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install requirements if needed
echo "📦 Installing/updating requirements..."
pip install -q -r requirements.txt

# Create uploads directory if it doesn't exist
mkdir -p uploads

echo "✅ Starting FastAPI server on http://localhost:8000"
echo "📄 Upload endpoint: POST /upload"
echo "🔄 Excel processing: /read_excel_data"
echo ""
echo "Press Ctrl+C to stop the server"

# Start the server
python main.py