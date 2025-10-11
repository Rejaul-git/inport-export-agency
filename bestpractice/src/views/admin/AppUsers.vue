<template>
  <div class="users-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Users Management</h1>
        <p class="page-subtitle">Manage all importers, exporters, and admin users</p>
      </div>
      <button class="btn btn-primary" @click="showAddUserModal = true">
        <i class="bi bi-plus-circle me-2"></i>Add New User
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in userStats" :key="stat.label">
        <div class="stat-icon" :style="{ background: stat.color }">
          <i :class="stat.icon"></i>
        </div>
        <div class="stat-info">
          <h3>{{ stat.value }}</h3>
          <p>{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Filters & Search -->
    <div class="dashboard-card mb-4">
      <div class="card-body">
        <div class="filters-row">
          <div class="search-box">
            <i class="bi bi-search"></i>
            <input type="text" v-model="searchQuery" placeholder="Search users by name, email, or country..." />
          </div>
          <select class="form-select" v-model="filterRole">
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="importer">Importer</option>
            <option value="exporter">Exporter</option>
          </select>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button class="btn btn-outline-primary">
            <i class="bi bi-funnel"></i> More Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Users ({{ filteredUsers.length }})</h5>
        <div class="card-actions">
          <button class="btn btn-sm btn-outline-primary">
            <i class="bi bi-download me-2"></i>Export CSV
          </button>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" @change="toggleSelectAll" />
                </th>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Country</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in paginatedUsers" :key="user.id">
                <td>
                  <input type="checkbox" v-model="selectedUsers" :value="user.id" />
                </td>
                <td>
                  <div class="user-info">
                    <div class="user-avatar" :style="{ background: user.avatarColor }">
                      {{ user.name.charAt(0) }}
                    </div>
                    <div>
                      <div class="user-name">{{ user.name }}</div>
                      <div class="user-id">ID: {{ user.id }}</div>
                    </div>
                  </div>
                </td>
                <td>{{ user.email }}</td>
                <td>
                  <span class="role-badge" :class="'role-' + user.role">
                    <i :class="getRoleIcon(user.role)"></i>
                    {{ user.role }}
                  </span>
                </td>
                <td>
                  <span class="country-flag">{{ user.flag }}</span> {{ user.country }}
                </td>
                <td>
                  <label class="toggle-switch">
                    <input type="checkbox" :checked="user.status === 'active'" @change="toggleUserStatus(user)" />
                    <span class="slider"></span>
                  </label>
                  <span :class="'status-text ' + user.status">{{ user.status }}</span>
                </td>
                <td>{{ user.joinDate }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View Details" @click="viewUser(user)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Edit User" @click="editUser(user)">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete User" @click="deleteUser(user)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-wrapper">
          <div class="pagination-info">
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredUsers.length) }} of {{ filteredUsers.length }} users
          </div>
          <div class="pagination">
            <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button 
              v-for="page in totalPages" 
              :key="page" 
              class="page-btn" 
              :class="{ active: currentPage === page }"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit User Modal -->
    <div v-if="showAddUserModal" class="modal-overlay" @click.self="showAddUserModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ editingUser ? 'Edit User' : 'Add New User' }}</h3>
          <button class="close-btn" @click="showAddUserModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" class="form-control" v-model="formData.name" placeholder="Enter full name" />
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" class="form-control" v-model="formData.email" placeholder="Enter email" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Role</label>
                <select class="form-control" v-model="formData.role">
                  <option value="admin">Admin</option>
                  <option value="importer">Importer</option>
                  <option value="exporter">Exporter</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Country</label>
                <input type="text" class="form-control" v-model="formData.country" placeholder="Enter country" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="tel" class="form-control" v-model="formData.phone" placeholder="Enter phone number" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" class="form-control" v-model="formData.password" placeholder="Enter password" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showAddUserModal = false">Cancel</button>
          <button class="btn btn-primary" @click="saveUser">
            {{ editingUser ? 'Update User' : 'Add User' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterRole = ref('');
const filterStatus = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const selectedUsers = ref([]);
const showAddUserModal = ref(false);
const editingUser = ref(null);

const formData = ref({
  name: '',
  email: '',
  role: 'importer',
  country: '',
  phone: '',
  password: ''
});

const userStats = [
  { label: 'Total Users', value: '5,420', icon: 'bi bi-people', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'Importers', value: '2,840', icon: 'bi bi-box-arrow-in-down', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Exporters', value: '2,380', icon: 'bi bi-box-arrow-up', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { label: 'Admins', value: '200', icon: 'bi bi-shield-check', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
];

const users = ref([
  { id: 'USR-001', name: 'John Anderson', email: 'john@example.com', role: 'importer', country: 'USA', flag: '🇺🇸', status: 'active', joinDate: '2024-01-15', avatarColor: '#667eea' },
  { id: 'USR-002', name: 'Sarah Williams', email: 'sarah@example.com', role: 'exporter', country: 'UK', flag: '🇬🇧', status: 'active', joinDate: '2024-02-20', avatarColor: '#f093fb' },
  { id: 'USR-003', name: 'Michael Chen', email: 'michael@example.com', role: 'importer', country: 'China', flag: '🇨🇳', status: 'active', joinDate: '2024-03-10', avatarColor: '#4facfe' },
  { id: 'USR-004', name: 'Emma Johnson', email: 'emma@example.com', role: 'admin', country: 'Germany', flag: '🇩🇪', status: 'active', joinDate: '2024-01-05', avatarColor: '#43e97b' },
  { id: 'USR-005', name: 'David Brown', email: 'david@example.com', role: 'exporter', country: 'India', flag: '🇮🇳', status: 'inactive', joinDate: '2024-04-12', avatarColor: '#ffc107' },
  { id: 'USR-006', name: 'Lisa Martinez', email: 'lisa@example.com', role: 'importer', country: 'Spain', flag: '🇪🇸', status: 'active', joinDate: '2024-05-08', avatarColor: '#17a2b8' },
  { id: 'USR-007', name: 'James Wilson', email: 'james@example.com', role: 'exporter', country: 'Canada', flag: '🇨🇦', status: 'active', joinDate: '2024-06-15', avatarColor: '#28a745' },
  { id: 'USR-008', name: 'Maria Garcia', email: 'maria@example.com', role: 'importer', country: 'Mexico', flag: '🇲🇽', status: 'active', joinDate: '2024-07-20', avatarColor: '#dc3545' }
]);

const filteredUsers = computed(() => {
  return users.value.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         user.country.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesRole = !filterRole.value || user.role === filterRole.value;
    const matchesStatus = !filterStatus.value || user.status === filterStatus.value;
    return matchesSearch && matchesRole && matchesStatus;
  });
});

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredUsers.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredUsers.value.length / itemsPerPage.value);
});

const getRoleIcon = (role) => {
  const icons = {
    admin: 'bi bi-shield-check',
    importer: 'bi bi-box-arrow-in-down',
    exporter: 'bi bi-box-arrow-up'
  };
  return icons[role] || 'bi bi-person';
};

const toggleSelectAll = (event) => {
  if (event.target.checked) {
    selectedUsers.value = paginatedUsers.value.map(u => u.id);
  } else {
    selectedUsers.value = [];
  }
};

const toggleUserStatus = (user) => {
  user.status = user.status === 'active' ? 'inactive' : 'active';
};

const viewUser = (user) => {
  alert('View user details: ' + user.name);
};

const editUser = (user) => {
  editingUser.value = user;
  formData.value = { ...user };
  showAddUserModal.value = true;
};

const deleteUser = (user) => {
  if (confirm(`Are you sure you want to delete ${user.name}?`)) {
    users.value = users.value.filter(u => u.id !== user.id);
  }
};

const saveUser = () => {
  if (editingUser.value) {
    Object.assign(editingUser.value, formData.value);
  } else {
    users.value.push({
      id: 'USR-' + String(users.value.length + 1).padStart(3, '0'),
      ...formData.value,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0],
      flag: '🌍',
      avatarColor: '#' + Math.floor(Math.random()*16777215).toString(16)
    });
  }
  showAddUserModal.value = false;
  editingUser.value = null;
  formData.value = { name: '', email: '', role: 'importer', country: '', phone: '', password: '' };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.users-management {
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

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-box {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.stat-info h3 {
  font-size: 1.75rem;
  font-weight: 800;
  margin: 0;
  color: #333;
}

.stat-info p {
  margin: 0.25rem 0 0;
  color: #666;
  font-size: 0.9rem;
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
  display: flex;
  justify-content: space-between;
  align-items: center;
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
  grid-template-columns: 2fr 1fr 1fr auto;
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

.form-select {
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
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

.user-name {
  font-weight: 600;
  color: #333;
}

.user-id {
  font-size: 0.8rem;
  color: #999;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.role-admin {
  background: #e3f2fd;
  color: #1976d2;
}

.role-importer {
  background: #f3e5f5;
  color: #7b1fa2;
}

.role-exporter {
  background: #e8f5e9;
  color: #388e3c;
}

.country-flag {
  font-size: 1.2rem;
  margin-right: 0.5rem;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
  margin-right: 0.5rem;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #28a745;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.status-text {
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-text.active {
  color: #28a745;
}

.status-text.inactive {
  color: #dc3545;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-icon {
  width: 32px;
  height: 32px;
  border: none;
  background: #f8f9fa;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-icon:hover {
  background: #e9ecef;
}

.btn-icon.text-danger:hover {
  background: #fee;
  color: #dc3545;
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

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 15px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.close-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: #f8f9fa;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-body {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
}

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
}

.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.col-md-6 {
  min-width: 0;
}

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
  }
}
</style>
