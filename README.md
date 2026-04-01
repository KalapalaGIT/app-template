# App Template

A full-stack, typed template for rapidly building modern web applications.

## Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: FastAPI, Python, Pydantic
- **Database / Auth**: Supabase

## Creating a New Project from this Template

If this repository is hosted on GitHub as a template, simply click the **Use this template** button. 

Otherwise, to create a new repository without carrying over the template's commit history:

1. Clone the template and enter the directory:
   ```bash
   git clone <template-repo-url> <your-new-project-name>
   cd <your-new-project-name>
   ```

2. Remove the existing Git history:
   ```bash
   # On Windows (Command Prompt)
   rmdir /S /Q .git
   
   # On Windows (PowerShell)
   Remove-Item -Recurse -Force .git
   
   # On MacOS/Linux
   rm -rf .git
   ```

3. Initialize a fresh Git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit from template"
   ```

4. Create and link to your new remote repository:
   - Go to [GitHub](https://github.com/new) and create a **New repository**.
   - Name your repository (do not initialize with a README, .gitignore, or license).
   - Once created, run these commands to link it to your local project:
   ```bash
   git remote add origin https://github.com/<Your-Username>/<Your-Project-Name>.git
   git branch -M main
   git push -u origin main
   ```

## Setup Instructions

### 1. Supabase Setup
1. Create a project at [Supabase](https://supabase.com/).
2. Get your **Project URL** and **API Key** (use `service_role` key if bypassing RLS on backend, or `anon` if implementing RLS).
3. Add these to your backend `.env` file.

### 2. Backend Setup
```bash
cd backend
python -m venv .venv
# On Windows
.venv\Scripts\activate
# On MacOS/Linux
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env # Or create a .env file and add SUPABASE_URL and SUPABASE_KEY
uvicorn app.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app should now be running at `http://localhost:3000` with the backend API at `http://localhost:8000`.
