import { useEffect, useState } from "react";
import api from "../services/api";


function Analytics() {

    const [stats, setStats] = useState({
        total_students: 0,
        total_attendance: 0,
        today_present: 0
    });


    useEffect(() => {

        loadStats();

    }, []);



    const loadStats = async () => {

        try {

            const response = await api.get("/attendance/stats");

            setStats(response.data);

        }
        catch(error) {

            console.log(error);

        }

    };



    return (

        <div>

            <h2>Attendance Analytics</h2>


            <div style={{
                display:"flex",
                gap:"20px"
            }}>


                <div style={{
                    border:"1px solid black",
                    padding:"20px"
                }}>

                    <h3>Total Students</h3>

                    <h1>{stats.total_students}</h1>

                </div>



                <div style={{
                    border:"1px solid black",
                    padding:"20px"
                }}>

                    <h3>Total Attendance</h3>

                    <h1>{stats.total_attendance}</h1>

                </div>



                <div style={{
                    border:"1px solid black",
                    padding:"20px"
                }}>

                    <h3>Today's Present</h3>

                    <h1>{stats.today_present}</h1>

                </div>


            </div>


        </div>

    );

}


export default Analytics;