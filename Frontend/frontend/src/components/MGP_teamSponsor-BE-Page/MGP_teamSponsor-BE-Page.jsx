import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/team-sponsors";

const MGPTeamSponsorBE = () => {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    team: "",
    sponsor: "",
    budget: ""
  });

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await axios.get(API);
      setData(res.data);
    } catch (err) {
      alert("Gagal mengambil data team sponsor");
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
          team: Number(form.team),
          sponsor: Number(form.sponsor),
          budget: Number(form.budget)
        });
      } else {
        // INSERT
        await axios.post(API, {
          team: Number(form.team),
          sponsor: Number(form.sponsor),
          budget: Number(form.budget)
        });
      }

      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  // ================= EDIT =================
  const handleEdit = (ts) => {
    setForm({
      team: ts.team_id,
      sponsor: ts.sponsor_id,
      budget: ts.budget
    });
    setEditing(true);
  };

  // ================= DELETE =================
  const handleDelete = async (team, sponsor) => {
    if (!window.confirm("Delete this team sponsor?")) return;

    try {
      await axios.delete(`${API}/${team}/${sponsor}`);
      fetchData();
    } catch (err) {
      alert("Gagal menghapus data");
    }
  };

  const resetForm = () => {
    setForm({ team: "", sponsor: "", budget: "" });
    setEditing(false);
  };

  // ================= RENDER =================
  return (
    <div className="page">
      <h1>Team Sponsors</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Team ID"
          value={form.team}
          onChange={(e) => setForm({ ...form, team: e.target.value })}
          disabled={editing}
          required
        />

        <input
          placeholder="Sponsor ID"
          value={form.sponsor}
          onChange={(e) => setForm({ ...form, sponsor: e.target.value })}
          disabled={editing}
          required
        />

        <input
          placeholder="Budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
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

      <table>
        <thead>
          <tr>
            <th>Team</th>
            <th>Sponsor</th>
            <th>Budget</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No data
              </td>
            </tr>
          )}

          {data.map((ts, i) => (
            <tr key={i}>
              <td>{ts.team_id}</td>
              <td>{ts.sponsor_id}</td>
              <td>{ts.budget}</td>
              <td>
                <button onClick={() => handleEdit(ts)}>Edit</button>
                <button
                  onClick={() =>
                    handleDelete(ts.team_id, ts.sponsor_id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MGPTeamSponsorBE;
