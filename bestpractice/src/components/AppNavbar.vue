<template>
  <nav class="navbar navbar-expand-lg navbar-dark sticky-top">
    <div class="container">
      <!-- Brand Logo -->
      <router-link to="/" class="navbar-brand d-flex align-items-center">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="me-2"
        >
          <path
            d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
          ></path>
          <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path>
          <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
          <path d="M12 10v4"></path>
          <path d="M12 2v3"></path>
        </svg>
        <span class="brand-text">Import/Export CRM</span>
      </router-link>

      <!-- Mobile Toggle Button -->
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Navbar Content -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <!-- Main Navigation -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link" active-class="active">
              <i class="bi bi-house-door me-1"></i>
              Home
            </router-link>
          </li>

          <li v-if="user" class="nav-item">
            <router-link to="/admin/dashboard" class="nav-link" active-class="active">
              <i class="bi bi-speedometer2 me-1"></i>
              Dashboard
            </router-link>
          </li>

          <!-- <li v-if="user" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="shipmentDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-box-seam me-1"></i>
              Shipments
            </a>
            <ul class="dropdown-menu dropdown-menu-custom" aria-labelledby="shipmentDropdown">
              <li>
                <router-link to="/shipments" class="dropdown-item">
                  <i class="bi bi-list-ul me-2"></i>All Shipments
                </router-link>
              </li>
              <li v-if="user.role === 'importer'">
                <router-link to="/shipments/create" class="dropdown-item">
                  <i class="bi bi-plus-circle me-2"></i>Create Shipment
                </router-link>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <router-link to="/shipments/tracking" class="dropdown-item">
                  <i class="bi bi-geo-alt me-2"></i>Track Shipment
                </router-link>
              </li>
            </ul>
          </li> -->
          <!-- 
          <li v-if="user" class="nav-item">
            <router-link to="/products" class="nav-link" active-class="active">
              <i class="bi bi-box me-1"></i>
              Products
            </router-link>
          </li>

          <li v-if="user" class="nav-item">
            <router-link to="/documents" class="nav-link" active-class="active">
              <i class="bi bi-file-earmark-text me-1"></i>
              Documents
            </router-link>
          </li> -->

          <!-- <li v-if="user && user.role === 'admin'" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="adminDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-shield-check me-1"></i>
              Admin
            </a>
          </li> -->

          <li v-if="!user" class="nav-item">
            <router-link to="/about" class="nav-link" active-class="active">
              <i class="bi bi-info-circle me-1"></i>
              About
            </router-link>
          </li>

          <li v-if="!user" class="nav-item">
            <router-link to="/contact" class="nav-link" active-class="active">
              <i class="bi bi-envelope me-1"></i>
              Contact
            </router-link>
          </li>
        </ul>

        <!-- Right Side Navigation (Auth) -->
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <!-- Notifications (if logged in) -->
          <li v-if="user" class="nav-item dropdown me-2">
            <a
              class="nav-link position-relative"
              href="#"
              id="notificationDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-bell fs-5"></i>
              <span
                class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              >
                3
                <span class="visually-hidden">unread notifications</span>
              </span>
            </a>
            <ul
              class="dropdown-menu dropdown-menu-end dropdown-menu-custom notification-dropdown"
              aria-labelledby="notificationDropdown"
            >
              <li class="dropdown-header">Notifications</li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <a class="dropdown-item" href="#">
                  <div class="notification-item">
                    <strong>Shipment Approved</strong>
                    <p class="mb-0 small text-muted">Your shipment #XYZ123 has been approved</p>
                  </div>
                </a>
              </li>
              <li>
                <a class="dropdown-item" href="#">
                  <div class="notification-item">
                    <strong>Document Updated</strong>
                    <p class="mb-0 small text-muted">Invoice #INV001 was updated</p>
                  </div>
                </a>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <router-link to="/notifications" class="dropdown-item text-center text-primary">
                  View All Notifications
                </router-link>
              </li>
            </ul>
          </li>

          <!-- User Profile or Login/Register -->
          <li v-if="!user" class="nav-item me-2">
            <router-link to="/register" class="btn btn-outline-light btn-sm px-3">
              <i class="bi bi-person-plus me-1"></i>
              Sign Up
            </router-link>
          </li>

          <li v-if="!user" class="nav-item">
            <router-link to="/login" class="btn btn-light btn-sm px-3">
              <i class="bi bi-box-arrow-in-right me-1"></i>
              Sign In
            </router-link>
          </li>

          <!-- User Dropdown (if logged in) -->
          <li v-if="user" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle d-flex align-items-center"
              href="#"
              id="userDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div class="user-avatar me-2">
                <i class="bi bi-person-circle fs-4"></i>
              </div>
              <span class="d-none d-lg-inline">{{ user.name || "User" }}</span>
            </a>
            <ul
              class="dropdown-menu dropdown-menu-end dropdown-menu-custom"
              aria-labelledby="userDropdown"
            >
              <li class="dropdown-header">
                <div class="text-center">
                  <strong>{{ user.name }}</strong>
                  <p class="mb-0 small text-muted">{{ user.email }}</p>
                  <span class="badge bg-primary mt-1">{{ user.role }}</span>
                </div>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <router-link to="/profile" class="dropdown-item">
                  <i class="bi bi-person me-2"></i>Profile
                </router-link>
              </li>
              <li>
                <router-link to="/settings" class="dropdown-item">
                  <i class="bi bi-gear me-2"></i>Settings
                </router-link>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <a @click="logoutUser" class="dropdown-item text-danger" style="cursor: pointer">
                  <i class="bi bi-box-arrow-right me-2"></i>Logout
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from "vue-router";
import { user } from "../stores/userStore";

const router = useRouter();

const logoutUser = () => {
  localStorage.removeItem("token");
  user.value = null;
  router.push("/");
};
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
}

.brand-text {
  font-weight: 700;
  font-size: 1.25rem;
  letter-spacing: -0.5px;
}

.navbar-brand {
  transition: transform 0.3s ease;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.nav-link {
  font-weight: 500;
  padding: 0.5rem 1rem !important;
  transition: all 0.3s ease;
  position: relative;
  color: rgba(255, 255, 255, 0.85) !important;
}

.nav-link:hover {
  color: #fff !important;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
}

.nav-link.active {
  color: #fff !important;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 0.375rem;
}

.nav-link i {
  font-size: 1.1rem;
}

/* Dropdown Menu Styling */
.dropdown-menu-custom {
  border: none;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
  border-radius: 0.5rem;
  padding: 0.5rem 0;
  margin-top: 0.5rem;
  min-width: 250px;
}

.dropdown-item {
  padding: 0.6rem 1.5rem;
  transition: all 0.2s ease;
  font-weight: 500;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
  padding-left: 1.75rem;
}

.dropdown-item i {
  font-size: 1rem;
  width: 20px;
}

.dropdown-header {
  font-weight: 600;
  color: #6c757d;
  padding: 0.75rem 1.5rem 0.5rem;
}

/* Notification Badge */
.badge {
  font-size: 0.65rem;
  padding: 0.25em 0.45em;
}

/* Notification Dropdown */
.notification-dropdown {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  padding: 0.25rem 0;
}

.notification-item strong {
  font-size: 0.9rem;
  color: #333;
}

.notification-item p {
  font-size: 0.8rem;
  margin-top: 0.25rem;
}

/* User Avatar */
.user-avatar {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
}

/* Buttons */
.btn-outline-light {
  border-width: 2px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-outline-light:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-light {
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-light:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Mobile Responsive */
@media (max-width: 991.98px) {
  .navbar-collapse {
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 0.5rem;
    padding: 1rem;
    margin-top: 1rem;
  }

  .nav-link {
    margin: 0.25rem 0;
  }

  .btn-outline-light,
  .btn-light {
    width: 100%;
    margin: 0.5rem 0;
  }

  .dropdown-menu-custom {
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
}

/* Sticky Navbar Effect */
.sticky-top {
  transition: all 0.3s ease;
}

/* Bootstrap Icons - Make sure to include this in your main HTML */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");
</style>
