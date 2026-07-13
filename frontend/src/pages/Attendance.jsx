import { useState } from "react";
import api from "../services/api";

function Attendance() {

    const [file, setFile] = useState(null);

    const markAttendance = async () => {

        if (!file) {
            alert("Please select an image.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await api.post(
                "/recognition/mark",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            alert(response.data.message);

        } catch (error) {

            console.log(error.response?.data);

            alert(
                error.response?.data?.detail ||
                "Attendance marking failed"
            );

        }

    };

    return (

        <div>

            <h2>Mark Attendance</h2>

            <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <br />
            <br />

            <button onClick={markAttendance}>
                Mark Attendance
            </button>

        </div>

    );

}

export default Attendance;