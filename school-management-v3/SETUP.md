# Setup Guide for School Management System v3.0

## Quick Start

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js** 20+ ([Download](https://nodejs.org/))
- **pnpm** 8+ (Run: `npm install -g pnpm`)
- **Docker** & **Docker Compose** ([Download](https://www.docker.com/))
- **Git** ([Download](https://git-scm.com/))

### 2. Installation Steps

```bash
# Navigate to project directory
cd school-management-v3

# Install dependencies
pnpm install

# Start Docker containers (PostgreSQL + Redis)
docker-compose up -d

# Wait for database to be ready (check with: docker-compose ps)
# All services should show "healthy" status

# Generate Prisma Client
cd apps/backend
pnpm prisma:generate

# Run database migrations
pnpm prisma:migrate

# Seed the database with sample data
npx prisma db seed

# Go back to root
cd ../..

# Start development servers
pnpm dev
```

### 3. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api/v1
- **API Documentation:** http://localhost:3000/api/docs
- **Prisma Studio:** Run `cd apps/backend && pnpm prisma:studio`

### 4. Default Login Credentials

After seeding, use these credentials:

**Admin:**
- Email: `admin@school.com`
- Password: `admin123`

**Teacher:**
- Email: `john.doe@school.com`
- Password: `teacher123`

**Student:**
- Email: `jane.smith@school.com`
- Password: `student123`

## Development Workflow

### Running Services

```bash
# Run everything (backend + frontend)
pnpm dev

# Run backend only
pnpm backend dev

# Run frontend only
pnpm frontend dev

# Run tests
pnpm test

# Run linting
pnpm lint

# Format code
pnpm format
```

### Database Operations

```bash
cd apps/backend

# Create a new migration
pnpm prisma:migrate

# Open Prisma Studio (Database GUI)
pnpm prisma:studio

# Reset database (WARNING: Deletes all data!)
npx prisma migrate reset

# Seed database
npx prisma db seed
```

### Docker Commands

```bash
# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Check status
docker-compose ps

# Restart a specific service
docker-compose restart postgres
```

## Testing the Backend API

### Using Swagger UI

1. Start the backend: `cd apps/backend && pnpm dev`
2. Open: http://localhost:3000/api/docs
3. Try the `/auth/login` endpoint with admin credentials
4. Copy the access token
5. Click "Authorize" button and paste the token
6. Test other endpoints

### Using cURL

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@school.com","password":"admin123"}'

# Get current user (replace YOUR_TOKEN)
curl http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get all users (Admin only)
curl http://localhost:3000/api/v1/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Project Structure

```
school-management-v3/
├── apps/
│   ├── backend/              # NestJS API
│   │   ├── prisma/          # Database schema & migrations
│   │   ├── src/
│   │   │   ├── modules/     # Feature modules
│   │   │   ├── database/    # Prisma service
│   │   │   └── main.ts      # Entry point
│   │   └── package.json
│   └── frontend/            # React app (TBD)
├── packages/                # Shared packages
├── docker-compose.yml       # Docker services
└── package.json            # Root workspace config
```

## Common Issues & Solutions

### Issue: Port already in use

```bash
# Check what's using the port
lsof -i :3000  # or :5432, :6379

# Kill the process
kill -9 <PID>
```

### Issue: Database connection failed

```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart PostgreSQL
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

### Issue: Prisma Client not generated

```bash
cd apps/backend
pnpm prisma:generate
```

### Issue: Migration failed

```bash
# Reset and re-run migrations
cd apps/backend
npx prisma migrate reset
pnpm prisma:migrate
```

## Next Steps

1. ✅ Backend API is ready
2. 🚧 Frontend development (Next step)
3. 🚧 Teacher & Student modules
4. 🚧 Subject & Test modules
5. 🚧 Analytics & Reports

## Support

For issues, check:
- API Documentation: http://localhost:3000/api/docs
- Prisma Studio: `pnpm --filter backend prisma:studio`
- Docker logs: `docker-compose logs -f`
