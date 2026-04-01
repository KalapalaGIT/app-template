# Services Directory

This folder contains all the functions that interact with external APIs (like your Python backend).

## The Pattern
Instead of writing `fetch(...)` directly inside your React components, you should abstract API calls into service objects here.

See `exampleService.ts` for the standard CRUD (Create, Read, Update, Delete) pattern.

**Benefits:**
- **Reusability:** Call the same API endpoint from multiple components without copying code.
- **Maintainability:** If the API URL or payload structure changes, you only update it in one place.
- **Clean Components:** Your React components stay focused on UI logic, not networking issues.
