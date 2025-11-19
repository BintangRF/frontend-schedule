import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import { formatDate } from "../utils/dateUtils";

export default function TeacherSchedule() {
  const [teacherNik, setTeacherNik] = useState("20222029");
  const [startDate, setStartDate] = useState("2025-02-10");
  const [endDate, setEndDate] = useState("2025-02-14");

  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["teacherSchedule"],
    enabled: false,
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

  const handleSubmit = (e) => {
    e.preventDefault();
    refetch();
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Jadwal Guru</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          value={teacherNik}
          onChange={(e) => setTeacherNik(e.target.value)}
          placeholder="Teacher NIK"
          className="input input-bordered"
        />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="input input-bordered"
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="input input-bordered"
        />

        <button type="submit" className="btn btn-primary">
          Cari
        </button>
      </form>

      {isFetching && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error.message}</p>}

      {data && (
        <>
          <p className="mb-2 font-semibold">
            Guru: {data.teacher_name ?? "-"} | Total JP: {data.total_jp}
          </p>

          {data.jadwal?.length ? (
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Class</th>
                  <th>Subject</th>
                  <th>Jam Ke</th>
                  <th>Time Start</th>
                  <th>Time End</th>
                </tr>
              </thead>
              <tbody>
                {data.jadwal.map((s, idx) => (
                  <tr key={idx}>
                    <td>{formatDate(s.date)}</td>
                    <td>{s.class_name}</td>
                    <td>{s.subject_code}</td>
                    <td>{s.jam_ke}</td>
                    <td>{s.time_start}</td>
                    <td>{s.time_end}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Tidak ada jadwal</p>
          )}
        </>
      )}
    </div>
  );
}
