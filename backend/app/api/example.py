# =============================================================================
# Example Router
# =============================================================================
# Shows standard CRUD patterns with Supabase.
# =============================================================================

from fastapi import APIRouter, HTTPException
from typing import List
from uuid import UUID
from app.schemas.example import ExampleItemCreate, ExampleItemUpdate, ExampleItemResponse
from app.db.supabase import supabase_client

router = APIRouter()

@router.post("/", response_model=ExampleItemResponse)
def create_item(item: ExampleItemCreate, user_id: UUID):
    data = item.model_dump()
    data["user_id"] = str(user_id)
    # TODO: Create a table named 'examples' in Supabase to run this
    response = supabase_client.table("examples").insert(data).execute()
    if not response.data:
        raise HTTPException(status_code=400, detail="Could not create item")
    return response.data[0]

@router.get("/", response_model=List[ExampleItemResponse])
def get_items(user_id: UUID):
    response = supabase_client.table("examples").select("*").eq("user_id", str(user_id)).execute()
    return response.data

@router.put("/{item_id}", response_model=ExampleItemResponse)
def update_item(item_id: UUID, item: ExampleItemUpdate, user_id: UUID):
    data = item.model_dump(exclude_unset=True)
    response = supabase_client.table("examples").update(data).eq("id", str(item_id)).eq("user_id", str(user_id)).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Item not found or update failed")
    return response.data[0]

@router.delete("/{item_id}")
def delete_item(item_id: UUID, user_id: UUID):
    response = supabase_client.table("examples").delete().eq("id", str(item_id)).eq("user_id", str(user_id)).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Item not found or delete failed")
    return {"message": "Item deleted successfully"}
