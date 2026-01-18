# DevOps Demo Application

A minimalistic Todo application built for learning DevOps and containerization concepts. This app demonstrates a full-stack application with Express.js backend, PostgreSQL database, and a simple HTML/CSS/JavaScript frontend.

## Architecture

- **Frontend**: HTML, CSS, JavaScript (served via Nginx)
- **Backend**: Express.js + Node.js REST API
- **Database**: PostgreSQL

## Features

- Create, read, update, and delete todos
- Mark todos as completed
- RESTful API endpoints
- Docker containerization
- Docker Compose orchestration

## Project Structure

```
demo_app/
├── backend/           # Express.js API
│   ├── server.js     # Main server file
│   ├── package.json  # Node.js dependencies
│   └── Dockerfile    # Backend container image
├── frontend/         # HTML/CSS/JS frontend
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Dockerfile    # Frontend container image
├── database/         # Database initialization
│   └── init.sql     # Schema and sample data
├── docker-compose.yml # Orchestration configuration
└── README.md
```

## Quick Start with Docker Compose

The easiest way to run the entire application:

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (cleans database)
docker-compose down -v
```

The application will be available at:
- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

## Manual Setup (Development)

### Prerequisites

- Node.js 18+ installed
- PostgreSQL installed and running

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Update .env with your database credentials

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

### Database Setup

```bash
# Create database
createdb demo_db

# Run initialization script
psql -d demo_db -f ../database/init.sql
```

### Frontend Setup

The frontend is static HTML/CSS/JS. You can:

1. **Option 1**: Open `frontend/index.html` directly in a browser
   - Update `API_URL` in `script.js` if needed

2. **Option 2**: Serve with a simple HTTP server
   ```bash
   cd frontend
   python -m http.server 8080
   # or
   npx serve .
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get a single todo |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

## Docker Commands for Learning

### Build individual images

```bash
# Build backend image
docker build -t demo-backend ./backend

# Build frontend image
docker build -t demo-frontend ./frontend

# Build database image (uses official postgres image)
docker pull postgres:15-alpine
```

### Run containers individually

```bash
# Run database
docker run -d \
  --name demo_db \
  -e POSTGRES_DB=demo_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -v postgres_data:/var/lib/postgresql/data \
  postgres:15-alpine

# Run backend
docker run -d \
  --name demo_backend \
  -e DB_HOST=host.docker.internal \
  -e DB_PORT=5432 \
  -e DB_NAME=demo_db \
  -e DB_USER=postgres \
  -e DB_PASSWORD=postgres \
  -p 3000:3000 \
  demo-backend

# Run frontend
docker run -d \
  --name demo_frontend \
  -p 80:80 \
  demo-frontend
```

### Useful Docker Commands

```bash
# List running containers
docker ps

# View container logs
docker logs demo_backend
docker logs -f demo_backend  # Follow logs

# Execute command in container
docker exec -it demo_backend sh

# Inspect container
docker inspect demo_backend

# View container stats
docker stats

# Remove containers
docker stop demo_backend demo_frontend demo_db
docker rm demo_backend demo_frontend demo_db

# Remove images
docker rmi demo-backend demo-frontend
```

## Environment Variables

### Backend (.env)

```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=demo_db
DB_USER=postgres
DB_PASSWORD=postgres
```

## Learning Objectives

This demo application helps you learn:

1. **Containerization**: Docker basics, Dockerfile creation
2. **Orchestration**: Docker Compose for multi-container apps
3. **Networking**: Container communication and port mapping
4. **Volumes**: Persistent data storage
5. **Dependencies**: Service dependencies and health checks
6. **Environment Variables**: Configuration management
7. **Build Process**: Multi-stage builds and optimization

## Next Steps for DevOps Learning

1. Add a reverse proxy (Nginx) in front of the services
2. Implement CI/CD pipeline (GitHub Actions, GitLab CI)
3. Deploy to cloud platforms (AWS, Azure, GCP)
4. Learn Kubernetes for container orchestration
5. Add monitoring and logging (Prometheus, Grafana)
6. Implement security best practices
7. Set up automated testing

## Troubleshooting

### Database connection issues

- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify network connectivity between containers

### Port conflicts

- Change port mappings in `docker-compose.yml`
- Check if ports 80, 3000, or 5432 are already in use

### Container build failures

- Clear Docker cache: `docker system prune -a`
- Rebuild without cache: `docker-compose build --no-cache`

## License

ISC