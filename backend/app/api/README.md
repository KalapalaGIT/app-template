# API Routers Directory

This folder contains the FastAPI endpoints (routes) that handle incoming HTTP requests from the frontend.

## Pattern
Group your routes logically by resource (e.g., `users.py`, `posts.py`, `auth.py`).

Each file should instantiate an `APIRouter`:
```python
from fastapi import APIRouter
router = APIRouter()

@router.get("/")
def get_items():
    return []
```
Then, you must include that router in `app/main.py` so the app knows about it. Keep business logic out of here and push it to the `services` directory if it gets complex.
