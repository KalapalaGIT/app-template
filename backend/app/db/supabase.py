# =============================================================================
# Supabase Client setup
# =============================================================================
# Guide to link supabase to this file:
# 1. Create a project at https://supabase.com
# 2. Go to Settings -> API
# 3. Copy the Project URL and paste it as SUPABASE_URL in backend/.env
# 4. Copy the service_role key (for backend bypassing row-level-security) OR 
#    the anon key (if implementing custom row-level-security logic) and 
#    paste it as SUPABASE_KEY in backend/.env
# =============================================================================

from supabase import create_client, Client
from app.core.config import settings

def get_supabase_client() -> Client:
    return create_client(settings.supabase_url, settings.supabase_key)

supabase_client = get_supabase_client()
