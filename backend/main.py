import jwt

from fastapi import Cookie, Depends, FastAPI, Form, HTTPException, Response, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field

from datetime import datetime, timedelta, timezone
from typing import Annotated

SECRET_KEY = "abcdefghijk123456789"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class User(BaseModel):
    username: str
    role: str

class FilmCreate(BaseModel):
    title: str = Field(max_length=100)
    year: int = Field(ge=2000, le=2035)
    description: str
    is_planned: bool = False

class Film(FilmCreate):
    id: int

uzytkownicy = {
    "james": {"password": "james1234", "role": "admin"},
    "pierre": {"password": "pierre1234", "role": "director"},
    "ed": {"password": "ed1234", "role": "producer"},
    "henry": {"password": "henry1234", "role": "producer"},
    "kevin": {"password": "kevin1234", "role": "actor"},
    "bob": {"password": "bob1234", "role": "actor"},
    "stuart": {"password": "stuart1234", "role": "actor"}
}

def create_access_token(username: str, role: str, expires_delta: timedelta | None = None):
    to_encode = {"sub": username, "role": role}
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=30))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_access_token(token: str) -> str:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str | None = payload.get("sub")
        if username is None:
            raise ValueError("Invalid token")
        return username
    except jwt.PyJWTError:
        raise ValueError("Invalid token")

def set_cookie(response: Response, token: str):
    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        secure=True,
        samesite="lax",
    )

def get_user(response: Response, token: Annotated[str | None, Cookie()] = None) -> User | None:
    if token is None:
        return None

    try:
        username = decode_access_token(token)
        if username in uzytkownicy:
            role = uzytkownicy[username]["role"]
            # Odświeżenie ciasteczka przy każdym ruchu (tak jak miałaś wcześniej)
            nowy_token = create_access_token(
                username,
                role,
                expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
            )
            set_cookie(response, nowy_token)
            return User(username=username, role=role)
    except ValueError:
        return None

    return None

def require_login(user: User | None = Depends(get_user)) -> User:
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Brak autoryzacji",
        )
    return user

def require_role(*allowed_roles: str):
    def checker(user: User = Depends(require_login)) -> User:
        if user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Brak uprawnień do wykonania tej akcji",
            )
        return user

    return checker


@app.post("/login")
def login(
    response: Response,
    username: Annotated[str, Form()],
    password: Annotated[str, Form()],
):
    user_data = uzytkownicy.get(username)
    if not user_data or user_data["password"] != password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Nieprawidłowy login lub hasło.",
        )

    token = create_access_token(
        username,
        user_data["role"],
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    set_cookie(response, token)
    return {"detail": "Zalogowano", "username": username, "role": user_data["role"]}

@app.post("/logout")
def logout(response: Response):
    response.delete_cookie(
        key="token",
        httponly=True,
        secure=True,
        samesite="lax",
    )
    return {"detail": "Wylogowano"}

@app.get("/me", response_model=User)
def get_me(user: User = Depends(require_login)):
    return user

@app.get("/filmy", response_model=list[Film])
def get_filmy():
    return [f for f in filmy_db.values() if not f.is_planned]

@app.get("/planowane-filmy/dostep", response_model=User)
def check_planowane_filmy_access(
    user: User = Depends(require_role("admin", "director")),
):
    return user

@app.get("/planowane-filmy", response_model=list[Film])
def get_planowane_filmy(_: User = Depends(require_login)):
    return [f for f in filmy_db.values() if f.is_planned]

@app.post("/filmy", response_model=Film, status_code=status.HTTP_201_CREATED)
def add_film(
    film: FilmCreate,
    _: User = Depends(require_role("admin", "director", "producer")),
):
    global nastepne_id
    nowy = Film(id=nastepne_id, **film.model_dump())
    filmy_db[nastepne_id] = nowy
    nastepne_id += 1
    return nowy

@app.delete("/filmy/{film_id}")
def delete_film(film_id: int, _: User = Depends(require_role("admin"))):
    if film_id not in filmy_db:
        raise HTTPException(status_code=404, detail="Nie znaleziono filmu")
    del filmy_db[film_id]
    return {"detail": "Usunięto film"}

@app.get("/zgloszenia/dostep", response_model=User)
def check_zgloszenia_access(
    user: User = Depends(require_role("admin")),
):
    return user
