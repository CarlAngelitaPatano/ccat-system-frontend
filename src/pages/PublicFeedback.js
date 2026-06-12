import { useState } from "react";
import { addFeedback } from "../api/api";

export default function PublicFeedback() {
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
    if (!form.establishment) {
      alert("Please select a place");
      return;
    }

    const res = await addFeedback(
      form.establishment,
      form.message,
      form.rating,
      form.cleanliness,
      form.accessibility,
      form.safety
    );

    if (res.status === "success") {
      alert("Thank you for your feedback!");

      setForm({
        establishment: "",
        message: "",
        rating: 3,
        cleanliness: 3,
        accessibility: 3,
        safety: 3
      });
    } else {
      alert("Submission failed");
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>

      <h2>📝 Tourist Feedback Form</h2>

      {/* SELECT PLACE */}
      <select
        value={form.establishment}
        onChange={(e) => setForm({ ...form, establishment: e.target.value })}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      >
        <option value="">Select Place</option>
        {establishments.map((e, i) => (
          <option key={i}>{e}</option>
        ))}
      </select>

      {/* RATINGS */}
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
            style={{ width: "100%", marginBottom: "10px", padding: "6px" }}
          />
        </div>
      ))}

      {/* COMMENT */}
      <textarea
        placeholder="Write your experience..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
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
  );
}