import Webcam from "react-webcam";
import { useRef } from "react";
import api from "../services/api";


function WebcamAttendance(){

    const webcamRef = useRef(null);


    const capture = async()=>{

        const imageSrc =
        webcamRef.current.getScreenshot();


        const blob = await fetch(imageSrc)
        .then(res=>res.blob());


        const formData = new FormData();

        formData.append(
            "file",
            blob,
            "face.jpg"
        );


        try{

            const response =
            await api.post(
                "/recognition/mark",
                formData
            );


            alert(
                response.data.message
            );


        }
        catch(error){

            console.log(
                error.response?.data
            );

            alert("Recognition failed");

        }

    };



    return(

        <div>

            <h2>
                Live Face Attendance
            </h2>


            <Webcam

                ref={webcamRef}

                screenshotFormat="image/jpeg"

                width={400}

            />


            <br/>


            <button onClick={capture}>

                Mark Attendance

            </button>


        </div>

    );

}


export default WebcamAttendance;