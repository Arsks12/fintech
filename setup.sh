#!/bin/bash

# Setup script for Round-Up Savings Simulator

echo "🚀 Setting up Round-Up Savings Simulator..."

# Navigate to project directory
cd "$(dirname "$0")"

# Remove old files if they exist
echo "🧹 Cleaning up old files..."
rm -f index.html app.js styles.css 2>/dev/null

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "Available commands:"
    echo "  npm run dev    - Start development server"
    echo "  npm run build  - Build for production"
    echo "  npm start      - Start production server"
    echo "  vercel --prod  - Deploy to Vercel"
    echo ""
else
    echo "❌ Installation failed. Please check your npm setup."
    exit 1
fi
