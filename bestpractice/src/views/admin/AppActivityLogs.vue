<template>
  <div class="activity-logs">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Activity Logs</h1>
        <p class="page-subtitle">Track all user actions and system events</p>
      </div>
      <button class="btn btn-outline-primary">
        <i class="bi bi-download me-2"></i>Export Logs
      </button>
    </div>

    <!-- Filters & Search -->
    <div class="dashboard-card mb-4">
      <div class="card-body">
        <div class="filters-row">
          <div class="search-box">
            <i class="bi bi-search"></i>
            <input type="text" v-model="searchQuery" placeholder="Search logs..." />
          </div>
          <select class="form-select" v-model="filterUser">
            <option value="">All Users</option>
            <option value="admin">Admin</option>
            <option value="john">John Anderson</option>
            <option value="sarah">Sarah Williams</option>
          </select>
          <select class="form-select" v-model="filterAction">
            <option value="">All Actions</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="approve">Approve</option>
          </select>
          <input type="date" class="form-control" v-model="filterDate" />
        </div>
      </div>
    </div>

    <!-- Activity Logs Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">Activity Logs ({{ filteredLogs.length }})</h5>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Description</th>
                <th>IP Address</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="log in paginatedLogs" :key="log.id">
                <td>
                  <div class="user-info">
                    <div class="user-avatar" :style="{ background: log.user.color }">
                      {{ log.user.name.charAt(0) }}
                    </div>
                    <div>
                      <div class="fw-medium">{{ log.user.name }}</div>
                      <div class="text-muted small">{{ log.user.role }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="action-badge" :class="'action-' + log.action">
                    <i :class="getActionIcon(log.action)"></i>
                    {{ log.action }}
                  </span>
                </td>
                <td>{{ log.description }}</td>
                <td>
                  <span class="ip-address">{{ log.ipAddress }}</span>
                </td>
                <td>{{ formatDateTime(log.timestamp) }}</td>
                <td>
                  <span class="status-badge" :class="'status-' + log.status">
                    {{ log.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-wrapper">
          <div class="pagination-info">
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredLogs.length) }} of {{ filteredLogs.length }} logs
          </div>
          <div class="pagination">
            <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button v-for="page in totalPages" :key="page" class="page-btn" :class="{ active: currentPage === page }" @click="currentPage = page">
              {{ page }}
            </button>
            <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterUser = ref('');
const filterAction = ref('');
const filterDate = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(15);

const activityLogs = ref([
  { id: 1, user: { name: 'Admin', role: 'Administrator', color: '#667eea' }, action: 'login', description: 'Admin logged in to the system', ipAddress: '192.168.1.100', timestamp: '2023-11-20T10:30:00Z', status: 'success' },
  { id: 2, user: { name: 'John Anderson', role: 'Importer', color: '#f093fb' }, action: 'create', description: 'Created new shipment #SH-2023-001', ipAddress: '192.168.1.101', timestamp: '2023-11-20T10:35:00Z', status: 'success' },
  { id: 3, user: { name: 'Sarah Williams', role: 'Exporter', color: '#4facfe' }, action: 'update', description: 'Updated product SKU-001', ipAddress: '192.168.1.102', timestamp: '2023-11-20T10:40:00Z', status: 'success' },
  { id: 4, user: { name: 'Admin', role: 'Administrator', color: '#667eea' }, action: 'approve', description: 'Approved shipment #SH-2023-001', ipAddress: '192.168.1.100', timestamp: '2023-11-20T10:45:00Z', status: 'success' },
  { id: 5, user: { name: 'Michael Chen', role: 'Importer', color: '#43e97b' }, action: 'delete', description: 'Deleted document #DOC-2023-005', ipAddress: '192.168.1.103', timestamp: '2023-11-20T10:50:00Z', status: 'success' },
  { id: 6, user: { name: 'John Anderson', role: 'Importer', color: '#f093fb' }, action: 'login', description: 'Failed login attempt', ipAddress: '192.168.1.101', timestamp: '2023-11-20T10:55:00Z', status: 'failed' },
  { id: 7, user: { name: 'Emma Johnson', role: 'Admin', color: '#ffc107' }, action: 'create', description: 'Created new user account', ipAddress: '192.168.1.104', timestamp: '2023-11-20T11:00:00Z', status: 'success' },
  { id: 8, user: { name: 'David Brown', role: 'Exporter', color: '#17a2b8' }, action: 'update', description: 'Updated invoice #INV-2023-002', ipAddress: '192.168.1.105', timestamp: '2023-11-20T11:05:00Z', status: 'success' },
  { id: 9, user: { name: 'Admin', role: 'Administrator', color: '#667eea' }, action: 'logout', description: 'Admin logged out from the system', ipAddress: '192.168.1.100', timestamp: '2023-11-20T11:10:00Z', status: 'success' }
]);

const filteredLogs = computed(() => {
  return activityLogs.value.filter(log => {
    const matchesSearch = log.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         log.user.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesUser = !filterUser.value || log.user.name.toLowerCase().includes(filterUser.value.toLowerCase());
    const matchesAction = !filterAction.value || log.action === filterAction.value;
    const matchesDate = !filterDate.value || log.timestamp.startsWith(filterDate.value);
    return matchesSearch && matchesUser && matchesAction && matchesDate;
  });
});

const paginatedLogs = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredLogs.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredLogs.value.length / itemsPerPage.value);
});

const formatDateTime = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const getActionIcon = (action) => {
  const icons = {
    'login': 'bi bi-box-arrow-in-right',
    'logout': 'bi bi-box-arrow-left',
    'create': 'bi bi-plus-circle',
    'update': 'bi bi-pencil',
    'delete': 'bi bi-trash',
    'approve': 'bi bi-check-circle'
  };
  return icons[action] || 'bi bi-circle';
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.activity-logs {
  padding: 0;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0;
}

.page-subtitle {
  color: #666;
  margin: 0.5rem 0 0;
}

.dashboard-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.card-header {
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.card-body {
  padding: 1.5rem;
}

.filters-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 1rem;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-box i {
  position: absolute;
  left: 1rem;
  color: #999;
}

.search-box input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
}

.form-select, .form-control {
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
}

.table-responsive {
  overflow-x: auto;
}

.table {
  width: 100%;
  margin: 0;
}

.table thead th {
  background: #f8f9fa;
  padding: 1rem;
  font-weight: 600;
  color: #666;
  font-size: 0.85rem;
  text-transform: uppercase;
  border-bottom: 2px solid #e0e0e0;
}

.table tbody td {
  padding: 1rem;
  vertical-align: middle;
  border-bottom: 1px solid #f0f0f0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.1rem;
}

.action-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.action-login {
  background: #e3f2fd;
  color: #1976d2;
}

.action-logout {
  background: #e2e3e5;
  color: #383d41;
}

.action-create {
  background: #d4edda;
  color: #155724;
}

.action-update {
  background: #fff3cd;
  color: #856404;
}

.action-delete {
  background: #f8d7da;
  color: #721c24;
}

.action-approve {
  background: #d1ecf1;
  color: #0c5460;
}

.ip-address {
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #666;
}

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-success {
  background: #d4edda;
  color: #155724;
}

.status-failed {
  background: #f8d7da;
  color: #721c24;
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-top: 1px solid #f0f0f0;
}

.pagination-info {
  color: #666;
  font-size: 0.9rem;
}

.pagination {
  display: flex;
  gap: 0.5rem;
}

.page-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.page-btn:hover:not(:disabled) {
  background: #f8f9fa;
}

.page-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn {
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.btn-outline-primary {
  background: white;
  color: #667eea;
  border-color: #667eea;
}

.btn-outline-primary:hover {
  background: #f8f9fa;
}

.me-2 {
  margin-right: 0.5rem;
}

.mb-4 {
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }
}
</style>
