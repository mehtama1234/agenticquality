#!/bin/bash

echo "🚀 Setting up AI Agent Factory Backend..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your API keys"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup SQLite database
echo "🗄️ Setting up SQLite database..."
cd backend

# Copy SQLite schema
cp prisma/schema.sqlite.prisma prisma/schema.prisma

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

echo "✅ Setup complete!"
echo ""
echo "To start the backend:"
echo "  npm run dev"
echo ""
echo "To start the frontend:"
echo "  npm run dev (in another terminal)"
echo ""
echo "⚠️  Remember to add your API keys to the .env file:"
echo "  - OPENAI_API_KEY"
echo "  - ANTHROPIC_API_KEY (optional)"
echo "  - LANGSMITH_API_KEY (optional)"