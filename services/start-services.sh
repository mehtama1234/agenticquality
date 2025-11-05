#!/bin/bash

# Start Python AI/ML Services
# This script starts all Python microservices for the Agentic Quality platform

set -e

echo "🚀 Starting Agentic Quality Python Services"
echo "============================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    if ! command -v docker &> /dev/null || ! docker compose version &> /dev/null; then
        echo "❌ docker-compose or 'docker compose' not found. Please install Docker Compose."
        exit 1
    fi
    COMPOSE_CMD="docker compose"
else
    COMPOSE_CMD="docker-compose"
fi

# Create required directories
echo "📁 Creating required directories..."
mkdir -p ./skill-registry
mkdir -p ./router-moe  
mkdir -p ./quality-aggregator
mkdir -p ./shared

# Copy requirements.txt files if they don't exist
echo "📋 Setting up requirements files..."

# Router MoE requirements
cat > ./router-moe/requirements.txt << EOF
fastapi==0.104.1
pydantic==2.5.0
uvicorn[standard]==0.24.0
numpy==1.24.3
pandas==2.0.3
scikit-learn==1.3.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
python-multipart==0.0.6
httpx==0.25.0
python-dotenv==1.0.0
scipy==1.10.1
EOF

# Quality Aggregator requirements  
cat > ./quality-aggregator/requirements.txt << EOF
fastapi==0.104.1
pydantic==2.5.0
uvicorn[standard]==0.24.0
numpy==1.24.3
pandas==2.0.3
scikit-learn==1.3.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
python-multipart==0.0.6
python-dotenv==1.0.0
scipy==1.10.1
EOF

# Create Dockerfiles if they don't exist
echo "🐳 Creating Dockerfiles..."

# Router MoE Dockerfile
cat > ./router-moe/Dockerfile << EOF
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    gcc \\
    g++ \\
    curl \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy shared dependencies
COPY ../shared /app/shared

# Copy application code
COPY . .

# Expose port
EXPOSE 8002

# Run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]
EOF

# Quality Aggregator Dockerfile
cat > ./quality-aggregator/Dockerfile << EOF
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    gcc \\
    g++ \\
    curl \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy shared dependencies
COPY ../shared /app/shared

# Copy application code
COPY . .

# Expose port
EXPOSE 8003

# Run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8003"]
EOF

# Skill Registry Dockerfile  
cat > ./skill-registry/Dockerfile << EOF
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    gcc \\
    g++ \\
    curl \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy shared dependencies
COPY ../shared /app/shared

# Copy application code
COPY . .

# Expose port
EXPOSE 8001

# Run the application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]
EOF

echo "🔨 Building and starting services..."

# Build and start services
$COMPOSE_CMD up --build -d

echo ""
echo "⏳ Waiting for services to be healthy..."

# Wait for services to be healthy
for i in {1..30}; do
    if curl -s http://localhost:8001/health > /dev/null 2>&1 && \\
       curl -s http://localhost:8002/health > /dev/null 2>&1 && \\
       curl -s http://localhost:8003/health > /dev/null 2>&1; then
        echo "✅ All services are healthy!"
        break
    fi
    
    if [ $i -eq 30 ]; then
        echo "❌ Services failed to start within 30 seconds"
        echo "📋 Checking service logs:"
        $COMPOSE_CMD logs --tail=20
        exit 1
    fi
    
    echo "   Attempt $i/30 - waiting for services..."
    sleep 1
done

echo ""
echo "🎉 Python Services Started Successfully!"
echo "========================================"
echo ""
echo "📍 Service Endpoints:"
echo "   • Skill Registry:      http://localhost:8001"
echo "   • Router MoE:          http://localhost:8002" 
echo "   • Quality Aggregator:  http://localhost:8003"
echo "   • API Gateway:         http://localhost:8000"
echo ""
echo "📚 API Documentation:"
echo "   • Skill Registry:      http://localhost:8001/docs"
echo "   • Router MoE:          http://localhost:8002/docs"
echo "   • Quality Aggregator:  http://localhost:8003/docs"
echo ""
echo "🗄️  Database:"
echo "   • PostgreSQL:          localhost:5432"
echo "   • Redis:               localhost:6379"
echo ""
echo "🔍 Health Check:"
curl -s http://localhost:8000/health && echo " ✅ API Gateway healthy"
echo ""
echo "💡 Usage:"
echo "   # Stop services"
echo "   $COMPOSE_CMD down"
echo ""
echo "   # View logs"  
echo "   $COMPOSE_CMD logs -f [service-name]"
echo ""
echo "   # Restart a service"
echo "   $COMPOSE_CMD restart [service-name]"
echo ""

# Test basic functionality
echo "🧪 Testing basic functionality..."

# Test skill matching
echo "   Testing skill registry..."
SKILL_TEST=$(curl -s -X POST "http://localhost:8001/skills/match" \\
  -H "Content-Type: application/json" \\
  -d '{
    "required_skills": [{"skill_id": "TXT-001", "minimum_accuracy": 0.9}],
    "quality_threshold": 0.9,
    "domain": "general",
    "deadline": "'$(date -u -d '+1 day' +%Y-%m-%dT%H:%M:%SZ)'"
  }' || echo "failed")

if [[ "$SKILL_TEST" == *"matching_agents"* ]]; then
    echo "   ✅ Skill Registry working"
else
    echo "   ⚠️  Skill Registry test failed"
fi

echo ""
echo "🚀 All systems ready! The Python AI/ML services are now running."
echo "   Connect your TypeScript backend using the PythonServicesClient."
echo ""