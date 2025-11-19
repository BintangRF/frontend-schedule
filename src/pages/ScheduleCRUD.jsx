import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";
import { formatDate } from "../utils/dateUtils";

export default function ScheduleCRUD() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    class_code: "",
    class_name: "",
    subject_code: "",
    teacher_nik: "",
    teacher_name: "",
    date: "",
    jam_ke: "",
    time_start: "",
    time_end: "",
  });
  const [editingId, setEditingId] = useState(null);

  // ==== GET semua jadwal ====
  const { data: schedules = [], isLoading } = useQuery({
    queryKey: ["schedules"],
    queryFn: async () => {
      const res = await api.get("/schedules");
      return res.data || [];
    },
  });

  // ==== POST / PUT ====
  const mutation = useMutation({
    mutationFn: async (data) => {
      if (editingId) {
        return api.put(`/schedules/${editingId}`, data);
      } else {
        return api.post("/schedules", data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["schedules"]);
      setForm({
        class_code: "",
        class_name: "",
        subject_code: "",
        teacher_nik: "",
        teacher_name: "",
        date: "",
        jam_ke: "",
        time_start: "",
        time_end: "",
      });
      setEditingId(null);
    },
  });

  // ==== DELETE ====
  const deleteMutation = useMutation({
    mutationFn: async (_id) => api.delete(`/schedules/${_id}`),
    onSuccess: () => queryClient.invalidateQueries(["schedules"]),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      ...form,
      jam_ke: Number(form.jam_ke),
    });
  };

  const handleEdit = (schedule) => {
    setEditingId(schedule._id);
    setForm({
      class_code: schedule.class_code,
      class_name: schedule.class_name,
      subject_code: schedule.subject_code,
      teacher_nik: schedule.teacher_nik,
      teacher_name: schedule.teacher_name,
      date: schedule.date,
      jam_ke: schedule.jam_ke,
      time_start: schedule.time_start,
      time_end: schedule.time_end,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm({
      class_code: "",
      class_name: "",
      subject_code: "",
      teacher_nik: "",
      teacher_name: "",
      date: "",
      jam_ke: "",
      time_start: "",
      time_end: "",
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CRUD Schedule Test</h1>

      {/* Form Tambah / Edit */}
      <form className="mb-6 space-y-2" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Class Code"
            value={form.class_code}
            onChange={(e) => setForm({ ...form, class_code: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Class Name"
            value={form.class_name}
            onChange={(e) => setForm({ ...form, class_name: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Subject Code"
            value={form.subject_code}
            onChange={(e) => setForm({ ...form, subject_code: e.target.value })}
            className="input input-bordered w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Teacher NIK"
            value={form.teacher_nik}
            onChange={(e) => setForm({ ...form, teacher_nik: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Teacher Name"
            value={form.teacher_name}
            onChange={(e) => setForm({ ...form, teacher_name: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="date"
            placeholder="Date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="input input-bordered w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <input
            type="number"
            placeholder="Jam Ke"
            value={form.jam_ke}
            onChange={(e) => setForm({ ...form, jam_ke: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="time"
            placeholder="Time Start"
            value={form.time_start}
            onChange={(e) => setForm({ ...form, time_start: e.target.value })}
            className="input input-bordered w-full"
          />
          <input
            type="time"
            placeholder="Time End"
            value={form.time_end}
            onChange={(e) => setForm({ ...form, time_end: e.target.value })}
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary m-0!"
          disabled={mutation.isLoading}
        >
          {editingId ? "Update Jadwal" : "Tambah Jadwal"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-secondary ml-2"
          >
            Cancel
          </button>
        )}
      </form>

      {/* Tabel Jadwal */}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Teacher NIK</th>
              <th>Class Code</th>
              <th>Class Name</th>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Date</th>
              <th>Jam Ke</th>
              <th>Time Start</th>
              <th>Time End</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {schedules.map((s) => (
              <tr key={s._id}>
                <td>{s.teacher_nik}</td>
                <td>{s.class_code}</td>
                <td>{s.class_name}</td>
                <td>{s.subject_code}</td>
                <td>{s.teacher_name}</td>
                <td>{formatDate(s.date)}</td>
                <td>{s.jam_ke}</td>
                <td>{s.time_start}</td>
                <td>{s.time_end}</td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleEdit(s)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-error"
                    onClick={() => deleteMutation.mutate(s._id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
