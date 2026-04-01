'use client';

// =============================================================================
// Dashboard Layout
// =============================================================================
// This is the main authenticated layout. It wraps all pages under (dashboard)/.
//
// TYPICAL STRUCTURE:
// ┌─────────────────────────────────────────┐
// │  Header                                 │
// ├──────────┬──────────────────────────────┤
// │ Sidebar  │  Main Content (children)     │
// │          │                              │
// │          │                              │
// └──────────┴──────────────────────────────┘
//
// TODO:
// 1. Add your Sidebar component
// 2. Add your Header component
// 3. Add auth gating (redirect to login if no user)
// =============================================================================

import React from 'react';
import { useAppContext } from '../appContext';
import { ThemeToggle } from '../components/theme-toggle';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isSidebarOpen, setIsSidebarOpen } = useAppContext();

  return (
    <div className="flex h-[100dvh] text-foreground overflow-hidden bg-background">

      {/* ------------------------------------------------------------------ */}
      {/* SIDEBAR — Replace this placeholder with your own Sidebar component */}
      {/* ------------------------------------------------------------------ */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out
        md:relative flex-shrink-0 overflow-hidden
        ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-0'}
      `}>
        <div className="w-64 h-full bg-card border-r border-border flex flex-col">
          {/* Sidebar header */}
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Your App</h2>
            <p className="text-xs text-muted-foreground mt-1">
              {user?.email ?? 'Not logged in'}
            </p>
          </div>

          {/* Sidebar content — TODO: Add navigation, lists, etc. */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <p className="text-sm text-muted-foreground italic">
              Add your sidebar navigation here
            </p>
          </nav>

          {/* Sidebar footer */}
          <div className="p-4 border-t border-border flex items-center justify-between">
            <ThemeToggle />
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-xs text-muted-foreground hover:text-foreground md:hidden"
            >
              Close
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden backdrop-blur-sm bg-black/20"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MAIN CONTENT AREA                                                  */}
      {/* ------------------------------------------------------------------ */}
      <main className="flex-1 flex flex-col relative overflow-hidden w-full">
        {/* Header — TODO: Replace with your own Header component */}
        <header className="h-14 border-b border-border flex items-center px-4 gap-3 bg-card/80 backdrop-blur-sm flex-shrink-0">
          {!isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-secondary text-foreground"
              aria-label="Open sidebar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          )}
          <h1 className="text-sm font-medium text-foreground">Dashboard</h1>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
