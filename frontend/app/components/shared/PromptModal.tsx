'use client';

// =============================================================================
// Prompt Modal — Reusable confirm/prompt dialog
// =============================================================================
// Usage (via AppContext or standalone):
//   const name = await promptUser('Enter a name:', 'Default');
//   const confirmed = await confirmUser('Are you sure?');
// =============================================================================

import React, { useState, useEffect, useRef } from 'react';

interface PromptModalProps {
  isOpen: boolean;
  message: string;
  defaultValue?: string;
  isConfirm?: boolean;
  onClose: (value: string | null) => void;
}

export const PromptModal: React.FC<PromptModalProps> = ({
  isOpen, message, defaultValue = '', isConfirm = false, onClose,
}) => {
  const [value, setValue] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValue(defaultValue);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen, defaultValue]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose(isConfirm ? '' : value);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="bg-card border border-border rounded-xl p-6 w-full max-w-sm shadow-lg"
      >
        <p className="text-sm text-foreground mb-4">{message}</p>

        {!isConfirm && (
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-soft-background border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring mb-4"
          />
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => onClose(null)}
            className="px-4 py-2 text-sm rounded-lg hover:bg-secondary text-muted-foreground"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:opacity-90"
          >
            {isConfirm ? 'Confirm' : 'OK'}
          </button>
        </div>
      </form>
    </div>
  );
};
