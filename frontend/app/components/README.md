# Components Directory

This folder is for all your reusable React UI components.

## Subdirectories (Suggested)
- `/layout`: Components that define the app's structure (e.g., Header, Sidebar, Footer, Navigation).
- `/shared`: Generic, reusable UI elements (e.g., Buttons, Modals, Inputs, Cards).
- `/auth`: Components related to login, signup, and password recovery.
- `/icons`: SVG icons wrapped in React components.

**Best Practice:** Keep your components pure and focused on presentation. Fetch data in the pages (`page.tsx`) and pass it down as props, or use the global AppContext for shared state.
