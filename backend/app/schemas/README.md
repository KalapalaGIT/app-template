# Schemas (Pydantic Models) Directory

This folder defines the data structures for incoming requests and outgoing responses using [Pydantic](https://docs.pydantic.dev/).

## Why use schemas?
1. **Validation:** FastAPI automatically validates that incoming JSON matches your schema (e.g., rejecting missing fields or bad email formats).
2. **Documentation:** FastAPI uses these models to auto-generate your Swagger documentation (available at `/docs`).
3. **Type Safety:** You get autocomplete and type checking in Python.

See `example.py` for standard patterns mapping database variables.
