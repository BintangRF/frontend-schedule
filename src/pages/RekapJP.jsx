import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";

export default function RekapJP() {
  const [startDate, setStartDate] = useState("2025-02-01");
  const [endDate, setEndDate] = useState("2025-02-28");

  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["rekapJP"],
    enabled: false,
    queryFn: async () => {
      const res = await api.get("/schedules/report/rekap-jp", {
        params: { start_date: startDate, end_date: endDate },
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
      <h1 className="text-xl font-bold mb-4">Rekap JP Yayasan</h1>

      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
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

      {data?.rekap?.length ? (
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Teacher NIK</th>
              <th>Nama Guru</th>
              <th>Total JP</th>
              <th>Total Kelas</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {data.rekap.map((t, idx) => (
              <tr key={idx}>
                <td>{t.teacher_nik}</td>
                <td>{t.teacher_name}</td>
                <td>{t.total_jp}</td>
                <td>{t.total_kelas}</td>
                <td>
                  <ul className="list-disc pl-4">
                    {t.detail.map((d, i) => (
                      <li key={i}>
                        {d.class_name}: {d.jumlah_jp} JP
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        data && <p>Tidak ada data rekap</p>
      )}
    </div>
  );
}
