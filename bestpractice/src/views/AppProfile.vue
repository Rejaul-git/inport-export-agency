<template>
  <div class="container mt-5">
    <h2>User Profile</h2>
    <div v-if="user">
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <button class="btn btn-danger" @click="logoutUser">Logout</button>
    </div>
    <p v-else>Loading user...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../axios";

const user = ref(null);

onMounted(async () => {
  try {
    const response = await api.get("/user");
    user.value = response.data;
  } catch {
    user.value = null;
  }
});

const logoutUser = async () => {
  await api.post("/logout");
  localStorage.removeItem("token");
  user.value = null;
};
</script>
