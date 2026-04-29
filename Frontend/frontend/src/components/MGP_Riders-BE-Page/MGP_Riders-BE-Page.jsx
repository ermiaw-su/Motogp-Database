import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MGP_Riders-BE-Page.css";

const API = "http://localhost:5000/riders";

const MGPRiderBE = () => {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    id: "",
    name: "",
    age: "",
    team: ""
  });

  // ================= FETCH =================
  const fetchData = async () => {
    const res = await axios.get(API);
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await axios.put(`${API}/${form.id}`, {
          team: Number(form.team)
        });
      } else {
        await axios.post(API, {
          id: Number(form.id),
          name: form.name,
          age: Number(form.age),
          team: Number(form.team)
        });
      }

      resetForm();
      fetchData();

    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  // ================= EDIT =================
  const handleEdit = (r) => {
    setForm({
      id: r.id,          // PENTING: mapping manual
      name: r.name,
      age: r.age,
      team: r.team
    });
    setEditing(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchData();
  };

  const resetForm = () => {
    setForm({
      id: "",
      name: "",
      age: "",
      team: ""
    });
    setEditing(false);
  };

  // ================= RENDER =================
  return (
    <div className="page">
      <h1>Riders</h1>

      <form onSubmit={handleSubmit}>
        {!editing && (
          <input
            placeholder="ID"
            value={form.id}
            onChange={(e) =>
              setForm({ ...form, id: e.target.value })
            }
          />
        )}

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
        />

        <input
          placeholder="Team ID"
          value={form.team}
          onChange={(e) =>
            setForm({ ...form, team: e.target.value })
          }
        />

        <button type="submit">
          {editing ? "Update" : "Add"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Team</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.name}</td>
              <td>{r.age}</td>
              <td>{r.team}</td>
              <td>
                <button onClick={() => handleEdit(r)}>Edit</button>
                <button onClick={() => handleDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MGPRiderBE;
