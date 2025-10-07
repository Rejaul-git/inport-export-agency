import { ref } from "vue";
import api from "../axios";

export const user = ref(null); // ✅ user data রাখবে (reactive)

export const fetchUser = async () => {
  const token = localStorage.getItem("token"); // ✅ localStorage থেকে token নিলো
  if (!token) return; // token নাই মানে user logged in না

  try {
    // ✅ backend থেকে user data আনছে
    const res = await api.get("/user", {
      headers: { Authorization: `Bearer ${token}` },
    });
    user.value = res.data; // data store করলো
  } catch (err) {
    console.error("Failed to fetch user", err);
    localStorage.removeItem("token"); // ভুল token থাকলে মুছে ফেলো
    user.value = null;
  }
};

export const logout = async () => {
  const token = localStorage.getItem("token");
  if (!token) return;
  try {
    await api.post(
      "/logout",
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
  } catch (e) {
    console.error(e);
  }
  localStorage.removeItem("token");
  user.value = null; // ✅ logout মানে user = null
};
