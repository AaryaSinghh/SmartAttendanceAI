import os
import cv2
import face_recognition
import numpy as np

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from app.models.student import Student


router = APIRouter(
    prefix="/students",
    tags=["Students"]
)


# CREATE STUDENT
@router.post("/")
def create_student(
    name: str,
    roll_number: str,
    db: Session = Depends(get_db)
):

    existing = db.query(Student).filter(
        Student.roll_number == roll_number
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Roll number already exists"
        )


    student = Student(
        name=name,
        roll_number=roll_number
    )

    db.add(student)
    db.commit()
    db.refresh(student)

    return {
        "message": "Student created successfully",
        "student_id": student.id
    }



# GET ALL STUDENTS
@router.get("/")
def get_students(
    db: Session = Depends(get_db)
):

    students = db.query(Student).all()

    return students



# UPLOAD FACE
@router.post("/{student_id}/face")
async def upload_face(
    student_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()


    if not student:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )


    os.makedirs(
        "face_data",
        exist_ok=True
    )


    image_path = f"face_data/{student_id}.jpg"


    # Save uploaded image

    contents = await file.read()

    with open(image_path, "wb") as f:
        f.write(contents)



    # Read image using OpenCV

    img = cv2.imread(image_path)


    if img is None:
        raise HTTPException(
            status_code=400,
            detail="Invalid image file"
        )


    print("IMAGE SHAPE:", img.shape)
    print("IMAGE TYPE:", img.dtype)



    # Convert BGR -> RGB

    rgb = cv2.cvtColor(
        img,
        cv2.COLOR_BGR2RGB
    )


    print("RGB SHAPE:", rgb.shape)
    print("RGB TYPE:", rgb.dtype)



    # Detect faces first

    face_locations = face_recognition.face_locations(
        rgb
    )


    print(
        "FACE LOCATIONS:",
        face_locations
    )



    if len(face_locations) == 0:

        raise HTTPException(
            status_code=400,
            detail="No face detected. Try another clear face image."
        )



    # Generate encoding

    encodings = face_recognition.face_encodings(
        rgb,
        face_locations
    )


    if len(encodings) == 0:

        raise HTTPException(
            status_code=400,
            detail="Face encoding failed"
        )


    encoding = encodings[0]


    student.face_encoding = str(
        encoding.tolist()
    )


    db.commit()
    db.refresh(student)



    return {

        "message": "Face registered successfully",

        "student_id": student.id

    }