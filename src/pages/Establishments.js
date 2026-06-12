import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

export default function Establishments() {
  const [data, setData] = useState([
    { id: 1, name: "Mandaluyong City Hall Heritage Area", category: "Heritage", location: "Mandaluyong" },
    { id: 2, name: "Hotel Sogo Shaw Blvd", category: "Hotel", location: "Shaw Boulevard" },
    { id: 3, name: "Greenfield District Park", category: "Park", location: "Ortigas" },
    { id: 4, name: "Mandaluyong City Fiesta Event", category: "Event", location: "City Proper" }
  ]);

  const [form, setForm] = useState({
    name: "",
    category: "Heritage",
    location: ""
  });

  // ADD
  const addEstablishment = () => {
    if (!form.name || !form.location) {
      alert("Please complete all fields");
      return;
    }

    const newItem = {
      id: Date.now(),
      ...form
    };

    setData([...data, newItem]);

    setForm({
      name: "",
      category: "Heritage",
      location: ""
    });
  };

  // DELETE
  const deleteItem = (id) => {
    setData(data.filter(item => item.id !== id));
  };

  return (
    <MainLayout>

      <h1>🏙 Mandaluyong Establishments</h1>

      {/* FORM */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px"
      }}>
        <h3>Add New Establishment</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

          <input
            placeholder="Establishment Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ padding: "8px", width: "250px" }}
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            style={{ padding: "8px" }}
          >
            <option value="Heritage">Heritage</option>
            <option value="Hotel">Hotel</option>
            <option value="Park">Park</option>
            <option value="Event">Event</option>
          </select>

          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            style={{ padding: "8px", width: "200px" }}
          />

          <button
            onClick={addEstablishment}
            style={{
              padding: "8px 15px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          >
            Add
          </button>

        </div>
      </div>

      {/* TABLE */}
      <div style={{
        marginTop: "20px",
        background: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>Establishments List</h3>

        <table width="100%" border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th>Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.location}</td>
                <td>
                  <button
                    onClick={() => deleteItem(item.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px"
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </MainLayout>
  );
}