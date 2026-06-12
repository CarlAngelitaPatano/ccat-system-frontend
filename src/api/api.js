const BASE_URL = "http://localhost/ccat-system/backend/api";

/* =========================
   LOGIN (ADMIN + USER)
========================= */
export const loginUserPublic = async (username, password) => {
  try {
    const res = await fetch(`${BASE_URL}/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    return await res.json();

  } catch (error) {
    return {
      status: "error",
      message: "Server not reachable"
    };
  }
};

/* =========================
   REGISTER (USER ONLY)
========================= */
export const registerUser = async (username, password) => {
  try {
    const res = await fetch(`${BASE_URL}/user_register.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    return await res.json();

  } catch (error) {
    return {
      status: "error",
      message: "Server not reachable"
    };
  }
};

/* =========================
   GET FEEDBACK (SENTIMENT DASHBOARD)
========================= */
export const getFeedback = async () => {
  try {
    const res = await fetch(`${BASE_URL}/get_feedback.php`);
    return await res.json();

  } catch (error) {
    return [];
  }
};