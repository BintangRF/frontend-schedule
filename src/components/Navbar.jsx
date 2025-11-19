import { Link } from "react-router";

export default function Navbar() {
  return (
    <div className="bg-blue-600 text-white p-4 flex gap-4">
      <Link to="/" className="hover:underline">
        Dashboard
      </Link>
      <Link to="/student" className="hover:underline">
        Jadwal Siswa
      </Link>
      <Link to="/teacher" className="hover:underline">
        Jadwal Guru
      </Link>
      <Link to="/rekap" className="hover:underline">
        Rekap JP
      </Link>
      <Link to="/schedule-crud" className="hover:underline">
        Schedule CRUD
      </Link>
      <Link to="/export-import" className="hover:underline">
        Export/Import
      </Link>
    </div>
  );
}
