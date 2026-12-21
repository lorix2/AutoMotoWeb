from sqlalchemy.orm import Session
from ..models.user import User
from ..auth import hash_password, verify_password

def get_all_users(db: Session):
    return db.query(User).all()

def get_user(db: Session, id:int):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        return None
    return user

def create_user(db: Session, name: str, email: str, password: str, role: str = "user"):
    hashed_password = hash_password(password)
    user = User(name=name, email=email, password=hashed_password, role=role)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.password):
        return None
    return user

def promote_user_to_admin(db: Session, user_id: int):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    user.role = "admin"
    db.commit()
    db.refresh(user)
    return user

def delete_user_by_id(db: Session, user_id: int):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    db.delete(user)
    db.commit()
    return user
