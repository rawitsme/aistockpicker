#!/bin/bash

echo "🚀 Starting Stock Strategy Predictor..."
echo "📁 Navigating to project directory..."

cd /Users/apple/stratbuild/stock-strategy-predictor

echo "✅ Current directory: $(pwd)"
echo "🔍 Checking for package.json..."

if [ -f "package.json" ]; then
    echo "✅ Found package.json"
    echo "🚀 Starting development server..."
    npm run dev
else
    echo "❌ package.json not found! Something is wrong."
    echo "📂 Files in current directory:"
    ls -la
fi 