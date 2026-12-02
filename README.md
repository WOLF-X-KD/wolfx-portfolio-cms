# WOLF X — Personal Developer Portfolio & Admin CMS

Production-ready personal developer portfolio and lightweight Admin CMS for **K. Dinupa Dulnith** under the **WOLF X** personal brand.

---

## Architecture & Tech Stack

- **Frontend (`/client`):** React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, Axios, React Router.
- **Backend (`/server`):** .NET 10 (`net10.0`) ASP.NET Core Web API following Clean/Layered Architecture (`WolfX.Domain`, `WolfX.Application`, `WolfX.Infrastructure`, `WolfX.Api`), Global Exception Handling Middleware (`ProblemDetails`), Rate Limiting, and OpenAPI/Swagger.
- **Database:** PostgreSQL with Entity Framework Core 10 (`Npgsql.EntityFrameworkCore.PostgreSQL`), automated startup migrations, and automatic initial data seeding (`DbSeeder`).
- **Authentication:** JWT Bearer access tokens held strictly in memory on the frontend + opaque rotated refresh tokens stored in an `HttpOnly`, `Secure`, `SameSite=Strict` cookie.

---

## Monorepo Structure

```text
WOLF-X/
├── client/                     # React 19 + Vite + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/         # Navbar, Hero, About, Experience, Projects, Skills, Learning, Contact, Footer
│   │   ├── context/            # AuthContext (in-memory JWT + cookie refresh)
│   │   ├── pages/              # HomePage (/) & hidden Admin CMS (/admin)
│   │   └── services/           # Axios client with 401 refresh interceptor
├── server/                     # .NET 10 Clean Architecture Solution
│   ├── WolfX.slnx
│   └── src/
│       ├── WolfX.Domain/       # Entities & Domain Exceptions
│       ├── WolfX.Application/  # DTOs, Repository/Service Interfaces, Business Services
│       ├── WolfX.Infrastructure/ # EF Core 10 DbContext, Fluent Configurations, Migrations, DbSeeder, JWT/PBKDF2
│       └── WolfX.Api/          # Controllers (/api/v1/*), Middleware, Program.cs, appsettings.json
└── README.md
```

---

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js 20+](https://nodejs.org/) & npm
- [PostgreSQL 15+](https://www.postgresql.org/download/) (local installation or Docker)

---

## 1. Start PostgreSQL

Create the `wolfx_portfolio` database locally, or launch PostgreSQL via Docker:

```bash
docker run --name wolfx-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=wolfx_portfolio \
  -p 5432:5432 \
  -d postgres:17-alpine
```

Update `server/src/WolfX.Api/appsettings.json` (`ConnectionStrings:DefaultConnection`) if your local PostgreSQL username, password, host, or port differs:

```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=wolfx_portfolio;Username=postgres;Password=yourpassword"
}
```

---

## 2. Run the .NET 10 Backend API

```bash
cd server
dotnet restore
dotnet run --project src/WolfX.Api
```

On startup, the API automatically:
1. Applies all pending EF Core PostgreSQL migrations (`InitialCreate`).
2. Runs `DbSeeder` to seed the WOLF X profile, experience (`D.J. Group of Companies`), 4 featured projects, categorized skills (7 domains), 6 learning journey items, and the default admin account.

- **API Base URL:** `http://localhost:5099/api/v1` (or `https://localhost:7085/api/v1` with `--launch-profile https`)
- **Swagger UI:** `http://localhost:5099/swagger`

### Default Admin Credentials (from `appsettings.json`)
- **Route:** `http://localhost:5173/admin`
- **Email:** `admin@wolfx.dev`
- **Password:** `WolfX@Admin2026!`

> **Security Note:** Change `Jwt:SigningKey`, `AdminSeed:Password`, and database credentials via environment variables or user secrets before deploying to production.

---

## 3. Run the React 19 Frontend

```bash
cd client
npm install
npm run dev
```

- **Portfolio URL:** `http://localhost:5173`
- **Hidden Admin CMS:** `http://localhost:5173/admin`

If your API runs on a custom port, copy `client/.env.example` to `client/.env` and set `VITE_API_URL`.

---

## Key API Endpoints (`/api/v1`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/portfolio` | Public | Aggregated profile, experience, featured projects, skills, and learning items |
| `GET` | `/api/v1/projects` | Public | Project list with optional `?category=` & `?tech=` filters |
| `GET` | `/api/v1/projects/{id}` | Public | Single project details |
| `POST` | `/api/v1/contact` | Public (Rate-limited) | Submit contact form inquiry to PostgreSQL |
| `POST` | `/api/v1/auth/login` | Public | Authenticate admin; returns in-memory JWT & sets `HttpOnly` refresh cookie |
| `POST` | `/api/v1/auth/refresh` | Cookie | Rotates refresh token & issues new JWT |
| `POST` | `/api/v1/auth/logout` | Cookie | Revokes refresh token & clears cookie |
| `GET/POST/PUT/DELETE` | `/api/v1/admin/projects` | Admin JWT | Manage portfolio projects |
| `GET/POST/PUT/DELETE` | `/api/v1/admin/experiences` | Admin JWT | Manage work experiences |
| `GET/POST/PUT/DELETE` | `/api/v1/admin/skills` | Admin JWT | Manage skills |
| `GET/PATCH/DELETE` | `/api/v1/admin/messages` | Admin JWT | View, mark read/unread, and delete visitor messages |
