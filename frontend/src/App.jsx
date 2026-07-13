import RegisterStudent from "./components/RegisterStudent";
import StudentList from "./pages/StudentList";
import Attendance from "./pages/Attendance";
import AttendanceList from "./pages/AttendanceList";
import Analytics from "./pages/Analytics";
import WebcamAttendance from "./pages/WebcamAttendance";

function App() {

  return (

    <div>

      <h1>Smart Attendance AI</h1>

      <hr />

      <RegisterStudent />

      <hr />

      <StudentList />

      <hr />

      <Attendance />

      <hr />

      <AttendanceList />

      <hr />

      <Analytics />
      <hr />

      <WebcamAttendance />

    </div>

  );

}


export default App;