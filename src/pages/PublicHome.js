import { useNavigate } from "react-router-dom";

export default function PublicHome() {
  const navigate = useNavigate();

  return (
    <div style={{
      padding: "40px",
      textAlign: "center",
      fontFamily: "Arial"
    }}>

      <h1>🏙 Explore Mandaluyong City</h1>

      <p>
        Discover heritage churches, parks, hotels, and cultural sites.
      </p>

      <button
        onClick={() => navigate("/feedback-form")}
        style={{
          padding: "12px 20px",
          background: "#0f172a",
          color: "white",
          border: "none",
          borderRadius: "8px",
          marginTop: "20px"
        }}
      >
        Give Feedback
      </button>

    </div>
  );
}