<div align="center">

# WOLF X — Developer Portfolio & Admin CMS

**Engineering Ideas Into Reality**

A full-stack, PostgreSQL-backed personal developer portfolio and lightweight Admin CMS built for **K. Dinupa Dulnith** under the **WOLF X** personal brand.

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://wolfx-portfolio-cms.vercel.app/)
[![.NET 10](https://img.shields.io/badge/.NET-10.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon%20%2F%20EF%20Core%2010-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Azure Container Apps](https://img.shields.io/badge/Azure-Container%20Apps-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://azure.microsoft.com/)

</div>

---

## Overview

**WOLF X** is a production-ready, 100% database-driven developer portfolio paired with a secure Admin CMS (`/admin`). Every section on the public portfolio—profile details, typing roles, experience timeline, featured projects, categorized technical skills, learning journey, and visitor contact inbox—is stored in **PostgreSQL** and served through a **.NET 10 Clean Architecture** REST API.

> *"THINK DIFFERENT. BUILD BETTER. KEEP EVOLVING."*

---

## Architecture

```mermaid
flowchart LR
    U[Visitor / Admin Browser] -->|HTTPS| V[Vercel Edge CDN<br/>React 19 + Tailwind CSS v4]
    V -->|/api/v1/* Same-Origin Rewrite| ACA[Azure Container Apps<br/>.NET 10 Web API]
    ACA -->|EF Core 10 + Npgsql| DB[(Neon PostgreSQL<br/>Singapore)]
    U -->|Live GitHub Stats| GH[GitHub REST API]
    GHA[GitHub Actions CI/CD] -->|Docker Build & Push| GHCR[ghcr.io/wolf-x-kd/wolfx-api]
    GHCR -->|Pull Image| ACA
```

### Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (`/client`)** | React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, Axios, React Router |
| **Backend (`/server`)** | .NET 10 (`net10.0`), ASP.NET Core Web API, Clean Architecture (`Domain`, `Application`, `Infrastructure`, `Api`), ProblemDetails Global Exception Middleware, Fixed-Window Rate Limiting, Swagger / OpenAPI |
| **Database & ORM** | PostgreSQL (Neon / local PostgreSQL), Entity Framework Core 10 (`Npgsql.EntityFrameworkCore.PostgreSQL`), Fluent API Configurations, Automated Startup Migrations & `DbSeeder` |
| **Security & Auth** | JWT Bearer access tokens (held strictly in memory on the frontend) + SHA-256 hashed refresh tokens rotated via `HttpOnly`, `Secure`, `SameSite=Strict` cookies + PBKDF2 password hashing |
| **Cloud & CI/CD** | Multi-stage Docker (`server/Dockerfile`), GitHub Actions → GitHub Container Registry (`ghcr.io`), Azure Container Apps (`Malaysia West`), Vercel (`vercel.json` same-origin `/api/v1` proxy) |

---

## Key Features

### Public Portfolio (`/`)
- **Cyber-Dark Design System:** Deep Obsidian (`#050505`), Dark Slate glassmorphic surfaces (`#111827`), Electric Indigo (`#6366F1`), and `JetBrains Mono` / `Plus Jakarta Sans` typography with `prefers-reduced-motion` support.
- **Hero & Live Typewriter:** Animated cyber grid + wave backdrop, cycling developer roles, and database-driven status badges.
- **About & Live GitHub Summary:** Bio, engineering highlights, and live public repository/follower metrics fetched from `api.github.com/users/WOLF-X-KD` with graceful fallback.
- **Experience Timeline:** Structured industry timeline highlighting areas of involvement and enterprise projects.
- **Featured Projects & Modal Inspection:** Interactive category filters (`All`, `Full-Stack`, `Enterprise`, `Microservices`, `AI & ML`) and accessible native `<dialog>` modal (`showModal()`, light-dismiss + `Esc` support) for inspecting project architecture and stacks.
- **Technology Arsenal & Learning Journey:** Filterable domain tabs across 7 technical categories and a 6-card continuous learning grid.
- **Contact & Support:** Rate-limited contact form (`POST /api/v1/contact`) with post-interaction validation (`:user-invalid`, `aria-invalid`) and toast feedback, direct social links, and a Buy Me a Coffee card.

### Hidden Admin CMS (`/admin`)
- Protected behind JWT authentication with automatic silent token refresh (`POST /api/v1/auth/refresh`) and `401` single-flight Axios retry interceptor.
- Full PostgreSQL CRUD management across 6 tabs:
  - **Projects** (create, edit, feature toggle, tech stack tags, delete)
  - **Skills** (categorized across all 7 domains)
  - **Experiences** (role, period, areas of involvement, related projects)
  - **Learning Journey** (topics & focus areas)
  - **Profile & Social Links** (brand, bio, typing roles, highlights, social URLs)
  - **Messages Inbox** (view visitor inquiries, toggle read/unread status, delete)

---

## Monorepo Structure

```text
wolfx-portfolio-cms/
├── .github/
│   └── workflows/
│       └── publish-server.yml          # Builds server/Dockerfile & pushes to ghcr.io
├── client/                             # React 19 + Vite + TypeScript + Tailwind CSS
│   ├── public/
│   │   └── staticwebapp.config.json    # Azure Static Web Apps SPA fallback
│   ├── src/
│   │   ├── components/                 # Navbar, Hero, About, Experience, Projects, Skills, Learning, Contact, Footer, Modal, Toast
│   │   ├── components/admin/           # AdminLoginForm, ConfirmDeleteDialog
│   │   ├── context/                    # AuthContext (in-memory JWT + cookie refresh)
│   │   ├── pages/                      # HomePage (/) & Admin CMS (/admin)
│   │   ├── services/                   # Axios client & typed API wrappers
│   │   └── types/                      # TypeScript DTO interfaces
│   ├── .env.example
│   ├── vercel.json                     # Vercel /api/v1 proxy & SPA rewrite
│   └── vite.config.ts
├── server/                             # .NET 10 Clean Architecture Solution
│   ├── Dockerfile                      # Multi-stage .NET 10 SDK -> ASP.NET Core 10 runtime
│   ├── WolfX.slnx
│   └── src/
│       ├── WolfX.Domain/               # Entities (Profile, Experience, Project, Skill, LearningItem, ContactMessage, AdminUser, RefreshToken) & AppException
│       ├── WolfX.Application/          # DTOs, Repository/Security Interfaces, Services
│       ├── WolfX.Infrastructure/       # WolfXDbContext, Fluent Configurations, Migrations, DbSeeder, PostgreSqlConnectionHelper, JWT/PBKDF2
│       └── WolfX.Api/                  # Controllers (/api/v1/*), GlobalExceptionHandlingMiddleware, Program.cs, appsettings.json
├── .gitignore
├── LICENSE
└── README.md
```

---

## Local Development Setup

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js 20+](https://nodejs.org/) & npm
- [PostgreSQL 15+](https://www.postgresql.org/download/) (local installation or Docker)

### 1. Start PostgreSQL
Run PostgreSQL locally or via Docker:

```bash
docker run --name wolfx-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=wolfx_portfolio \
  -p 5432:5432 \
  -d postgres:17-alpine
```

Configure your local connection string in `server/src/WolfX.Api/appsettings.Development.json` (excluded from Git via `.gitignore`):

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=wolfx_portfolio;Username=postgres;Password=yourpassword"
  }
}
```

> Both standard Npgsql key-value connection strings (`Host=...`) and `postgresql://` URIs (such as Neon) are supported automatically by `PostgreSqlConnectionHelper`.

### 2. Run the .NET 10 Backend API

```bash
cd server
dotnet restore
dotnet run --project src/WolfX.Api
```

On startup, `Program.cs` automatically ensures the target database exists, runs EF Core migrations (`InitialCreate`), and executes `DbSeeder` when tables are empty.

- **API Base URL:** `http://localhost:5099/api/v1` (or `https://localhost:7085/api/v1` with `--launch-profile https`)
- **Swagger UI:** `http://localhost:5099/swagger`

### 3. Run the React 19 Frontend

```bash
cd client
npm install
npm run dev
```

- **Portfolio:** `http://localhost:5173`
- **Admin CMS:** `http://localhost:5173/admin`

Default local admin seed credentials (from `server/src/WolfX.Api/appsettings.json`):
- **Email:** `admin@wolfx.dev`
- **Password:** `WolfX@Admin2026!`

> **Production Security Note:** Always override `ConnectionStrings__DefaultConnection`, `Jwt__SigningKey` (32+ random characters), `AdminSeed__Email`, `AdminSeed__Password`, and `Cors__AllowedOrigins__0` via environment variables or secret stores before deploying.

---

## API Reference (`/api/v1`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/portfolio` | Public | Aggregated profile, experience, featured projects, categorized skills, and learning items |
| `GET` | `/api/v1/projects` | Public | Project listing with optional `?category=` and `?tech=` query filters |
| `GET` | `/api/v1/projects/{id}` | Public | Single project details |
| `POST` | `/api/v1/contact` | Public *(Rate-limited)* | Submit visitor inquiry to PostgreSQL (`5` req/min per IP) |
| `POST` | `/api/v1/auth/login` | Public | Authenticate admin; returns access JWT and sets `HttpOnly`, `Secure`, `SameSite=Strict` refresh cookie |
| `POST` | `/api/v1/auth/refresh` | Cookie | Rotates refresh token with reuse detection and issues a new access JWT |
| `POST` | `/api/v1/auth/logout` | Cookie | Revokes active refresh token and clears cookie |
| `GET` | `/api/v1/auth/me` | Admin JWT | Returns authenticated admin profile |
| `GET / PUT` | `/api/v1/admin/profile` | Admin JWT | Read and update portfolio profile, highlights, and social links |
| `GET / POST / PUT / DELETE` | `/api/v1/admin/projects` | Admin JWT | Full CRUD for projects |
| `GET / POST / PUT / DELETE` | `/api/v1/admin/experiences` | Admin JWT | Full CRUD for work experiences |
| `GET / POST / PUT / DELETE` | `/api/v1/admin/skills` | Admin JWT | Full CRUD for categorized skills |
| `GET / POST / PUT / DELETE` | `/api/v1/admin/learning` | Admin JWT | Full CRUD for learning journey items |
| `GET / PATCH / DELETE` | `/api/v1/admin/messages` | Admin JWT | List messages, toggle read/unread (`PATCH .../read`), and delete inquiries |

---

## Cloud Deployment Overview

- **Database (Neon):** Serverless PostgreSQL (`neondb`) in AWS Singapore (`ap-southeast-1`) connected via SSL + channel binding.
- **Backend (Azure Container Apps + GitHub Actions):**
  - `.github/workflows/publish-server.yml` builds `server/Dockerfile` and publishes `ghcr.io/wolf-x-kd/wolfx-api:latest`.
  - Azure Container App (`Malaysia West`, port `8080`) runs the container with Neon, JWT, AdminSeed, and CORS environment variables.
- **Frontend (Vercel):**
  - Root directory set to `client`.
  - `client/vercel.json` proxies `/api/v1/:path*` to the Azure Container Apps backend so `SameSite=Strict` refresh cookies and API calls operate on a single origin with zero CORS friction.

---

## Author

**K. Dinupa Dulnith (`WOLF X`)**  
Software Engineer | Full-Stack Developer | 4th Year Undergraduate at SLIIT

- **Live Site:** [wolfx-portfolio-cms.vercel.app](https://wolfx-portfolio-cms.vercel.app/)
- **GitHub:** [@WOLF-X-KD](https://github.com/WOLF-X-KD)
- **LinkedIn:** [dinupa-dulnith](https://linkedin.com/in/dinupa-dulnith)
- **Email:** dinupadulnith2002@gmail.com
- **Support:** [Buy Me a Coffee](https://www.buymeacoffee.com/TechWolf)

---

<div align="center">
<sub>Licensed under the terms of the <a href="./LICENSE">LICENSE</a> included in this repository.</sub>
</div>
