import cv2
import face_recognition
import numpy as np

from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from app.models.student import Student
from app.models.attendance import Attendance

from datetime import datetime


router = APIRouter(
    prefix="/recognition",
    tags=["Face Recognition"]
)



@router.post("/mark")
async def recognize_face(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    contents = await file.read()


    with open("temp.jpg","wb") as f:
        f.write(contents)


    img = cv2.imread("temp.jpg")


    rgb = cv2.cvtColor(
        img,
        cv2.COLOR_BGR2RGB
    )


    faces = face_recognition.face_locations(rgb)


    if len(faces)==0:

        raise HTTPException(
            status_code=400,
            detail="No face detected"
        )


    encoding = face_recognition.face_encodings(
        rgb,
        faces
    )[0]



    students = db.query(Student).all()



    for student in students:


        if student.face_encoding:


            known_encoding = np.array(
                eval(student.face_encoding)
            )


            match = face_recognition.compare_faces(
                [known_encoding],
                encoding
            )



            if match[0]:


                attendance = Attendance(

                    student_id=student.id,

                    date=str(datetime.now().date()),

                    time=str(datetime.now().strftime("%H:%M:%S")),

                    status="Present"

                )

                db.add(attendance)

                db.commit()



                return {

                    "message":"Attendance marked",

                    "student":student.name

                }



    return {

        "message":"Unknown person"

    }