# Health Care System

A multi-tenant healthcare management platform with a Next.js frontend and an Express/Prisma backend. It provides role-based access to patient records, appointments, clinical workflows, billing, pharmacy, inventory, laboratory reports, messaging, and organization administration.

## Features

- Multi-organization data model with tenant-aware authorization
- Authentication and role-based permissions
- Patient management and medical records
- Appointment scheduling and status tracking
- Doctor, department, and organization administration
- Billing, pharmacy, inventory, and laboratory modules
- Audit logging and notifications
- Real-time messaging with Socket.IO
- Supabase integration for authentication and storage
- Responsive dashboard and super-admin interfaces

## Tech Stack

### Frontend

- Next.js 15 and React 19
- TypeScript
- Tailwind CSS 4
- Redux Toolkit and TanStack Query
- Supabase SSR
- Radix UI and Recharts

### Backend

- Node.js and Express
- TypeScript
- Prisma with PostgreSQL
- Supabase
- JWT authentication
- Socket.IO
- Zod validation
- Helmet, CORS, and Morgan

## Project Structure

```text
.
├── app/                  # Next.js routes and pages
├── backend/
│   ├── prisma/           # Database schema and seed data
│   ├── src/
│   │   ├── config/       # Environment and service configuration
│   │   ├── controllers/  # HTTP request handlers
│   │   ├── middleware/   # Authentication, authorization, and validation
│   │   ├── routes/       # REST API routes
│   │   ├── services/    # Business logic
│   │   └── utils/        # Shared backend helpers
│   └── supabase/         # Row-level security policies and seed SQL
├── components/           # Shared UI and layout components
├── lib/                  # API and Supabase clients
├── providers/            # Application providers
├── store/                # Redux state and slices
└── types/                # Shared TypeScript types
```

## Prerequisites

- Node.js 20 or newer
- npm
- PostgreSQL 14 or newer
- A Supabase project for authentication and storage

## Getting Started

### 1. Install dependencies

Install the frontend dependencies from the repository root:

```bash
npm install
```

Install the backend dependencies:

```bash
cd backend
npm install
cd ..
```

### 2. Configure the frontend

Create `.env.local` in the repository root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Configure the backend

Create `backend/.env`:

```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://user:password@localhost:5432/healthcare

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
EMAIL_FROM=noreply@example.com

STORAGE_BUCKET=healthcare-uploads
REDIS_URL=
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=100
```

Keep secrets out of source control. The repository ignores local environment files.

### 4. Prepare the database

Generate the Prisma client and push the schema:

```bash
cd backend
npm run prisma:generate
npm run prisma:push
```

Optionally seed the database:

```bash
npm run prisma:seed
```

### 5. Start the applications

Start the backend:

```bash
cd backend
npm run dev
```

In another terminal, start the frontend from the repository root:

```bash
npm run dev
```

The frontend is available at `http://localhost:3000` and the backend at `http://localhost:4000`.

## API

The backend exposes its routes below `/api`:

| Endpoint | Description |
| --- | --- |
| `GET /api/health` | API health check |
| `/api/auth` | Registration, login, and authenticated profile |
| `/api/patients` | Patient list, details, creation, and deletion |
| `/api/appointments` | Appointment list, creation, and status updates |

Most resource routes require a bearer token and the appropriate permission. The backend also exposes a Socket.IO server for authenticated real-time messaging.

## Available Scripts

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production frontend build |
| `npm run start` | Start the production frontend server |
| `npm run lint` | Run frontend lint checks |

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the backend with automatic reload |
| `npm run build` | Compile the TypeScript backend |
| `npm run start` | Run the compiled backend |
| `npm run lint` | Run backend lint checks |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:push` | Synchronize the schema with the database |
| `npm run prisma:migrate` | Create and apply a development migration |
| `npm run prisma:seed` | Seed the database |
| `npm run prisma:studio` | Open Prisma Studio |

## Development Notes

- Frontend environment variables must use the `NEXT_PUBLIC_` prefix to be exposed to browser code.
- The backend uses `JWT_SECRET` to sign authentication tokens and verifies Socket.IO tokens on connection.
- Production CORS is restricted by `FRONTEND_URL`; development allows all origins.
- Database migrations are intentionally ignored by `.gitignore`; use the Prisma migration workflow when introducing schema changes.
- Apply database Row-Level Security policies from `backend/supabase/migrations/001_rls_policies.sql` when using Supabase-managed PostgreSQL.

## Production

Build and run each application separately:

```bash
# Frontend
npm run build
npm run start

# Backend
cd backend
npm run build
npm run start
```

Configure production environment variables, use a strong unique `JWT_SECRET`, restrict `FRONTEND_URL`, and use a managed PostgreSQL database with encrypted backups.
