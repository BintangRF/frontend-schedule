import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import { Link } from "react-router";

export default function Dashboard() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [classCode, setClassCode] = useState("XA01");

  const [teacherNik, setTeacherNik] = useState("20222029");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // ==== GET Jadwal Siswa ====
  const {
    data: studentSchedule,
    isPending: loadingStudent,
    error: errorStudent,
  } = useQuery({
    queryKey: ["studentSchedule", classCode, date],
    queryFn: async () => {
      const res = await api.get("/schedules/student", {
        params: { class_code: classCode, date },
      });
      return res.data?.jadwal || [];
    },
  });

  // ==== GET Jadwal Guru + Total JP ====
  const {
    data: teacherSchedule,
    isPending: loadingTeacher,
    error: errorTeacher,
  } = useQuery({
    queryKey: ["teacherSchedule", teacherNik, startDate, endDate],
    queryFn: async () => {
      const res = await api.get("/schedules/teacher", {
        params: {
          teacher_nik: teacherNik,
          start_date: startDate,
          end_date: endDate,
        },
      });
      return res.data;
    },
  });

  // ==== GET Rekap JP Yayasan ====
  const {
    data: rekapData,
    isPending: loadingRekap,
    error: errorRekap,
  } = useQuery({
    queryKey: ["rekapJP", startDate, endDate],
    queryFn: async () => {
      const res = await api.get("/schedules/report/rekap-jp", {
        params: { start_date: startDate, end_date: endDate },
      });
      return res.data;
    },
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard Jadwal</h1>

      {/* Cards Ringkas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Jadwal Siswa */}
        <div className="card bg-base-200 p-4 shadow">
          <h2 className="font-semibold mb-2">Jadwal Hari Ini</h2>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input input-bordered w-full mb-2"
          />
          <input
            type="text"
            value={classCode}
            onChange={(e) => setClassCode(e.target.value)}
            placeholder="Class Code"
            className="input input-bordered w-full mb-2"
          />
          {loadingStudent ? (
            <p>Loading...</p>
          ) : errorStudent ? (
            <p>Error: {errorStudent.message}</p>
          ) : (
            <p>Total Jadwal: {studentSchedule.length}</p>
          )}
          <Link to="/student" className="btn btn-sm btn-primary mt-2">
            Lihat Detail
          </Link>
        </div>

        {/* Total JP Guru */}
        <div className="card bg-base-200 p-4 shadow">
          <h2 className="font-semibold mb-2">Total JP Guru</h2>
          <input
            type="text"
            value={teacherNik}
            onChange={(e) => setTeacherNik(e.target.value)}
            placeholder="Teacher NIK"
            className="input input-bordered w-full mb-2"
          />
          <div className="flex gap-2 mb-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input input-bordered w-full"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>
          {loadingTeacher ? (
            <p>Loading...</p>
          ) : errorTeacher ? (
            <p>Error: {errorTeacher.message}</p>
          ) : (
            <p>
              Guru: {teacherSchedule?.teacher_name || "-"} | Total JP:{" "}
              {teacherSchedule?.total_jp || 0}
            </p>
          )}
          <Link to="/teacher" className="btn btn-sm btn-primary mt-2">
            Lihat Detail
          </Link>
        </div>

        {/* Rekap JP Yayasan */}
        <div className="card bg-base-200 p-4 shadow">
          <h2 className="font-semibold mb-2">Rekap JP Yayasan</h2>
          <div className="flex flex-col gap-2 mb-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input input-bordered w-full"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>
          {loadingRekap ? (
            <p>Loading...</p>
          ) : errorRekap ? (
            <p>Error: {errorRekap.message}</p>
          ) : (
            <p>Total Guru: {rekapData?.total_pengajar || 0}</p>
          )}
          <Link to="/rekap" className="btn btn-sm btn-primary mt-2">
            Lihat Rekap
          </Link>
        </div>
      </div>

      {/* Jadwal Siswa Hari Ini */}
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Jadwal Hari Ini (Class {classCode})
        </h2>
        {loadingStudent ? (
          <p>Loading...</p>
        ) : errorStudent ? (
          <p>Error: {errorStudent.message}</p>
        ) : studentSchedule.length ? (
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Jam Ke</th>
                <th>Subject</th>
                <th>Teacher</th>
                <th>Time Start</th>
                <th>Time End</th>
              </tr>
            </thead>
            <tbody>
              {studentSchedule.map((s, idx) => (
                <tr key={idx}>
                  <td>{s.jam_ke}</td>
                  <td>{s.subject_code}</td>
                  <td>{s.teacher_name}</td>
                  <td>{s.time_start}</td>
                  <td>{s.time_end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Tidak ada jadwal hari ini</p>
        )}
      </div>
    </div>
  );
}
