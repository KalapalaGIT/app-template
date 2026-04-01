// =============================================================================
// Example Service — CRUD Pattern
// =============================================================================
// This file shows the standard pattern for calling your backend API.
// Copy this file and modify it for each resource in your app.
//
// PATTERN:
//   1. Define the API base URL
//   2. Create an object with async methods for each operation
//   3. Each method: fetch() → check response → return typed data
//
// USAGE:
//   import { exampleService } from './exampleService';
//   const items = await exampleService.getAll(userId);
//   const newItem = await exampleService.create({ title: 'Hello' }, userId);
// =============================================================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
const BASE_URL = `${API_URL.replace(/\/$/, '')}/api/example`;

// ---------------------------------------------------------------------------
// Types — match these to your backend Pydantic schemas
// ---------------------------------------------------------------------------
interface ExampleItem {
  id: string;
  title: string;
  created_at: string;
}

interface CreateExampleItem {
  title: string;
}

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------
export const exampleService = {
  /** Fetch all items for a user */
  async getAll(userId: string): Promise<ExampleItem[]> {
    const res = await fetch(`${BASE_URL}?user_id=${userId}`);
    if (!res.ok) throw new Error('Failed to fetch items');
    return res.json();
  },

  /** Create a new item */
  async create(data: CreateExampleItem, userId: string): Promise<ExampleItem> {
    const res = await fetch(`${BASE_URL}?user_id=${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create item');
    return res.json();
  },

  /** Update an existing item */
  async update(id: string, data: Partial<CreateExampleItem>, userId: string): Promise<ExampleItem> {
    const res = await fetch(`${BASE_URL}/${id}?user_id=${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update item');
    return res.json();
  },

  /** Delete an item */
  async delete(id: string, userId: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/${id}?user_id=${userId}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete item');
  },
};
