from sqlalchemy import Column, Integer, String, ForeignKey
from datetime import datetime
from database import Base


class Attendance(Base):

    __tablename__ = "attendance"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    student_id = Column(
        Integer,
        ForeignKey("students.id"),
        nullable=False
    )


    date = Column(
        String,
        default=datetime.now().strftime("%Y-%m-%d")
    )


    time = Column(
        String,
        default=datetime.now().strftime("%H:%M:%S")
    )


    status = Column(
        String,
        default="Present"
    )