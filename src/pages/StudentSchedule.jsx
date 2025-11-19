import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

export default function StudentSchedule() {
  const [classCode, setClassCode] = useState("XA01");
  const [date, setDate] = useState("2025-02-10");

  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ["studentSchedule"],
    enabled: false,
    queryFn: async () => {
      const res = await api.get("/schedules/student", {
        params: { class_code: classCode, date },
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
      <h1 className="text-xl font-bold mb-4">Jadwal Siswa</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          type="text"
          value={classCode}
          onChange={(e) => setClassCode(e.target.value)}
          placeholder="Class Code"
          className="input input-bordered"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input input-bordered"
        />

        <button type="submit" className="btn btn-primary">
          Cari
        </button>
      </form>

      {isFetching && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      {data?.jadwal?.length ? (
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
            {data.jadwal.map((s, idx) => (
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
        data && <p>Tidak ada jadwal</p>
      )}
    </div>
  );
}
