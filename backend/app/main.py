from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, example

app = FastAPI(title="App Template API", version="1.0.0")

# CORS middleware for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# TODO: Add your custom routers here
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(example.router, prefix="/api/example", tags=["Example"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the App Template API"}
