# AI Agent Factory - Backend Setup (No Docker Required)

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
# Copy the local environment template
cp .env.local .env

# Edit .env and add your API keys:
# - OPENAI_API_KEY (required for agent generation)
# - ANTHROPIC_API_KEY (optional, for better code generation)
# - LANGSMITH_API_KEY (optional, for monitoring)
```

### 3. Initialize Database (SQLite)
```bash
cd backend
npx prisma generate --schema=./prisma/schema.sqlite.prisma
npx prisma migrate dev --schema=./prisma/schema.sqlite.prisma --name init
```

### 4. Start the Backend Server
```bash
# From the root directory
npm run backend:dev

# Or manually
npx tsx backend/src/server.dev.ts
```

The backend will start on `http://localhost:3001`

## Features Working Without Docker

✅ **SQLite Database** - No PostgreSQL needed
✅ **In-Memory Queue** - No Redis needed  
✅ **LangChain Integration** - Full LLM orchestration
✅ **WebSocket Support** - Real-time updates
✅ **Hot Reload** - Automatic restart on changes

## Testing the Backend

### Health Check
```bash
curl http://localhost:3001/health
```

### Create a Test Project
```bash
curl -X POST http://localhost:3001/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name": "Test Project", "description": "Testing the backend"}'
```

### Create a Test Agent
```bash
curl -X POST http://localhost:3001/api/agents \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Agent",
    "requirements": "Classify documents into categories",
    "agentType": "CLASSIFIER"
  }'
```

## Architecture Without Docker

```
┌─────────────────────────────────────┐
│         Frontend (React)            │
│         localhost:5173              │
└────────────┬────────────────────────┘
             │ HTTP/WebSocket
┌────────────▼────────────────────────┐
│       Backend (Node.js)             │
│       localhost:3001                │
├─────────────────────────────────────┤
│ • Express.js API                    │
│ • Socket.io (Real-time)             │
│ • LangChain (AI Orchestration)      │
│ • In-Memory Queue (No Redis)        │
│ • SQLite Database (No PostgreSQL)   │
└─────────────────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      External Services              │
├─────────────────────────────────────┤
│ • OpenAI API                        │
│ • Anthropic API (optional)          │
│ • LangSmith (optional)              │
└─────────────────────────────────────┘
```

## Development Workflow

### 1. Backend Development
```bash
# Start backend with hot reload
npm run backend:dev

# Watch for TypeScript errors
npm run backend:watch
```

### 2. Database Management
```bash
# View database
npx prisma studio --schema=backend/prisma/schema.sqlite.prisma

# Reset database
npx prisma migrate reset --schema=backend/prisma/schema.sqlite.prisma

# Create new migration
npx prisma migrate dev --schema=backend/prisma/schema.sqlite.prisma --name your_migration_name
```

### 3. Testing
```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## Troubleshooting

### Issue: "Cannot find module" errors
```bash
# Regenerate Prisma client
cd backend
npx prisma generate --schema=./prisma/schema.sqlite.prisma
```

### Issue: Database locked
```bash
# Stop all Node processes and restart
pkill node
npm run backend:dev
```

### Issue: Port 3001 already in use
```bash
# Find and kill process on port 3001
lsof -i :3001
kill -9 <PID>

# Or use a different port
PORT=3002 npm run backend:dev
```

## API Endpoints

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `GET /api/projects` - List projects

### Agents
- `POST /api/agents` - Create agent
- `GET /api/agents/:id` - Get agent
- `POST /api/agents/:id/generate` - Generate agent code
- `POST /api/agents/:id/execute` - Execute agent
- `GET /api/agents/:id/metrics` - Get agent metrics

### Workflows
- `POST /api/workflows/projects/:id/workflow` - Save workflow
- `GET /api/workflows/projects/:id/workflow` - Get workflow
- `POST /api/workflows/projects/:id/discover-agents` - Discover agents
- `GET /api/workflows/templates` - Get workflow templates

### Reviews
- `GET /api/reviews/queue` - Get review queue
- `POST /api/reviews` - Submit review
- `GET /api/reviews/:id` - Get review details

## Environment Variables

```env
# Database (SQLite for local)
DATABASE_URL="file:./backend/prisma/dev.db"

# No Redis needed for local
USE_REDIS=false

# LLM APIs (required)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-... (optional)

# Monitoring (optional)
LANGSMITH_API_KEY=ls-...
LANGSMITH_PROJECT=ai-agent-factory

# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Authentication
JWT_SECRET=your_secret_here
```

## Next Steps

1. **Add your API keys** to `.env` file
2. **Start the backend** with `npm run backend:dev`
3. **Test the API** with the curl commands above
4. **Connect the frontend** (runs on port 5173)

## Production Deployment

For production, you should:
1. Use PostgreSQL instead of SQLite
2. Use Redis for queue management
3. Set up proper authentication
4. Configure HTTPS
5. Use environment-specific configs

But for local development and testing, this setup works perfectly without any Docker or complex infrastructure!