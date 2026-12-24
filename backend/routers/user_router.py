from fastapi import APIRouter, Depends, Response, HTTPException, status
from sqlalchemy.orm import Session
from ..config import SessionLocal
from ..schemas.user import UserRead, UserCreate, UserLogin, UserUpdate
from ..services.user_services import (get_all_users, 
                                    create_user, 
                                    authenticate_user, 
                                    promote_user_to_admin, 
                                    delete_user_by_id,
                                    modify_user,
                                    get_user,
                                    demote_user_to_user,
                                    

                                    )
from ..auth import create_access_token, verify_current_user, is_admin, get_db




router = APIRouter(prefix="/users", tags=["users"])

#Le renvoi des exceptions HTTP ne sont pas intégrées, si vous testez votre app pour une ressource qui n'existe pas, vous aurez une erreur puisque le None renvoyé par votre service ne correspond pas au schéma UserRead.

@router.get("/", response_model=list[UserRead])
def read_users(db: Session = Depends(get_db), admin_user = Depends(is_admin)):
    return get_all_users(db)

@router.post("/", response_model=UserRead)
def add_user(user: UserCreate, db: Session = Depends(get_db)):
    return create_user(db, name=user.name, email=user.email, password=user.password)


@router.post("/login")
def login(response: Response, user: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, user.email, user.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Identifiants non valides"
        )

    token = create_access_token({"sub": str(user.id)})
    response.set_cookie(key="access_token", value=f"Bearer {token}", httponly=True)
    return {
        "message": "Logged in",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role" : user.role
        }
    }

@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("access_token")
    return {"message": "Déconnecté avec succès"}

@router.patch("/{user_id}/promote")
def promote_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user = Depends(is_admin),
):
    updated_user = promote_user_to_admin(db, user_id)
    if not updated_user:
        raise HTTPException(status_code=404, detail="Utilisateur introuvable")
    return updated_user

@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user = Depends(is_admin),
):
    # Protection de l'admin principal (id 1 ou email admin@automoto.be)
    if user_id == 1:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Impossible de supprimer l'administrateur principal."
        )

    deleted = delete_user_by_id(db, user_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur introuvable."
        )

    return {"message": f"Utilisateur {deleted.name} supprimé."}

@router.put("/{user_id}", response_model=UserRead)
def modify_users(
    user_id: int,
    user: UserUpdate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(verify_current_user)
):
    current_user = get_user(db, id=current_user_id)
    target_user = get_user(db, id=user_id)

    if not target_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    if current_user.role != "admin" and current_user_id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")

    new_role = user.role if (current_user.role == "admin" and user.role) else target_user.role

    return modify_user(
        db,
        id=user_id,
        name=user.name,
        email=user.email,
        password=user.password,
        role=new_role
    )

@router.patch("/{user_id}/demote", response_model=UserRead)
def demote_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user = Depends(is_admin),
):
    if user_id == 1:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Impossible de rétrograder l'administrateur principal."
        )
    user = demote_user_to_user(db, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur introuvable."
        )
    return user

