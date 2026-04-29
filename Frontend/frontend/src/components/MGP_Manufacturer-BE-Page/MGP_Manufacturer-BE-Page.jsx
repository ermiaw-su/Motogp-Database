import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MGP_Manufacturer-BE-Page.css";

const API_URL = "http://localhost:5000/manufacturers";

const MGPManufacturersBE = () => {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    id: "",
    name: "",
    region: ""
  });

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (err) {
      alert("Gagal fetch manufacturers");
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
        await axios.put(`${API_URL}/${form.id}`, {
          name: form.name,
          region: form.region
        });
      } else {
        await axios.post(API_URL, {
          id: Number(form.id),
          name: form.name,
          region: form.region
        });
      }

      resetForm();
      fetchData();

    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  // ================= EDIT =================
  const handleEdit = (m) => {
    setForm({
      id: m.id,
      name: m.name,
      region: m.region
    });
    setEditing(true);
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;

    await axios.delete(`${API_URL}/${id}`);
    fetchData();
  };

  const resetForm = () => {
    setForm({
      id: "",
      name: "",
      region: ""
    });
    setEditing(false);
  };

  // ================= RENDER =================
  return (
    <div className="page">
      <h1>Manufacturers</h1>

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
          placeholder="Region"
          value={form.region}
          onChange={(e) =>
            setForm({ ...form, region: e.target.value })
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
            <th>Region</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((m) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.region}</td>
              <td>
                <button onClick={() => handleEdit(m)}>Edit</button>
                <button onClick={() => handleDelete(m.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MGPManufacturersBE;
