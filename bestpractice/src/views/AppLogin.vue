<template>
  <div class="container mt-5" style="max-width: 400px">
    <h2 class="text-center mb-4">Login</h2>

    <form @submit.prevent="loginUser">
      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input v-model="password" type="password" class="form-control" required />
      </div>

      <button class="btn btn-success w-100" type="submit">Login</button>
      <p class="text-center mt-3">
        Don’t have an account?
        <router-link to="/register">Register</router-link>
      </p>
    </form>

    <div v-if="message" class="alert alert-warning mt-3">{{ message }}</div>
    <div v-if="reload" class="d-flex justify-content-center mt-3">
      <div class="spinner-border text-primary" role="status"></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import api from "../axios";
import router from "../router";
import { fetchUser } from "../stores/userStore"; // userStore থেকে import করুন

const email = ref("");
const password = ref("");
const message = ref("");
const reload = ref(false);

const loginUser = async () => {
  try {
    reload.value = true;
    const response = await api.post("/login", {
      email: email.value,
      password: password.value,
    });
    localStorage.setItem("token", response.data.token);
    message.value = "Login Successful!";
    // <-- redirect
    reload.value = false;
    // userStore থেকে import করুন
    router.push("/");
    await fetchUser();
  } catch (error) {
    message.value = "Invalid Credentials! " + error.response.data.message;
  }
};
</script>
