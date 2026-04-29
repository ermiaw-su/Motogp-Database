import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MGP_Teams-BE-Page.css";

const API = "http://localhost:5000/teams";

const MGPTeamBE = () => {
  const [teams, setTeams] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    manufacture: "",
    category: "",
    region: ""
  });
  const [editing, setEditing] = useState(false);

  // ================= FETCH =================
  const fetchTeams = async () => {
    try {
      const res = await axios.get(API);
      setTeams(res.data);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil data team");
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await axios.put(`${API}/${form.id}`, {
          name: form.name
        });
      } else {
        await axios.post(API, {
          id: Number(form.id),
          name: form.name,
          manufacture: Number(form.manufacture),
          category: form.category,
          region: form.region
        });
      }

      resetForm();
      fetchTeams();

    } catch (err) {
      alert(err.response?.data?.error || "Operasi gagal");
    }
  };

  // ================= HELPERS =================
  const resetForm = () => {
    setForm({
      id: "",
      name: "",
      manufacture: "",
      category: "",
      region: ""
    });
    setEditing(false);
  };

  const handleEdit = (t) => {
    setForm({
      id: t.id,
      name: t.name,
      manufacture: "",
      category: t.category || "",
      region: ""
    });
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus team ini?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchTeams();
    } catch (err) {
      alert("Gagal menghapus team");
    }
  };

  // ================= RENDER =================
  return (
    <div className="page">
      <h1>Teams</h1>

      <form onSubmit={handleSubmit}>
        {!editing && (
          <input
            placeholder="Team ID"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            required
          />
        )}

        <input
          placeholder="Team Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        {!editing && (
          <>
            <input
              placeholder="Manufacture ID"
              value={form.manufacture}
              onChange={(e) =>
                setForm({ ...form, manufacture: e.target.value })
              }
              required
            />

            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              required
            />

            <input
              placeholder="Region"
              value={form.region}
              onChange={(e) =>
                setForm({ ...form, region: e.target.value })
              }
              required
            />
          </>
        )}

        <button type="submit">
          {editing ? "Update" : "Add"}
        </button>
      </form>

      {/* ================= TABLE ================= */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Rider 1</th>
            <th>Rider 2</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {teams.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No teams available
              </td>
            </tr>
          )}

          {teams.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.category}</td>
              <td>{t.teamrider1 || "-"}</td>
              <td>{t.teamrider2 || "-"}</td>
              <td>
                <button onClick={() => handleEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MGPTeamBE;
