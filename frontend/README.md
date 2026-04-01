# Frontend Structure

This is a Next.js App Router application configured as a starting point.

## Directories

- `app/ (dashboard)/`: Protected routes container. Replace `page.tsx` with your main dashboard. Add sub-folders for separate routes (e.g., `/settings`).
- `app/components/`: Reusable React components.
  - `layout/`: App shell components like Header, Sidebar.
  - `shared/`: Generic components like Modals, Buttons.
- `app/lib/`: Types, constants, and shared untyped utilities.
- `app/services/`: API interaction wrappers. See `exampleService.ts` for the fetch pattern.
- `app/appContext.tsx`: Global React Context for state like user auth or theme.
- `app/globals.css`: Contains CSS variable design system. Modify colors here.

## How to add a new page

1. Create a folder in `app/(dashboard)/` representing the route path (e.g. `settings`).
2. Add a `page.tsx` file in that folder exporting a default React component.
3. Access it at `http://localhost:3000/settings`.