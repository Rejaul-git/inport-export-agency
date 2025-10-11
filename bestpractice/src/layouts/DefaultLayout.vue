<template>
  <div>
    <AppNavbar />

    <!-- এখানে সব page load হবে -->
    <router-view />

    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from "../components/AppNavbar.vue";
import AppFooter from "../components/AppFooter.vue";
</script>
