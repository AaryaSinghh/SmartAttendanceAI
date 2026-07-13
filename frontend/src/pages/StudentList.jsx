import { useEffect, useState } from "react";
import api from "../services/api";

function StudentList(){

    const [students,setStudents] = useState([]);
    const [files,setFiles] = useState({});


    const loadStudents = async()=>{

        const response = await api.get("/students/");
        setStudents(response.data);

    };


    useEffect(()=>{

        loadStudents();

    },[]);



    const uploadFace = async(studentId)=>{


        const file = files[studentId];


        if(!file){

            alert("Select image first");
            return;

        }


        const formData = new FormData();

        formData.append("file",file);


        try{


            await api.post(
                `/students/${studentId}/face`,
                formData
            );


            alert("Face registered");


            loadStudents();


        }
        catch(error){

            console.log(error.response?.data);
            alert("Upload failed");

        }


    };



return (

<div>


<h2>Student Dashboard</h2>


<table border="1">

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Roll No</th>
<th>Face</th>
</tr>

</thead>


<tbody>


{
students.map(student=>(


<tr key={student.id}>


<td>{student.id}</td>

<td>{student.name}</td>

<td>{student.roll_number}</td>


<td>


{
student.face_encoding ?

"Registered"

:

<>

<input

type="file"

accept="image/*"

onChange={(e)=>

setFiles({

...files,

[student.id]:e.target.files[0]

})

}

/>


<button

onClick={()=>uploadFace(student.id)}

>

Upload Face

</button>

</>

}


</td>


</tr>


))

}


</tbody>


</table>


</div>

);


}


export default StudentList;