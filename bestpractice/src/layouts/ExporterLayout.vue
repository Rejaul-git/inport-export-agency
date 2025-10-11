<template>
  <div class="exporter-layout">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="brand">
          <div class="brand-icon">
            <i class="bi bi-box-arrow-up"></i>
          </div>
          <div class="brand-text">
            <span class="brand-name">ExportPro</span>
            <span class="brand-subtitle">Export Management</span>
          </div>
        </div>
        <button class="sidebar-toggle" @click="sidebarCollapsed = !sidebarCollapsed">
          <i class="bi bi-chevron-left"></i>
        </button>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section">
          <div class="nav-section-title">Main</div>
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/exporter/dashboard" class="nav-link" :class="{ active: $route.name === 'ExporterDashboard' }">
                <i class="bi bi-speedometer2"></i>
                <span class="nav-text">Dashboard</span>
              </router-link>
            </li>
          </ul>
        </div>

        <div class="nav-section">
          <div class="nav-section-title">Export Management</div>
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/exporter/shipments" class="nav-link" :class="{ active: $route.name === 'ExporterShipments' }">
                <i class="bi bi-truck"></i>
                <span class="nav-text">Shipments</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/products" class="nav-link" :class="{ active: $route.name === 'ExporterProducts' }">
                <i class="bi bi-box-seam"></i>
                <span class="nav-text">Products</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/orders" class="nav-link" :class="{ active: $route.name === 'ExporterOrders' }">
                <i class="bi bi-receipt"></i>
                <span class="nav-text">Export Orders</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/destinations" class="nav-link" :class="{ active: $route.name === 'ExporterDestinations' }">
                <i class="bi bi-geo-alt"></i>
                <span class="nav-text">Destinations</span>
              </router-link>
            </li>
          </ul>
        </div>

        <div class="nav-section">
          <div class="nav-section-title">Business</div>
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/exporter/clients" class="nav-link" :class="{ active: $route.name === 'ExporterClients' }">
                <i class="bi bi-people"></i>
                <span class="nav-text">Clients</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/documents" class="nav-link" :class="{ active: $route.name === 'ExporterDocuments' }">
                <i class="bi bi-file-earmark"></i>
                <span class="nav-text">Documents</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/invoices" class="nav-link" :class="{ active: $route.name === 'ExporterInvoices' }">
                <i class="bi bi-receipt-cutoff"></i>
                <span class="nav-text">Invoices</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/payments" class="nav-link" :class="{ active: $route.name === 'ExporterPayments' }">
                <i class="bi bi-credit-card"></i>
                <span class="nav-text">Payments</span>
              </router-link>
            </li>
          </ul>
        </div>

        <div class="nav-section">
          <div class="nav-section-title">Support</div>
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/exporter/support" class="nav-link" :class="{ active: $route.name === 'ExporterSupport' }">
                <i class="bi bi-headset"></i>
                <span class="nav-text">Support</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/settings" class="nav-link" :class="{ active: $route.name === 'ExporterSettings' }">
                <i class="bi bi-gear"></i>
                <span class="nav-text">Settings</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/profile" class="nav-link" :class="{ active: $route.name === 'ExporterProfile' }">
                <i class="bi bi-person-circle"></i>
                <span class="nav-text">Profile</span>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/exporter/logs" class="nav-link" :class="{ active: $route.name === 'ExporterLogs' }">
                <i class="bi bi-journal-text"></i>
                <span class="nav-text">Activity Logs</span>
              </router-link>
            </li>
          </ul>
        </div>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content" :class="{ expanded: sidebarCollapsed }">
      <!-- Header -->
      <header class="top-header">
        <div class="header-left">
          <button class="mobile-menu-toggle" @click="sidebarCollapsed = !sidebarCollapsed">
            <i class="bi bi-list"></i>
          </button>
          <div class="breadcrumb">
            <span class="breadcrumb-item">Export Management</span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">{{ currentPageTitle }}</span>
          </div>
        </div>

        <div class="header-center">
          <div class="search-box">
            <i class="bi bi-search"></i>
            <input type="text" placeholder="Search exports, clients, shipments..." />
          </div>
        </div>

        <div class="header-right">
          <div class="notifications-dropdown">
            <button class="notification-btn" @click="showNotifications = !showNotifications">
              <i class="bi bi-bell"></i>
              <span class="notification-badge">{{ unreadNotifications }}</span>
            </button>
            <div class="notifications-panel" v-if="showNotifications">
              <div class="notifications-header">
                <h6>Notifications</h6>
                <button class="mark-all-read">Mark all as read</button>
              </div>
              <div class="notifications-list">
                <div v-for="notification in recentNotifications" :key="notification.id" class="notification-item" :class="{ unread: !notification.read }">
                  <div class="notification-icon" :class="'notification-' + notification.type">
                    <i :class="notification.icon"></i>
                  </div>
                  <div class="notification-content">
                    <p class="notification-title">{{ notification.title }}</p>
                    <p class="notification-message">{{ notification.message }}</p>
                    <span class="notification-time">{{ notification.time }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="user-menu">
            <button class="user-btn" @click="showUserMenu = !showUserMenu">
              <div class="user-avatar">
                {{ user?.name?.charAt(0) || 'E' }}
              </div>
              <span class="user-name">{{ user?.name || 'Exporter' }}</span>
              <i class="bi bi-chevron-down"></i>
            </button>
            <div class="user-dropdown" v-if="showUserMenu">
              <router-link to="/exporter/profile" class="dropdown-item">
                <i class="bi bi-person"></i> Profile
              </router-link>
              <router-link to="/exporter/settings" class="dropdown-item">
                <i class="bi bi-gear"></i> Settings
              </router-link>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item text-danger" @click="logout">
                <i class="bi bi-box-arrow-right"></i> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <div class="page-content">
        <router-view />
      </div>
    </main>

    <!-- Overlay for mobile -->
    <div class="sidebar-overlay" v-if="!sidebarCollapsed" @click="sidebarCollapsed = true"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { user } from '@/stores/userStore';

const router = useRouter();
const route = useRoute();

// Reactive data
const sidebarCollapsed = ref(false);
const showNotifications = ref(false);
const showUserMenu = ref(false);

// Computed properties
const currentPageTitle = computed(() => {
  const routeNames = {
    'ExporterDashboard': 'Dashboard',
    'ExporterShipments': 'Shipments',
    'ExporterProducts': 'Products',
    'ExporterOrders': 'Export Orders',
    'ExporterDestinations': 'Destinations',
    'ExporterClients': 'Clients',
    'ExporterDocuments': 'Documents',
    'ExporterInvoices': 'Invoices',
    'ExporterPayments': 'Payments',
    'ExporterSupport': 'Support',
    'ExporterSettings': 'Settings',
    'ExporterProfile': 'Profile',
    'ExporterLogs': 'Activity Logs'
  };
  return routeNames[route.name] || 'Dashboard';
});

const unreadNotifications = computed(() => {
  return recentNotifications.value.filter(n => !n.read).length;
});

// Sample data
const recentNotifications = ref([
  {
    id: 1,
    type: 'success',
    title: 'Shipment Delivered',
    message: 'Export shipment to USA has been delivered successfully',
    time: '2 hours ago',
    read: false,
    icon: 'bi-check-circle'
  },
  {
    id: 2,
    type: 'info',
    title: 'New Order',
    message: 'New export order received from client in Germany',
    time: '4 hours ago',
    read: false,
    icon: 'bi-info-circle'
  },
  {
    id: 3,
    type: 'warning',
    title: 'Customs Delay',
    message: 'Export shipment to UK experiencing customs delay',
    time: '1 day ago',
    read: true,
    icon: 'bi-exclamation-triangle'
  }
]);

// Methods
const logout = () => {
  localStorage.removeItem('token');
  user.value = null;
  router.push('/login');
};

onMounted(() => {
  // Initialize layout
  console.log('Exporter layout loaded');
});
</script>

<style scoped>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");

.exporter-layout {
  display: flex;
  min-height: 100vh;
  background: #f8f9fa;
}

/* Sidebar Styles */
.sidebar {
  width: 280px;
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 1000;
  transition: transform 0.3s ease;
  overflow-y: auto;
}

.sidebar.collapsed {
  transform: translateX(-100%);
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-icon {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  display: block;
}

.brand-subtitle {
  font-size: 0.75rem;
  opacity: 0.8;
  display: block;
}

.sidebar-toggle {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s;
}

.sidebar-toggle:hover {
  background: rgba(255, 255, 255, 0.3);
}

.sidebar-nav {
  padding: 1rem 0;
}

.nav-section {
  margin-bottom: 1.5rem;
}

.nav-section-title {
  padding: 0 1.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  opacity: 0.8;
  margin-bottom: 0.5rem;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  margin-bottom: 0.25rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: all 0.3s;
  position: relative;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.nav-link.active {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.nav-link i {
  font-size: 1.1rem;
  width: 20px;
}

.nav-text {
  font-size: 0.9rem;
  font-weight: 500;
}

/* Main Content */
.main-content {
  flex: 1;
  margin-left: 280px;
  transition: margin-left 0.3s ease;
}

.main-content.expanded {
  margin-left: 0;
}

/* Header Styles */
.top-header {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.mobile-menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border: none;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.25rem;
  color: #333;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.breadcrumb-item {
  color: #666;
}

.breadcrumb-separator {
  color: #999;
}

.breadcrumb-current {
  color: #333;
  font-weight: 600;
}

.header-center {
  flex: 1;
  max-width: 400px;
}

.search-box {
  position: relative;
  width: 100%;
}

.search-box i {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
}

.search-box input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  background: #f8f9fa;
}

.search-box input:focus {
  outline: none;
  border-color: #007bff;
  background: white;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.notification-btn {
  position: relative;
  width: 40px;
  height: 40px;
  border: none;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.25rem;
  color: #666;
  transition: all 0.3s;
}

.notification-btn:hover {
  background: #e9ecef;
  color: #333;
}

.notification-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #dc3545;
  color: white;
  font-size: 0.7rem;
  padding: 0.25rem 0.5rem;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.notifications-panel {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  width: 320px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.notifications-header {
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notifications-header h6 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.mark-all-read {
  background: none;
  border: none;
  color: #007bff;
  font-size: 0.8rem;
  cursor: pointer;
}

.notifications-list {
  max-height: 300px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.3s;
}

.notification-item:hover {
  background: #f8f9fa;
}

.notification-item.unread {
  background: #f0f8ff;
  border-left: 4px solid #007bff;
}

.notification-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.notification-success {
  background: #d4edda;
  color: #155724;
}

.notification-info {
  background: #cce7ff;
  color: #0066cc;
}

.notification-warning {
  background: #fff3cd;
  color: #856404;
}

.notification-content {
  flex: 1;
}

.notification-title {
  font-weight: 600;
  color: #333;
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
}

.notification-message {
  color: #666;
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
}

.notification-time {
  color: #999;
  font-size: 0.75rem;
}

.user-menu {
  position: relative;
}

.user-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 8px;
  transition: background-color 0.3s;
}

.user-btn:hover {
  background: #f8f9fa;
}

.user-avatar {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.9rem;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  width: 200px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  overflow: hidden;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #333;
  text-decoration: none;
  transition: background-color 0.3s;
}

.dropdown-item:hover {
  background: #f8f9fa;
}

.dropdown-item.text-danger {
  color: #dc3545;
}

.dropdown-item.text-danger:hover {
  background: #fee;
}

.dropdown-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 0.5rem 0;
}

.page-content {
  padding: 2rem;
  min-height: calc(100vh - 80px);
}

.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: none;
}

/* Responsive Design */
@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.mobile-open {
    transform: translateX(0);
  }

  .main-content {
    margin-left: 0;
  }

  .mobile-menu-toggle {
    display: flex;
  }

  .header-center {
    display: none;
  }

  .sidebar-overlay {
    display: block;
  }

  .top-header {
    padding: 1rem;
  }

  .page-content {
    padding: 1rem;
  }
}

@media (max-width: 480px) {
  .user-name {
    display: none;
  }

  .top-header {
    gap: 1rem;
  }
}
</style>
