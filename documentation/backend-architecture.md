# Agentic Quality Platform - Backend Architecture

## Technology Stack

### Core Framework
- **Node.js + Express.js** or **Python + FastAPI**
- **TypeScript** for type safety
- **WebSocket** for real-time updates

### Database
- **PostgreSQL** for main data storage
- **Redis** for caching and session management
- **MongoDB** for unstructured data (logs, metrics)

### AI/ML Integration
- **OpenAI API** integration
- **Hugging Face Transformers**
- **Custom AI model serving** (Python/FastAPI)

### Message Queue
- **Redis Bull** or **RabbitMQ** for job processing
- **Background workers** for AI processing

### Authentication
- **JWT tokens** for API authentication
- **OAuth2** for enterprise integrations

## API Endpoints Structure

### 1. Projects & Workflows
```typescript
GET    /api/projects                    // List projects
GET    /api/projects/:id               // Project details
PUT    /api/projects/:id               // Update project
POST   /api/projects                   // Create project
DELETE /api/projects/:id               // Delete project

GET    /api/projects/:id/pipeline      // Pipeline status
PUT    /api/projects/:id/pipeline      // Update pipeline
GET    /api/projects/:id/nodes         // Workflow nodes
POST   /api/projects/:id/nodes         // Add workflow node
```

### 2. AI Agents
```typescript
GET    /api/agents                     // List available agents
GET    /api/agents/:id                 // Agent details
POST   /api/agents                     // Create agent
PUT    /api/agents/:id                 // Update agent
DELETE /api/agents/:id                 // Delete agent

GET    /api/agents/:id/performance     // Performance metrics
POST   /api/agents/:id/train           // Train agent
POST   /api/agents/:id/deploy          // Deploy agent
```

### 3. Data Processing
```typescript
POST   /api/data/upload                // Upload files
GET    /api/data/:id                   // File details
DELETE /api/data/:id                   // Delete file

GET    /api/annotation-queue           // Tasks needing annotation
POST   /api/annotation-queue/:id       // Submit annotation
PUT    /api/annotation-queue/:id       // Update task

GET    /api/processing/:jobId          // Job status
POST   /api/processing/start           // Start processing job
```

### 4. Analytics & Monitoring
```typescript
GET    /api/analytics/dashboard        // Dashboard metrics
GET    /api/analytics/performance      // Performance data
GET    /api/analytics/quality          // Quality metrics

GET    /api/monitoring/health          // System health
GET    /api/monitoring/alerts          // Active alerts
```

### 5. Real-time WebSocket Events
```typescript
// Client subscribes to:
/ws/projects/:id                       // Project updates
/ws/pipeline/:id                       // Pipeline progress
/ws/agents/:id                         // Agent status
/ws/system                             // System-wide updates
```

## Database Schema

### Projects Table
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  industry VARCHAR(100),
  status VARCHAR(50) DEFAULT 'active',
  quality_score DECIMAL(5,2),
  processing_speed VARCHAR(50),
  roi VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Workflow Nodes Table
```sql
CREATE TABLE workflow_nodes (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'data-source', 'ai-agent', etc.
  status VARCHAR(50) DEFAULT 'pending',
  position_x INTEGER,
  position_y INTEGER,
  configuration JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### AI Agents Table
```sql
CREATE TABLE ai_agents (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  configuration JSONB NOT NULL,
  performance_metrics JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Annotation Queue Table
```sql
CREATE TABLE annotation_tasks (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id),
  data_item_id UUID,
  task_type VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  priority INTEGER DEFAULT 0,
  assigned_to UUID,
  annotations JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);
```

## Environment Setup

### Development Environment
```bash
# Backend setup
mkdir backend
cd backend
npm init -y
npm install express typescript @types/node @types/express
npm install cors helmet morgan bcryptjs jsonwebtoken
npm install pg @types/pg redis @types/redis
npm install socket.io multer
npm install -D nodemon ts-node @types/cors @types/helmet

# Database setup
docker run --name agentic-postgres -e POSTGRES_PASSWORD=password -d -p 5432:5432 postgres
docker run --name agentic-redis -d -p 6379:6379 redis
```

### Docker Compose Setup
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/agentic_quality
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: agentic_quality
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    ports:
      - "6379:6379"

volumes:
  postgres_data:
```

## Mock Data Implementation

The backend should initially serve mock data that matches the frontend expectations:

1. **Projects**: Emergency Medical Scans, Indigenous Language Translation
2. **Pipeline Stages**: With realistic progress percentages
3. **AI Agents**: With performance metrics and status
4. **Real-time Updates**: Simulated progress updates

This allows the frontend to work immediately while real AI processing is developed.