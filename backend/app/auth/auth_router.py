from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from fastapi.security import OAuth2PasswordRequestForm
from app.database import get_db

from app.models.admin import Admin

from app.schemas.admin_schema import (
    AdminCreate,
    AdminLogin
)

from app.auth.password_handler import (
    hash_password,
    verify_password
)

from app.auth.jwt_handler import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

    
@router.post("/create-admin")
def create_admin(
    admin: AdminCreate,
    db: Session = Depends(get_db)
):

    new_admin = Admin(
        username=admin.username,
        password=hash_password(admin.password)
    )

    db.add(new_admin)
    db.commit()

    return {
        "message": "Admin Created"
    }
    
    
@router.post("/login")                          #admin login with OAuth2PasswordRequestForm and response login with auth button
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    db_admin = db.query(Admin).filter(
        Admin.username == form_data.username
    ).first()

    if not db_admin:
        return {"message": "Invalid Credentials"}

    if not verify_password(
        form_data.password,
        db_admin.password
    ):
        return {"message": "Invalid Credentials"}

    token = create_access_token(
        {"sub": db_admin.username}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }    
    
    
# @router.post("/login")                 #admin login with custom request schema and response normal login
# def login(
#     admin: AdminLogin,
#     db: Session = Depends(get_db)
# ):

#     db_admin = db.query(Admin).filter(
#         Admin.username == admin.username
#     ).first()

#     if not db_admin:
#         return {"message": "Invalid Credentials"}

#     if not verify_password(
#         admin.password,
#         db_admin.password
#     ):
#         return {"message": "Invalid Credentials"}

#     token = create_access_token(
#         {"sub": db_admin.username}
#     )

#     return {
#         "access_token": token,
#         "token_type": "bearer"
#     }