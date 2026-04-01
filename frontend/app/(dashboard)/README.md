# Dashboard Route Group

This directory uses Next.js Route Groups (indicated by the parentheses `(...)`). It allows you to wrap multiple pages in the same layout without adding `dashboard` to the URL path.

- `layout.tsx`: The main application shell (sidebar, header, content area) that wraps all pages inside this folder.
- `page.tsx`: The home/entry page (renders at `/`).

## Adding New Pages
To create a new route (e.g., `/settings`):
1. Create a folder here: `app/(dashboard)/settings/`
2. Create a file inside it: `page.tsx`.
3. Export a default React component from that file. It will automatically be wrapped by the dashboard layout!
