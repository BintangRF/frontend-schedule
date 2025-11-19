import { useState } from "react";
import { api } from "../api";

export default function ExportImport() {
  const [startDate, setStartDate] = useState("2025-02-01");
  const [endDate, setEndDate] = useState("2025-02-28");
  const [file, setFile] = useState(null);

  const exportJP = async () => {
    try {
      const res = await api.get("/schedules/export", {
        params: { start_date: startDate, end_date: endDate },
      });
      window.open(res.data.download_url, "_blank");
    } catch (err) {
      console.error(err);
      alert(
        err?.response?.data?.message ||
          "Gagal mengekspor data. Cek tanggal atau server."
      );
    }
  };

  const uploadExcel = async () => {
    try {
      if (!file) return alert("File belum dipilih");

      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/schedules/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message || "File berhasil diupload");
      setFile(null);
    } catch (err) {
      console.error(err);
      alert(
        err?.response?.data?.message ||
          "Gagal mengupload file. Pastikan format benar."
      );
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Export & Import Excel</h1>

      <div className="mb-4 flex gap-2">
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
        <button className="btn btn-primary" onClick={exportJP}>
          Export JP
        </button>
      </div>

      <div className="mb-4 flex gap-2">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="file-input file-input-bordered"
        />
        <button className="btn btn-secondary" onClick={uploadExcel}>
          Upload Excel
        </button>
      </div>
    </div>
  );
}
