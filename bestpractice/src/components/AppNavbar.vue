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
            <li class="nav-item">
              <router-link to="/register" class="navbar-brand">Sign Up</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/login" class="navbar-brand">Sign In</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/logout" class="navbar-brand">Logout</router-link>
            </li>
            <li class="nav-item">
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
import { RouterLink } from "vue-router";
// এখন কোনো script প্রয়োজন নেই।
// যদি পরে reactive বা props লাগবে, তখন যোগ করা যাবে।
</script>

<style scoped>
/* optional custom styling */
</style>
