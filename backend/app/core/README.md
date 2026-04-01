# Core Application Configuration

This folder handles the foundational settings for your backend.

## `config.py`
This file parses your environment variables (from `.env` or system variables) into a strongly-typed Pydantic model. 

If you add a new API key or configuration value to your `.env`, define it here. This ensures your app crashes immediately on startup if a required variable is missing, saving you from confusing bugs later on.
