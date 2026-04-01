# Database Connection Directory

This folder manages the connection to your databases (like Supabase).

## `supabase.py`
This file initializes the Supabase client using the URL and API key loaded from `core/config.py`. 

Import `supabase_client` from this file anywhere in your route handlers or services when you need to run queries against your database.
