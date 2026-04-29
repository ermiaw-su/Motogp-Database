import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MGP_Sponsors-BE-Page.css";

const API = "http://localhost:5000/sponsors";

const MGPSponsorBE = () => {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    id: "",
    name: ""
  });

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await axios.get(API);
      setData(res.data);
    } catch {
      alert("Gagal mengambil data sponsor");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        // UPDATE
        await axios.put(API, {
          id: Number(form.id),
          name: form.name
        });
      } else {
        // INSERT
        await axios.post(API, {
          id: Number(form.id),
          name: form.name
        });
      }

      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  // ================= EDIT =================
  const handleEdit = (sponsor) => {
    setForm({
      id: sponsor.id,
      name: sponsor.name
    });
    setEditing(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this sponsor?")) return;

    await axios.delete(`${API}/${id}`);
    fetchData();
  };

  const resetForm = () => {
    setForm({ id: "", name: "" });
    setEditing(false);
  };

  // ================= RENDER =================
  return (
    <div className="page">
      <h1>Sponsors</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="ID"
          value={form.id}
          disabled={editing}
          onChange={(e) =>
            setForm({ ...form, id: e.target.value })
          }
          required
        />

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <button type="submit">
          {editing ? "Update" : "Add"}
        </button>

        {editing && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <ul>
        {data.map((s) => (
          <li key={s.id}>
            {s.name}
            <button onClick={() => handleEdit(s)}>Edit</button>
            <button onClick={() => handleDelete(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MGPSponsorBE;
