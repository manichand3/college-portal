import NavBar from "./Componets/navbar/Navbar";
import Dashboard from "./Componets/pages/Dashboard/Dashboard";
import Courses from "./Componets/pages/Courses/Courses";
import { Route, Routes } from "react-router";
import Attendance from "./Componets/pages/Attendance/Attendence";
import Timetable from "./Componets/pages/Timetable/Timetable";
import Assignments from "./Componets/pages/Assignments/Assignments";
import Profile from "./Componets/pages/Profile/Profile";
function App() {
  return (
    <>
      <NavBar></NavBar>
      <Routes>
        <Route index element={<Dashboard></Dashboard>}></Route>
        <Route path="courses" element={<Courses></Courses>}></Route>
        <Route path="/attendance" element={<Attendance></Attendance>}></Route>
        <Route path="/timetable" element={<Timetable></Timetable>}></Route>
        <Route
          path="/assignments"
          element={<Assignments></Assignments>}
        ></Route>
        <Route path="/profile" element={<Profile></Profile>}></Route>
      </Routes>
    </>
  );
}

export default App;
