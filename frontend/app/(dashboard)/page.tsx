'use client';

// =============================================================================
// Getting Started
// =============================================================================
// This is the home page of your app, rendered at the root URL (/).
// Replace this with your own content once you're ready.
// =============================================================================

import React from 'react';

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          🚀 Welcome to Your App
        </h1>
        <p className="text-muted-foreground">
          This is a full-stack template with <strong>Next.js</strong> (frontend), <strong>FastAPI</strong> (backend), and <strong>Supabase</strong> (database + auth). 
          Follow the steps below to get everything connected.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        <StepCard
          number={1}
          title="Set up Supabase"
          description="Create a project at supabase.com. Copy your project URL and anon/service_role key."
          details={[
            "Go to supabase.com → New Project",
            "Copy the URL and API keys from Settings → API",
            "Create a .env file in /backend/ with SUPABASE_URL and SUPABASE_KEY",
          ]}
        />

        <StepCard
          number={2}
          title="Start the backend"
          description="Install Python dependencies and run the FastAPI server."
          code={`cd backend\npip install -r requirements.txt\nuvicorn app.main:app --reload`}
        />

        <StepCard
          number={3}
          title="Start the frontend"
          description="Install Node dependencies and run the Next.js dev server."
          code={`cd frontend\nnpm install\nnpm run dev`}
        />

        <StepCard
          number={4}
          title="Build your features"
          description="Start adding your own pages, components, and API routes."
          details={[
            "Add pages in frontend/app/(dashboard)/",
            "Add components in frontend/app/components/",
            "Add API routes in backend/app/api/",
            "Add Pydantic schemas in backend/app/schemas/",
            "Add global state to frontend/app/appContext.tsx",
          ]}
        />
      </div>

      {/* Architecture Overview */}
      <div className="mt-10 p-6 rounded-xl bg-card border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">📁 Project Structure</h2>
        <pre className="text-sm text-muted-foreground overflow-x-auto whitespace-pre font-mono leading-relaxed">
{`frontend/
├── app/
│   ├── (dashboard)/        ← Your pages go here
│   │   ├── layout.tsx      ← Main app shell (sidebar + header)
│   │   └── page.tsx        ← This page (replace me!)
│   ├── components/         ← UI components
│   │   ├── layout/         ← Header, Sidebar (build your own)
│   │   ├── shared/         ← Reusable components
│   │   └── auth/           ← Login/Signup components
│   ├── services/           ← API call functions
│   ├── lib/                ← Types and utilities
│   ├── appContext.tsx       ← Global state (React Context)
│   └── globals.css          ← Design system (CSS variables)
└── public/                  ← Static assets

backend/
├── app/
│   ├── api/                ← FastAPI route handlers
│   ├── schemas/            ← Pydantic request/response models
│   ├── services/           ← Business logic
│   ├── core/config.py      ← Environment variables
│   ├── db/supabase.py      ← Supabase client
│   └── main.py             ← FastAPI app entry point
└── requirements.txt`}
        </pre>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// StepCard component (local to this page)
// ---------------------------------------------------------------------------
function StepCard({ 
  number, title, description, code, details 
}: { 
  number: number; 
  title: string; 
  description: string; 
  code?: string;
  details?: string[];
}) {
  return (
    <div className="p-5 rounded-xl bg-card border border-border hover:border-accent/30 transition-all duration-300">
      <div className="flex items-start gap-4">
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
          {number}
        </span>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
          
          {details && (
            <ul className="mt-3 space-y-1">
              {details.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {code && (
            <pre className="mt-3 p-3 rounded-lg bg-soft-background border border-border text-sm font-mono text-foreground overflow-x-auto">
              {code}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
