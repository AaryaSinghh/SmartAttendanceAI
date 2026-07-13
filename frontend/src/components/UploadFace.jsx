import { useState } from "react";
import api from "../services/api";


function UploadFace(){

    const [studentId,setStudentId] = useState("");
    const [image,setImage] = useState(null);


    const uploadFace = async()=>{


        if(!studentId || !image){
            alert("Enter student ID and select image");
            return;
        }


        try{

            const formData = new FormData();

            formData.append(
                "file",
                image
            );


            const response = await api.post(
                `/students/${studentId}/face`,
                formData,
                {
                    headers:{
                        "Content-Type":"multipart/form-data"
                    }
                }
            );


            alert(
                response.data.message
            );


        }
        catch(error){

            console.log(
                error.response?.data
            );

            alert("Face upload failed");

        }

    };



    return(

        <div>

            <h2>
                Upload Face
            </h2>


            <input
                type="number"
                placeholder="Student ID"
                value={studentId}
                onChange={
                    (e)=>setStudentId(e.target.value)
                }
            />


            <br/><br/>


            <input
                type="file"
                accept="image/*"
                onChange={
                    (e)=>setImage(e.target.files[0])
                }
            />


            <br/><br/>


            <button onClick={uploadFace}>
                Upload Face
            </button>


        </div>

    );

}


export default UploadFace;