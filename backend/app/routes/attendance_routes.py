from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime

from database import get_db
from app.models.attendance import Attendance
from app.models.student import Student


router = APIRouter(
    prefix="/attendance",
    tags=["Attendance"]
)


# MARK ATTENDANCE
@router.post("/mark")
def mark_attendance(
    student_id: int,
    db: Session = Depends(get_db)
):

    student = db.query(Student).filter(
        Student.id == student_id
    ).first()


    if not student:
        return {
            "message": "Student not found"
        }


    attendance = Attendance(

        student_id=student_id,

        date=datetime.now().strftime("%Y-%m-%d"),

        time=datetime.now().strftime("%H:%M:%S"),

        status="Present"

    )


    db.add(attendance)

    db.commit()

    db.refresh(attendance)


    return {

        "message": "Attendance marked successfully",

        "student": student.name,

        "roll_number": student.roll_number,

        "date": attendance.date,

        "time": attendance.time

    }



# GET ALL ATTENDANCE RECORDS
@router.get("/")
def get_attendance(
    db: Session = Depends(get_db)
):

    records = (

        db.query(
            Attendance,
            Student.name,
            Student.roll_number
        )

        .join(
            Student,
            Attendance.student_id == Student.id
        )

        .all()

    )


    result = []


    for attendance, name, roll_number in records:


        result.append({

            "id": attendance.id,

            "student_name": name,

            "roll_number": roll_number,

            "date": attendance.date,

            "time": attendance.time,

            "status": attendance.status

        })


    return result




# ATTENDANCE ANALYTICS
@router.get("/stats")
def attendance_stats(
    db: Session = Depends(get_db)
):

    total_students = db.query(Student).count()


    total_attendance = db.query(Attendance).count()


    today = datetime.now().strftime("%Y-%m-%d")


    today_present = db.query(Attendance).filter(

        Attendance.date == today

    ).count()



    return {

        "total_students": total_students,

        "total_attendance": total_attendance,

        "today_present": today_present

    }