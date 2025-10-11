<template>
  <div class="exporter-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Destinations</h1>
        <p class="page-subtitle">Manage your export destinations and markets</p>
      </div>
      <button class="btn btn-primary">
        <i class="bi bi-plus-circle me-2"></i>Add Destination
      </button>
    </div>
    <div class="dashboard-card">
      <div class="card-body">
        <p>Export destinations management interface.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// Destinations logic
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.exporter-page { padding: 0; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.page-title { font-size: 2rem; font-weight: 800; color: #333; margin: 0; }
.page-subtitle { color: #666; margin: 0.5rem 0 0; }
.dashboard-card { background: white; border-radius: 15px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05); overflow: hidden; }
.card-body { padding: 1.5rem; }
.btn { padding: 0.75rem 1.5rem; border: none; border-radius: 8px; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.3s; display: inline-flex; align-items: center; gap: 0.5rem; text-decoration: none; }
.btn-primary { background: linear-gradient(135deg, #007bff 0%, #0056b3 100%); color: white; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 15px rgba(0, 123, 255, 0.4); }
.me-2 { margin-right: 0.5rem; }
</style>
