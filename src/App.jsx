import { BrowserRouter as Router, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import StudentSchedule from "./pages/StudentSchedule";
import TeacherSchedule from "./pages/TeacherSchedule";
import RekapJP from "./pages/RekapJP";
import ScheduleCRUD from "./pages/ScheduleCRUD";
import ExportImport from "./pages/ExportImport";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/student" element={<StudentSchedule />} />
          <Route path="/teacher" element={<TeacherSchedule />} />
          <Route path="/rekap" element={<RekapJP />} />
          <Route path="/schedule-crud" element={<ScheduleCRUD />} />
          <Route path="/export-import" element={<ExportImport />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
