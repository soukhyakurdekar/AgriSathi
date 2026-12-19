
from dotenv import load_dotenv

# Load environment variables before importing security.py
load_dotenv()

from fastapi import FastAPI, Depends, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import User
from schemas import RegisterRequest, LoginRequest, UserResponse

from security import (
    hash_password,
    verify_password,
    create_access_token,
    decode_access_token,
    TOKEN_EXPIRE_DAYS
)


# Create database tables
Base.metadata.create_all(bind=engine)


# Create FastAPI application
app = FastAPI(title="AgriSathi Authentication API")


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Get currently logged-in user
def get_current_user(
    request: Request,
    db: Session = Depends(get_db)
):
    token = request.cookies.get("access_token")

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Not authenticated"
        )

    payload = decode_access_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Session expired or invalid"
        )

    user_id = payload.get("sub")

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid session"
        )

    try:
        user_id = int(user_id)
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid user session"
        )

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


# Home route
@app.get("/")
def home():
    return {
        "message": "AgriSathi Authentication API is running"
    }


# REGISTER
@app.post("/auth/register")
def register(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):
    # Check duplicate email or mobile
    existing_user = db.query(User).filter(
        (User.email == data.email.lower()) |
        (User.mobile == data.mobile)
    ).first()

    if existing_user is not None:

        if existing_user.email == data.email.lower():
            raise HTTPException(
                status_code=409,
                detail="Email is already registered"
            )

        elif existing_user.mobile == data.mobile:
            raise HTTPException(
                status_code=409,
                detail="Mobile number is already registered"
            )

    # Create new user
    user = User(
        full_name=data.full_name.strip(),
        email=data.email.lower(),
        mobile=data.mobile,
        password_hash=hash_password(data.password)
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "message": "Account created successfully. Please log in."
    }


# LOGIN
@app.post("/auth/login")
def login(
    data: LoginRequest,
    response: Response,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == data.email.lower()
    ).first()

    if not user or not verify_password(
        data.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Incorrect email or password"
        )

    token = create_access_token(user.id)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,  # Local development only
        samesite="lax",
        max_age=TOKEN_EXPIRE_DAYS * 24 * 60 * 60,
        path="/"
    )

    return {
        "message": "Login successful",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
            "mobile": user.mobile
        }
    }


# GET SAVED PROFILE
@app.get("/auth/me", response_model=UserResponse)
def get_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user


# LOGOUT
@app.post("/auth/logout")
def logout(response: Response):

    response.delete_cookie(
        key="access_token",
        httponly=True,
        secure=False,  # Local development only
        samesite="lax",
        path="/"
    )

    return {
        "message": "Logged out successfully"
    }
