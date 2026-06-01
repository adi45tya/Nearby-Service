import os
from dotenv import load_dotenv

load_dotenv()

# Database Connection URL (password root aahe to barobar set aahe!)
DATABASE_URL = "postgresql://postgres:root@localhost:5432/nearby_services"

# Hya variables chi naava EXACT ashi theva mhanje jwt_handler perfectly import karel
JWT_SECRET_KEY = "SUPER_SECRET_KEY_FOR_ROTTEN_GRAPES_ASSIGNMENT_2026"
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60