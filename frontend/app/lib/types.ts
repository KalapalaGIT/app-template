// =============================================================================
// Type Definitions
// =============================================================================
// Define your TypeScript interfaces and types here.
// This file is imported across components and services to keep types consistent.
//
// Example pattern:
//
//   export interface User {
//     id: string;
//     email: string;
//     full_name?: string;
//   }
//
//   export interface ChatMessage {
//     id: string;
//     role: 'user' | 'assistant';
//     content: string;
//     timestamp: Date;
//   }
//
// Enums are useful for fixed sets of values:
//
//   export enum Status {
//     ACTIVE = 'active',
//     ARCHIVED = 'archived',
//   }
// =============================================================================

// TODO: Add your type definitions below

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}
