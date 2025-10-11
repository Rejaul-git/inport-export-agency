<template>
  <div class="settings-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">System configuration and preferences</p>
      </div>
      <button class="btn btn-primary" @click="saveSettings">
        <i class="bi bi-save me-2"></i>Save Changes
      </button>
    </div>

    <!-- Settings Tabs -->
    <div class="settings-tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.id" 
        class="tab-btn" 
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <i :class="tab.icon"></i>
        {{ tab.label }}
      </button>
    </div>

    <!-- General Settings -->
    <div v-if="activeTab === 'general'" class="settings-content">
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">General Settings</h5>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label>Company Name</label>
            <input type="text" class="form-control" v-model="settings.general.companyName" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Email</label>
                <input type="email" class="form-control" v-model="settings.general.email" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Phone</label>
                <input type="tel" class="form-control" v-model="settings.general.phone" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Address</label>
            <textarea class="form-control" v-model="settings.general.address" rows="3"></textarea>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Date Format</label>
                <select class="form-control" v-model="settings.general.dateFormat">
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Currency</label>
                <select class="form-control" v-model="settings.general.currency">
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                </select>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Language</label>
            <select class="form-control" v-model="settings.general.language">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="zh">Chinese</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Notification Settings -->
    <div v-if="activeTab === 'notifications'" class="settings-content">
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Notification Settings</h5>
        </div>
        <div class="card-body">
          <div class="notification-item">
            <div class="notification-info">
              <h6>Email Notifications</h6>
              <p>Receive notifications via email</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.email" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>SMS Notifications</h6>
              <p>Receive notifications via SMS</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.sms" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Push Notifications</h6>
              <p>Receive push notifications in browser</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.push" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Shipment Updates</h6>
              <p>Get notified about shipment status changes</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.shipmentUpdates" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Payment Confirmations</h6>
              <p>Get notified when payments are received</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.paymentConfirmations" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Document Approvals</h6>
              <p>Get notified about document approval requests</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.notifications.documentApprovals" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- Payment Gateway Settings -->
    <div v-if="activeTab === 'payment'" class="settings-content">
      <div class="dashboard-card mb-4">
        <div class="card-header">
          <h5 class="card-title">Stripe Configuration</h5>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label>Stripe Publishable Key</label>
            <input type="text" class="form-control" v-model="settings.payment.stripe.publishableKey" />
          </div>
          <div class="form-group">
            <label>Stripe Secret Key</label>
            <input type="password" class="form-control" v-model="settings.payment.stripe.secretKey" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Enable Stripe</h6>
              <p>Accept payments via Stripe</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.payment.stripe.enabled" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>

      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">PayPal Configuration</h5>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label>PayPal Client ID</label>
            <input type="text" class="form-control" v-model="settings.payment.paypal.clientId" />
          </div>
          <div class="form-group">
            <label>PayPal Secret</label>
            <input type="password" class="form-control" v-model="settings.payment.paypal.secret" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Enable PayPal</h6>
              <p>Accept payments via PayPal</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.payment.paypal.enabled" />
              <span class="slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- Tax Settings -->
    <div v-if="activeTab === 'tax'" class="settings-content">
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Tax Settings</h5>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label>Default Tax Rate (%)</label>
            <input type="number" class="form-control" v-model.number="settings.tax.defaultRate" min="0" max="100" step="0.01" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Enable Tax Calculation</h6>
              <p>Automatically calculate tax on invoices</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.tax.enabled" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="form-group">
            <label>Tax ID Number</label>
            <input type="text" class="form-control" v-model="settings.tax.taxId" />
          </div>
        </div>
      </div>
    </div>

    <!-- Security Settings -->
    <div v-if="activeTab === 'security'" class="settings-content">
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Security Settings</h5>
        </div>
        <div class="card-body">
          <div class="notification-item">
            <div class="notification-info">
              <h6>Two-Factor Authentication</h6>
              <p>Require 2FA for all admin users</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.security.twoFactorAuth" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="form-group">
            <label>Session Timeout (minutes)</label>
            <input type="number" class="form-control" v-model.number="settings.security.sessionTimeout" min="5" max="1440" />
          </div>
          <div class="form-group">
            <label>Password Minimum Length</label>
            <input type="number" class="form-control" v-model.number="settings.security.passwordMinLength" min="6" max="32" />
          </div>
          <div class="notification-item">
            <div class="notification-info">
              <h6>Require Strong Passwords</h6>
              <p>Passwords must contain uppercase, lowercase, numbers, and symbols</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="settings.security.requireStrongPassword" />
              <span class="slider"></span>
            </label>
          </div>
          <div class="form-group">
            <label>Login Attempts Limit</label>
            <input type="number" class="form-control" v-model.number="settings.security.loginAttemptsLimit" min="3" max="10" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref('general');

const tabs = [
  { id: 'general', label: 'General', icon: 'bi bi-gear' },
  { id: 'notifications', label: 'Notifications', icon: 'bi bi-bell' },
  { id: 'payment', label: 'Payment Gateway', icon: 'bi bi-credit-card' },
  { id: 'tax', label: 'Tax Settings', icon: 'bi bi-receipt' },
  { id: 'security', label: 'Security', icon: 'bi bi-shield-check' }
];

const settings = ref({
  general: {
    companyName: 'Import Export CRM',
    email: 'info@importexportcrm.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business Street, New York, NY 10001',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD',
    language: 'en'
  },
  notifications: {
    email: true,
    sms: false,
    push: true,
    shipmentUpdates: true,
    paymentConfirmations: true,
    documentApprovals: true
  },
  payment: {
    stripe: {
      publishableKey: '',
      secretKey: '',
      enabled: true
    },
    paypal: {
      clientId: '',
      secret: '',
      enabled: false
    }
  },
  tax: {
    defaultRate: 10,
    enabled: true,
    taxId: 'TAX-123456789'
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordMinLength: 8,
    requireStrongPassword: true,
    loginAttemptsLimit: 5
  }
});

const saveSettings = () => {
  alert('Settings saved successfully!');
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.settings-management {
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

.settings-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 0.75rem 1.5rem;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #666;
}

.tab-btn:hover {
  background: #f8f9fa;
}

.tab-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.settings-content {
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

.row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.col-md-6 {
  grid-column: span 1;
}

.notification-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  margin-bottom: 1rem;
}

.notification-info h6 {
  margin: 0 0 0.25rem;
  font-weight: 600;
  color: #333;
}

.notification-info p {
  margin: 0;
  color: #666;
  font-size: 0.85rem;
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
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
  background-color: #667eea;
}

input:checked + .slider:before {
  transform: translateX(26px);
}

.btn {
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.btn-primary {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.btn-primary:hover {
  background: #5a67d8;
}

.me-2 {
  margin-right: 0.5rem;
}

.mb-4 {
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .row {
    grid-template-columns: 1fr;
  }

  .col-md-6 {
    grid-column: span 1;
  }

  .settings-tabs {
    flex-direction: column;
  }

  .tab-btn {
    width: 100%;
  }
}
</style>
