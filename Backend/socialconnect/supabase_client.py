# supabase_client.py
import os
from supabase import create_client
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

# Get Supabase credentials from environment variables
SUPABASE_URL = os.getenv("https://wdcmkfhcnjqpyotjgzmk.supabase.co")
SUPABASE_KEY = os.getenv("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndkY21rZmhjbmpxcHlvdGpnem1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NjY2OTIsImV4cCI6MjA3MjI0MjY5Mn0.GEqQrpDS91dbKnyeEoBannYEs1dhsBkWd7Swgscp7ZY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase URL and Key must be set in the .env file")

# Create Supabase client
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)


#https://wdcmkfhcnjqpyotjgzmk.supabase.co
#eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndkY21rZmhjbmpxcHlvdGpnem1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2NjY2OTIsImV4cCI6MjA3MjI0MjY5Mn0.GEqQrpDS91dbKnyeEoBannYEs1dhsBkWd7Swgscp7ZY