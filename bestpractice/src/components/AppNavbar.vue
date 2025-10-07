<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <!-- <a class="navbar-brand" href="#">MyWebsite</a> -->
      <router-link to="/" class="navbar-brand">MyWebsite</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse d-flex" id="navbarNav">
        <div class="col-8">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link to="/" class="navbar-brand">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/about" class="navbar-brand">about</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/contact" class="navbar-brand">contact</router-link>
            </li>
          </ul>
        </div>
        <div class="col-4 d-flex justify-content-end">
          <ul class="navbar-nav ms-auto">
            <li v-if="!user" class="nav-item">
              <router-link to="/register" class="navbar-brand">Sign Up</router-link>
            </li>
            <li v-if="!user" class="nav-item">
              <router-link to="/login" class="navbar-brand">Sign In</router-link>
            </li>
            <li v-if="user" class="nav-item">
              <a @click="logoutUser" class="navbar-brand" style="cursor: pointer">Logout</a>
            </li>
            <li v-if="user" class="nav-item">
              <router-link to="/Profile" class="navbar-brand">Profile</router-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Navbar component
import { user } from "../stores/userStore";
import { RouterLink } from "vue-router";
console.log(user);

const logoutUser = () => {
  localStorage.removeItem("token");
  user.value = null;
};
</script>

<style scoped>
/* optional custom styling */
</style>
