from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from datetime import datetime, timedelta
from jose import jwt, JWTError
import hashlib
import json
from pathlib import Path

app = FastAPI()

# ---------------------- CORS ----------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------- JWT ----------------------
SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# ---------------------- File Paths ----------------------
users_file = Path("users.json")
history_file = Path("history.json")

# ---------------------- Load Users ----------------------
if users_file.exists():
    users_db = json.loads(users_file.read_text())
else:
    users_db = {}

def save_users():
    users_file.write_text(json.dumps(users_db, indent=4))

# ---------------------- Load History ----------------------
if history_file.exists():
    history_db = json.loads(history_file.read_text())
else:
    history_db = {}

def save_history():
    history_file.write_text(json.dumps(history_db, indent=4))


# ---------------------- Password Hashing ----------------------
def hash_password(password: str):
    return hashlib.sha256(password.encode()).hexdigest()


# ---------------------- Create JWT Token ----------------------
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# ---------------------- Get Current User from Token ----------------------
def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        if username is None or username not in users_db:
            raise HTTPException(status_code=401, detail="Invalid user")
        return username
    except JWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")


# ---------------------- REGISTER ----------------------
@app.post("/register")
def register_user(data: dict):
    email = data.get("email")
    phone = data.get("phone")
    password = data.get("password")

    if email in users_db:
        raise HTTPException(status_code=400, detail="User already exists")

    users_db[email] = {
        "email": email,
        "phone": phone,
        "password": hash_password(password),
    }

    save_users()
    return {"message": "User registered successfully"}


# ---------------------- LOGIN (TOKEN) ----------------------
@app.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    username = form_data.username
    password = form_data.password

    if username not in users_db:
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    hashed = hash_password(password)
    if hashed != users_db[username]["password"]:
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    access_token = create_access_token({"sub": username})
    return {"access_token": access_token, "token_type": "bearer"}


# ---------------------- SAVE HISTORY ----------------------
@app.post("/history")
def save_history_item(category: str, prediction: str, current_user: str = Depends(get_current_user)):
    dt_string = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    if current_user not in history_db:
        history_db[current_user] = []

    history_db[current_user].append({
        "category": category,
        "prediction": prediction,
        "timestamp": dt_string
    })

    save_history()  # save persistent file

    return {"message": "History saved"}


# ---------------------- GET HISTORY ----------------------
@app.get("/history")
def get_history(current_user: str = Depends(get_current_user)):
    return history_db.get(current_user, [])
