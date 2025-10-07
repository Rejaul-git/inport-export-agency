<template>
  <div class="container mt-5" style="max-width: 400px">
    <h2 class="text-center mb-4">Register</h2>

    <form @submit.prevent="registerUser">
      <div class="mb-3">
        <label>Name</label>
        <input v-model="name" type="text" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input v-model="password" type="password" class="form-control" required />
      </div>

      <button class="btn btn-primary w-100" type="submit">Register</button>
      <p class="text-center mt-3">
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>
    </form>

    <div v-if="message" class="alert alert-info mt-3">{{ message }}</div>
    <div v-if="reload" class="d-flex justify-content-center mt-3">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import api from "../axios";
import router from "../router";
import { fetchUser } from "../stores/userStore"; // userStore থেকে import করুন

const name = ref("");
const email = ref("");
const password = ref("");
const message = ref("");
const reload = ref(false);

const registerUser = async () => {
  try {
    const response = await api.post("/register", {
      name: name.value,
      email: email.value,
      password: password.value,
    });
    reload.value = true;
    localStorage.setItem("token", response.data.token);
    reload.value = false;
    message.value = "Registration Successful!";
    // <-- redirect

    router.push("/");
    await fetchUser(); // userStore থেকে import করুন
  } catch (error) {
    message.value = error.response?.data?.message || "Registration Failed!";
  }
};
</script>

<style scoped>
.container {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 20px;
  background: #fff;
  box-shadow: 0 0 10px #eee;
}
</style>
