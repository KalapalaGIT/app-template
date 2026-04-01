# Project Context

This is a full-stack web application template designed for AI agents and students to use as a clean, robust foundation for building modern web applications. The goal is simplicity, minimal boilerplate, and clear boundaries between the frontend, backend, and database.

## Tech Stack Overview

### Frontend
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **State Management:** React Context (`appContext.tsx`) + standard hooks
- **Data Fetching:** Standard `fetch` API against the local backend

### Backend
- **Framework:** FastAPI
- **Language:** Python
- **Validation:** Pydantic
- **Database Client:** Supabase Python SDK

### Database & Auth
- **Provider:** Supabase
- **Authentication:** Supabase Auth (handled via backend endpoints and frontend services)

---

## Directory Structure & Responsibilities

### `/frontend`
Controls all user interfaces, client-side routing, and client state.

- `frontend/app/`
  - **`(dashboard)`**: Protected routes mapping to the authenticated experience.
  - **`components/`**: Reusable React components. Keep them focused and stateless where possible.
  - **`services/`**: API interaction layers. Every call to the backend should be encapsulated in a service function here.
  - **`lib/`**: Utility functions, formatting, and constants.
  - **`appContext.tsx`**: Lightweight global context definition.
  - **`layout.tsx`, `page.tsx`**: Next.js App Router root files.

### `/backend`
Serves as the central API, handles business logic, implements security, and talks to the Supabase database.

- `backend/app/`
  - **`api/`**: FastAPI routers containing the endpoint definitions. Should only handle HTTP concerns (request parsing, response formatting).
  - **`core/`**: Configuration, settings, and environment variables.
  - **`db/`**: Supabase client initialization and any database-specific utilities.
  - **`schemas/`**: Pydantic models for request validation and response serialization.
  - **`services/`**: The actual business logic. The API routes should call functions from these services.

---

## Architectural Principles & Rules for AI Agents

1. **Don't Overengineer:** If it's used once, it doesn't need to be abstracted into a generalized component or function. Solve the immediate problem clearly.
2. **TypeScript Default:** Always use TypeScript on the frontend. Use explicit typing over implicit `any`.
3. **Pydantic Validation:** Always validate incoming API requests and outgoing responses using Pydantic models on the backend.
4. **Service Layer:** Do not put database calls directly in API route handlers or frontend components. Use the `backend/app/services` and `frontend/app/services` layers.
5. **No Logic in UI:** Keep complex data transformations out of the React components. Do that in the frontend services or backend.
6. **Error Handling:** Fall back gracefully. The backend must catch exceptions and return valid JSON error responses. The frontend must anticipate these errors.
7. **No Magic Strings/Numbers:** Extract important strings, API paths, and configuration values into dedicated constant files or environment variables.

When interacting with this codebase, prioritize stability, readable code over clever code, and strict adherence to the defined architecture.
