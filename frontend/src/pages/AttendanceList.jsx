import { useEffect, useState } from "react";
import api from "../services/api";

function AttendanceList() {

    const [records, setRecords] = useState([]);

    useEffect(() => {
        loadAttendance();
    }, []);

    const loadAttendance = async () => {

        try {

            const response = await api.get("/attendance/");

            setRecords(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <h2>Attendance Records</h2>

            <table border="1" cellPadding="10">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        records.map((item) => (

                            <tr key={item.id}>

                                <td>{item.id}</td>

                                <td>{item.student_name}</td>

                                <td>{item.roll_number}</td>

                                <td>{item.date}</td>

                                <td>{item.time}</td>

                                <td>{item.status}</td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );

}

export default AttendanceList;