import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { addFeedback } from "../api/api";

export default function Feedback() {
  const [form, setForm] = useState({
    establishment: "",
    message: "",
    rating: 3,
    cleanliness: 3,
    accessibility: 3,
    safety: 3
  });

  const establishments = [
    "Church - San Felipe Neri",
    "Church - San Roque",
    "Church - Divine Mercy",
    "Park - A.T. Reyes Park",
    "Park - Coronado Riverside Park",
    "Hotel - EDSA Shangri-La",
    "Hotel - Westin Manila",
    "Cultural - Kaban ng Hiyas",
    "Landmark - EDSA Shrine"
  ];

  const handleSubmit = async () => {
    const res = await addFeedback(
      form.establishment,
      form.message,
      form.rating,
      form.cleanliness,
      form.accessibility,
      form.safety
    );

    if (res.status === "success") {
      alert("Feedback submitted!");
      setForm({
        establishment: "",
        message: "",
        rating: 3,
        cleanliness: 3,
        accessibility: 3,
        safety: 3
      });
    } else {
      alert("Error submitting feedback");
    }
  };

  return (
    <MainLayout>
      <h1>📝 Mandaluyong Tourism Survey</h1>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        maxWidth: "500px"
      }}>

        {/* Establishment */}
        <label>Select Location</label>
        <select
          value={form.establishment}
          onChange={(e) => setForm({ ...form, establishment: e.target.value })}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        >
          <option value="">Select...</option>
          {establishments.map((e, i) => (
            <option key={i}>{e}</option>
          ))}
        </select>

        {/* Ratings */}
        {["rating", "cleanliness", "accessibility", "safety"].map((field) => (
          <div key={field}>
            <label>{field.toUpperCase()} (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={form[field]}
              onChange={(e) =>
                setForm({ ...form, [field]: Number(e.target.value) })
              }
              style={{ width: "100%", marginBottom: "10px" }}
            />
          </div>
        ))}

        {/* Message */}
        <label>Comment</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "10px",
            background: "#0f172a",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Submit Feedback
        </button>

      </div>
    </MainLayout>
  );
}