<template>
  <div class="importer-layout" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
    <!-- Sidebar -->
    <aside class="importer-sidebar" :class="{ collapsed: isSidebarCollapsed }">
      <!-- Sidebar Header -->
      <div class="sidebar-header">
        <router-link to="/importer/dashboard" class="sidebar-brand">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
            ></path>
            <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path>
            <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
            <path d="M12 10v4"></path>
            <path d="M12 2v3"></path>
          </svg>
          <span v-if="!isSidebarCollapsed" class="brand-text">Importer Panel</span>
        </router-link>
        <button class="sidebar-toggle" @click="toggleSidebar">
          <i class="bi" :class="isSidebarCollapsed ? 'bi-chevron-right' : 'bi-chevron-left'"></i>
        </button>
      </div>

      <!-- Sidebar Navigation -->
      <nav class="sidebar-nav">
        <div class="nav-section">
          <span v-if="!isSidebarCollapsed" class="nav-section-title">Main</span>

          <router-link
            v-for="item in mainMenuItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            active-class="active"
          >
            <i :class="item.icon"></i>
            <span v-if="!isSidebarCollapsed">{{ item.name }}</span>
            <span v-if="!isSidebarCollapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
          </router-link>
        </div>

        <div class="nav-section">
          <span v-if="!isSidebarCollapsed" class="nav-section-title">Management</span>

          <router-link
            v-for="item in managementMenuItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            active-class="active"
          >
            <i :class="item.icon"></i>
            <span v-if="!isSidebarCollapsed">{{ item.name }}</span>
            <span v-if="!isSidebarCollapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
          </router-link>
        </div>

        <div class="nav-section">
          <span v-if="!isSidebarCollapsed" class="nav-section-title">Support</span>

          <router-link
            v-for="item in supportMenuItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            active-class="active"
          >
            <i :class="item.icon"></i>
            <span v-if="!isSidebarCollapsed">{{ item.name }}</span>
          </router-link>
        </div>
      </nav>

      <!-- Sidebar Footer -->
      <div class="sidebar-footer">
        <div class="user-info">
          <div class="user-avatar">
            <i class="bi bi-person-circle"></i>
          </div>
          <div v-if="!isSidebarCollapsed" class="user-details">
            <strong>{{ user?.name || "Importer" }}</strong>
            <small>{{ user?.email || "importer@example.com" }}</small>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="importer-main">
      <!-- Top Navigation -->
      <header class="importer-header">
        <div class="header-left">
          <button class="mobile-toggle" @click="toggleSidebar">
            <i class="bi bi-list"></i>
          </button>
          <div class="search-bar">
            <i class="bi bi-search"></i>
            <input type="text" placeholder="Search..." v-model="searchQuery" />
          </div>
        </div>

        <div class="header-right">
          <!-- Notifications -->
          <div class="header-item dropdown">
            <button class="header-btn" @click="toggleNotifications">
              <i class="bi bi-bell"></i>
              <span class="badge-dot"></span>
            </button>
            <div v-if="showNotifications" class="dropdown-menu">
              <div class="dropdown-header">
                <h6>Notifications</h6>
                <button class="btn-sm">Mark all as read</button>
              </div>
              <div class="notification-list">
                <div v-for="notif in notifications" :key="notif.id" class="notification-item">
                  <i :class="notif.icon"></i>
                  <div>
                    <strong>{{ notif.title }}</strong>
                    <p>{{ notif.message }}</p>
                    <small>{{ notif.time }}</small>
                  </div>
                </div>
              </div>
              <div class="dropdown-footer">
                <router-link to="/importer/notifications">View all notifications</router-link>
              </div>
            </div>
          </div>

          <!-- Messages -->
          <div class="header-item">
            <router-link to="/importer/messages" class="header-btn">
              <i class="bi bi-chat-dots"></i>
              <span class="badge-count">2</span>
            </router-link>
          </div>

          <!-- Profile -->
          <div class="header-item dropdown">
            <button class="header-btn profile-btn" @click="toggleProfile">
              <img
                src="https://ui-avatars.com/api/?name=Importer&background=28a745&color=fff"
                alt="Profile"
              />
            </button>
            <div v-if="showProfile" class="dropdown-menu profile-menu">
              <div class="profile-header">
                <img
                  src="https://ui-avatars.com/api/?name=Importer&background=28a745&color=fff"
                  alt="Profile"
                />
                <div>
                  <strong>{{ user?.name || "Importer" }}</strong>
                  <small>Import Specialist</small>
                </div>
              </div>
              <router-link to="/importer/profile" class="dropdown-item">
                <i class="bi bi-person"></i> My Profile
              </router-link>
              <router-link to="/importer/settings" class="dropdown-item">
                <i class="bi bi-gear"></i> Settings
              </router-link>
              <div class="dropdown-divider"></div>
              <button @click="logout" class="dropdown-item text-danger">
                <i class="bi bi-box-arrow-right"></i> Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="importer-content">
        <router-view></router-view>
      </main>

      <!-- Footer -->
      <footer class="importer-footer">
        <div class="footer-left">
          <p>&copy; 2025 Import/Export CRM. All rights reserved.</p>
        </div>
        <div class="footer-right">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Support</a>
        </div>
      </footer>
    </div>

    <!-- Mobile Overlay -->
    <div v-if="isSidebarCollapsed && isMobile" class="mobile-overlay" @click="toggleSidebar"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { user, logout } from "../stores/userStore";

const router = useRouter();
const isSidebarCollapsed = ref(false);
const isMobile = ref(false);
const searchQuery = ref("");
const showNotifications = ref(false);
const showProfile = ref(false);

const mainMenuItems = [
  { name: "Dashboard", path: "/importer/dashboard", icon: "bi bi-speedometer2" },
  { name: "My Imports", path: "/importer/imports", icon: "bi bi-box-arrow-in-down", badge: "New" },
];

const managementMenuItems = [
  { name: "Shipments", path: "/importer/shipments", icon: "bi bi-truck", badge: "8" },
  { name: "Products", path: "/importer/products", icon: "bi bi-box" },
  { name: "Documents", path: "/importer/documents", icon: "bi bi-file-earmark-text" },
  { name: "Suppliers", path: "/importer/suppliers", icon: "bi bi-building" },
  { name: "Invoices", path: "/importer/invoices", icon: "bi bi-receipt" },
  { name: "Payments", path: "/importer/payments", icon: "bi bi-credit-card" },
];

const supportMenuItems = [
  { name: "Support", path: "/importer/support", icon: "bi bi-headset" },
  { name: "Activity Logs", path: "/importer/logs", icon: "bi bi-clock-history" },
  { name: "Settings", path: "/importer/settings", icon: "bi bi-gear" },
];

const notifications = [
  {
    id: 1,
    icon: "bi bi-box-arrow-in-down text-success",
    title: "Import Approved",
    message: "Your electronics import has been approved",
    time: "10 mins ago",
  },
  {
    id: 2,
    icon: "bi bi-truck text-primary",
    title: "Shipment Update",
    message: "Shipment #IMP001 is now in transit",
    time: "1 hour ago",
  },
  {
    id: 3,
    icon: "bi bi-exclamation-triangle text-warning",
    title: "Customs Delay",
    message: "Textile import experiencing customs delay",
    time: "3 hours ago",
  },
];

const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value;
  localStorage.setItem("importerSidebarCollapsed", isSidebarCollapsed.value);
};

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value;
  showProfile.value = false;
};

const toggleProfile = () => {
  showProfile.value = !showProfile.value;
  showNotifications.value = false;
};

const checkMobile = () => {
  isMobile.value = window.innerWidth < 992;
  if (isMobile.value) {
    isSidebarCollapsed.value = true;
  }
};

onMounted(() => {
  const savedState = localStorage.getItem("importerSidebarCollapsed");
  if (savedState !== null) {
    isSidebarCollapsed.value = savedState === "true";
  }
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
});
</script>

<style scoped>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");

.importer-layout {
  display: flex;
  min-height: 100vh;
  background: #f5f7fa;
}

/* Sidebar */
.importer-sidebar {
  width: 260px;
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  transition: all 0.3s ease;
  z-index: 1000;
  overflow-y: auto;
}

.importer-sidebar.collapsed {
  width: 100px;
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  color: white;
}

.sidebar-brand svg {
  flex-shrink: 0;
}

.brand-text {
  font-weight: 700;
  font-size: 1.25rem;
  white-space: nowrap;
}

.sidebar-toggle {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sidebar-toggle:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Sidebar Navigation */
.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.nav-section {
  margin-bottom: 1.5rem;
}

.nav-section-title {
  display: block;
  padding: 0.5rem 1.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.5px;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0.875rem 1.5rem;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: white;
}

.nav-item.active {
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);
  color: white;
  border-left: 3px solid #fff;
}

.nav-item i {
  font-size: 1.25rem;
  width: 24px;
  margin-right: 1rem;
  flex-shrink: 0;
}

.importer-sidebar.collapsed .nav-item {
  justify-content: center;
  padding: 0.875rem;
}

.importer-sidebar.collapsed .nav-item i {
  margin-right: 0;
}

.nav-badge {
  margin-left: auto;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 10px;
  font-weight: 600;
}

/* Sidebar Footer */
.sidebar-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.user-details strong {
  display: block;
  font-size: 0.9rem;
  color: white;
}

.user-details small {
  display: block;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
}

/* Main Content */
.importer-main {
  flex: 1;
  margin-left: 260px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.sidebar-collapsed .importer-main {
  margin-left: 80px;
}

/* Header */
.importer-header {
  background: white;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #333;
}

.search-bar {
  display: flex;
  align-items: center;
  background: #f5f7fa;
  border-radius: 10px;
  padding: 0.5rem 1rem;
  max-width: 400px;
  flex: 1;
}

.search-bar i {
  color: #999;
  margin-right: 0.5rem;
}

.search-bar input {
  border: none;
  background: none;
  outline: none;
  width: 100%;
  font-size: 0.95rem;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-item {
  position: relative;
}

.header-btn {
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-size: 1.25rem;
  color: #333;
}

.header-btn:hover {
  background: #f5f7fa;
}

.badge-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  background: #dc3545;
  border-radius: 50%;
  border: 2px solid white;
}

.badge-count {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #dc3545;
  color: white;
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: 10px;
  font-weight: 600;
}

.profile-btn img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

/* Dropdown Menu */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  min-width: 300px;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dropdown-header h6 {
  margin: 0;
  font-weight: 700;
  color: #333;
}

.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  padding: 1rem 1.5rem;
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s ease;
}

.notification-item:hover {
  background: #f5f7fa;
}

.notification-item i {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.notification-item strong {
  display: block;
  color: #333;
  font-size: 0.9rem;
}

.notification-item p {
  margin: 0.25rem 0;
  color: #666;
  font-size: 0.85rem;
}

.notification-item small {
  color: #999;
  font-size: 0.75rem;
}

.dropdown-footer {
  padding: 0.75rem 1.5rem;
  border-top: 1px solid #f0f0f0;
  text-align: center;
}

.dropdown-footer a {
  color: #28a745;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}

/* Profile Menu */
.profile-menu {
  min-width: 250px;
}

.profile-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid #f0f0f0;
}

.profile-header img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
}

.profile-header strong {
  display: block;
  color: #333;
}

.profile-header small {
  display: block;
  color: #666;
  font-size: 0.8rem;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  color: #333;
  text-decoration: none;
  transition: all 0.3s ease;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-size: 0.95rem;
}

.dropdown-item:hover {
  background: #f5f7fa;
}

.dropdown-item i {
  font-size: 1.1rem;
}

.dropdown-divider {
  height: 1px;
  background: #f0f0f0;
  margin: 0.5rem 0;
}

/* Content */
.importer-content {
  flex: 1;
  padding: 2rem;
}

/* Footer */
.importer-footer {
  padding: 1.5rem 2rem;
  background: white;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-left p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.footer-right {
  display: flex;
  gap: 1.5rem;
}

.footer-right a {
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.footer-right a:hover {
  color: #28a745;
}

/* Mobile Overlay */
.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: none;
}

/* Responsive */
@media (max-width: 991.98px) {
  .importer-sidebar {
    transform: translateX(-100%);
  }

  .importer-sidebar.collapsed {
    transform: translateX(0);
  }

  .importer-main {
    margin-left: 0;
  }

  .mobile-toggle {
    display: block;
  }

  .mobile-overlay {
    display: block;
  }

  .search-bar {
    display: none;
  }

  .importer-header {
    padding: 1rem;
  }

  .importer-content {
    padding: 1rem;
  }

  .importer-footer {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
