import { useState } from "react";
import api from "../services/api";

function RegisterStudent() {

    const [name, setName] = useState("");
    const [rollNo, setRollNo] = useState("");

    const createStudent = async () => {

        if (!name || !rollNo) {
            alert("Please enter name and roll number");
            return;
        }

        try {

            const response = await api.post(
                `/students/?name=${name}&roll_number=${rollNo}`
            );


            alert(
                "Student Created Successfully. ID: "
                + response.data.student_id
            );


            setName("");
            setRollNo("");


        } catch (error) {

            console.log(
                "Error:",
                error.response?.data
            );

            alert("Student creation failed");

        }

    };


    return (

        <div>

            <h2>Register Student</h2>


            <input
                type="text"
                placeholder="Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />


            <br />
            <br />


            <input
                type="text"
                placeholder="Roll Number"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
            />


            <br />
            <br />


            <button onClick={createStudent}>
                Create
            </button>


        </div>

    );

}

export default RegisterStudent;