# School Management System v3.0

Modern, scalable school management system built with NestJS, React, TypeScript, and PostgreSQL.

## Tech Stack

### Backend
- **Framework:** NestJS
- **Language:** TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Caching:** Redis
- **Authentication:** JWT

### Frontend
- **Framework:** React 18+
- **Language:** TypeScript
- **Build Tool:** Vite
- **UI Library:** Shadcn/ui + Tailwind CSS
- **State Management:** Zustand + TanStack Query
- **Routing:** React Router v6

## Project Structure

```
school-management-v3/
├── apps/
│   ├── backend/         # NestJS API server
│   └── frontend/        # React application
├── packages/
│   ├── shared-types/    # Shared TypeScript types
│   └── utils/           # Shared utilities
├── docker/              # Docker configuration
└── .github/workflows/   # CI/CD pipelines
```

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm 8+
- Docker & Docker Compose (for local database)

### Installation

```bash
# Install dependencies
pnpm install

# Start development environment
pnpm dev

# Start with Docker
pnpm docker:up
```

### Development

```bash
# Run backend only
pnpm backend dev

# Run frontend only
pnpm frontend dev

# Run tests
pnpm test

# Run linting
pnpm lint
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Backend
DATABASE_URL=postgresql://admin:password@localhost:5432/school_management
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key

# Frontend
VITE_API_URL=http://localhost:3000/api/v1
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:3000/api/docs
- OpenAPI JSON: http://localhost:3000/api/docs-json

## Features

- 🔐 Secure authentication & authorization
- 👥 User management (Admin, Teacher, Student)
- 📚 Subject & curriculum management
- 📝 Test & assessment management
- 🎯 Extra-curricular activities
- 💰 Financial management
- 📊 Analytics & reporting
- 📱 Responsive design
- 🚀 High performance
- 🔒 Security best practices

## License

MIT
