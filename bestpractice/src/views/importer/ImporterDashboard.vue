<template>
  <div class="importer-dashboard">
    <!-- Welcome Header -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">Welcome back, Importer!</h1>
        <p class="welcome-subtitle">Here's an overview of your import activities and performance</p>
      </div>
      <div class="welcome-actions">
        <button class="btn btn-primary" @click="showNewImportModal = true">
          <i class="bi bi-plus-circle me-2"></i>New Import Request
        </button>
        <button class="btn btn-outline-primary">
          <i class="bi bi-download me-2"></i>Export Report
        </button>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          <i class="bi bi-box-arrow-in-down"></i>
        </div>
        <div class="metric-info">
          <h3>{{ totalImports }}</h3>
          <p>Total Imports</p>
          <span class="metric-change positive">+12% from last month</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
          <i class="bi bi-currency-dollar"></i>
        </div>
        <div class="metric-info">
          <h3>${{ totalValue.toLocaleString() }}</h3>
          <p>Total Value</p>
          <span class="metric-change positive">+8% from last month</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
          <i class="bi bi-truck"></i>
        </div>
        <div class="metric-info">
          <h3>{{ pendingShipments }}</h3>
          <p>Pending Shipments</p>
          <span class="metric-change neutral">No change</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
          <i class="bi bi-check-circle"></i>
        </div>
        <div class="metric-info">
          <h3>{{ completedImports }}</h3>
          <p>Completed This Month</p>
          <span class="metric-change positive">+15% from last month</span>
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="dashboard-grid">
      <!-- Import Trends Chart -->
      <div class="dashboard-card chart-section">
        <div class="card-header">
          <h5 class="card-title">Import Trends</h5>
          <div class="card-actions">
            <select class="form-select-sm" v-model="chartPeriod">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 3 months</option>
            </select>
          </div>
        </div>
        <div class="card-body">
          <LineChart :data="importTrendsData" :height="300" />
        </div>
      </div>

      <!-- Top Import Countries -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Top Import Countries</h5>
          <button class="btn btn-sm btn-outline-primary">View All</button>
        </div>
        <div class="card-body">
          <CountryList :countries="topImportCountries" />
        </div>
      </div>

      <!-- Recent Activities -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Recent Import Activities</h5>
          <button class="btn btn-sm btn-outline-primary">View All</button>
        </div>
        <div class="card-body">
          <ActivityTimeline :activities="recentActivities" />
        </div>
      </div>

      <!-- Quick Actions & Notifications -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Quick Actions</h5>
        </div>
        <div class="card-body">
          <div class="quick-actions-grid">
            <button class="quick-action-btn" @click="showNewImportModal = true">
              <div class="action-icon" style="background: #e3f2fd; color: #1976d2;">
                <i class="bi bi-plus-circle"></i>
              </div>
              <span>New Import</span>
            </button>

            <button class="quick-action-btn" @click="viewShipments">
              <div class="action-icon" style="background: #f3e5f5; color: #7b1fa2;">
                <i class="bi bi-truck"></i>
              </div>
              <span>Track Shipments</span>
            </button>

            <button class="quick-action-btn" @click="viewDocuments">
              <div class="action-icon" style="background: #e8f5e9; color: #388e3c;">
                <i class="bi bi-file-earmark"></i>
              </div>
              <span>Documents</span>
            </button>

            <button class="quick-action-btn" @click="contactSupport">
              <div class="action-icon" style="background: #fff3cd; color: #856404;">
                <i class="bi bi-headset"></i>
              </div>
              <span>Support</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Notifications -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Notifications</h5>
          <button class="btn btn-sm btn-outline-primary">Mark All Read</button>
        </div>
        <div class="card-body">
          <div class="notifications-list">
            <div v-for="notification in notifications" :key="notification.id" class="notification-item" :class="{ unread: !notification.read }">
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
    </div>

    <!-- New Import Modal -->
    <div v-if="showNewImportModal" class="modal-overlay" @click.self="showNewImportModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Create New Import Request</h3>
          <button class="close-btn" @click="showNewImportModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Product Name</label>
                <input type="text" class="form-control" v-model="newImport.productName" placeholder="Enter product name" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Origin Country</label>
                <select class="form-control" v-model="newImport.originCountry">
                  <option value="">Select country</option>
                  <option value="china">China</option>
                  <option value="india">India</option>
                  <option value="usa">USA</option>
                  <option value="germany">Germany</option>
                  <option value="japan">Japan</option>
                </select>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Quantity</label>
                <input type="number" class="form-control" v-model="newImport.quantity" placeholder="Enter quantity" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Value (USD)</label>
                <input type="number" class="form-control" v-model="newImport.value" placeholder="Enter value" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="newImport.description" rows="3" placeholder="Enter product description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showNewImportModal = false">Cancel</button>
          <button class="btn btn-primary" @click="submitImportRequest">Submit Request</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import CountryList from '@/components/dashboard/CountryList.vue';
import ActivityTimeline from '@/components/dashboard/ActivityTimeline.vue';
import LineChart from '@/components/charts/LineChart.vue';

// Reactive data
const chartPeriod = ref('30d');
const showNewImportModal = ref(false);

const newImport = ref({
  productName: '',
  originCountry: '',
  quantity: '',
  value: '',
  description: ''
});

// Computed data
const totalImports = computed(() => 1247);
const totalValue = computed(() => 2847500);
const pendingShipments = computed(() => 23);
const completedImports = computed(() => 89);

// Chart data
const importTrendsData = computed(() => {
  const periods = {
    '7d': [
      { label: 'Mon', value: 45 },
      { label: 'Tue', value: 52 },
      { label: 'Wed', value: 38 },
      { label: 'Thu', value: 61 },
      { label: 'Fri', value: 55 },
      { label: 'Sat', value: 42 },
      { label: 'Sun', value: 48 }
    ],
    '30d': [
      { label: 'Week 1', value: 320 },
      { label: 'Week 2', value: 285 },
      { label: 'Week 3', value: 410 },
      { label: 'Week 4', value: 395 }
    ],
    '90d': [
      { label: 'Jan', value: 1200 },
      { label: 'Feb', value: 1350 },
      { label: 'Mar', value: 1180 }
    ]
  };
  return periods[chartPeriod.value] || periods['30d'];
});

// Top import countries data
const topImportCountries = ref([
  { name: 'China', flag: '🇨🇳', value: 45 },
  { name: 'India', flag: '🇮🇳', value: 23 },
  { name: 'USA', flag: '🇺🇸', value: 18 },
  { name: 'Germany', flag: '🇩🇪', value: 8 },
  { name: 'Japan', flag: '🇯🇵', value: 6 }
]);

// Recent activities
const recentActivities = ref([
  {
    id: 1,
    type: 'import',
    title: 'Shipment Delivered',
    description: 'Electronics shipment from China has been delivered',
    time: '2 hours ago',
    icon: 'bi-check-circle',
    color: '#28a745'
  },
  {
    id: 2,
    type: 'shipment',
    title: 'Shipment In Transit',
    description: 'Textile import from India is now in transit',
    time: '4 hours ago',
    icon: 'bi-truck',
    color: '#007bff'
  },
  {
    id: 3,
    type: 'document',
    title: 'Document Approved',
    description: 'Import documents for automotive parts approved',
    time: '1 day ago',
    icon: 'bi-file-earmark-check',
    color: '#17a2b8'
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment Processed',
    description: 'Payment for machinery import completed',
    time: '2 days ago',
    icon: 'bi-credit-card',
    color: '#28a745'
  }
]);

// Notifications
const notifications = ref([
  {
    id: 1,
    type: 'warning',
    title: 'Customs Delay',
    message: 'Shipment from India experiencing customs delay',
    time: '1 hour ago',
    read: false,
    icon: 'bi-exclamation-triangle'
  },
  {
    id: 2,
    type: 'info',
    title: 'New Regulation',
    message: 'Updated import regulations for electronics',
    time: '3 hours ago',
    read: false,
    icon: 'bi-info-circle'
  },
  {
    id: 3,
    type: 'success',
    title: 'Shipment Update',
    message: 'Your automotive parts shipment has cleared customs',
    time: '1 day ago',
    read: true,
    icon: 'bi-check-circle'
  }
]);

// Methods
const viewShipments = () => {
  // Navigate to shipments page
  console.log('Navigate to shipments');
};

const viewDocuments = () => {
  // Navigate to documents page
  console.log('Navigate to documents');
};

const contactSupport = () => {
  // Open support chat/modal
  console.log('Contact support');
};

const submitImportRequest = () => {
  // Submit new import request
  console.log('Submit import request:', newImport.value);
  showNewImportModal.value = false;

  // Reset form
  newImport.value = {
    productName: '',
    originCountry: '',
    quantity: '',
    value: '',
    description: ''
  };
};

onMounted(() => {
  // Initialize dashboard data
  console.log('Importer dashboard loaded');
});
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.importer-dashboard {
  padding: 0;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  color: white;
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
}

.welcome-subtitle {
  margin: 0.5rem 0 0;
  opacity: 0.9;
}

.welcome-actions {
  display: flex;
  gap: 1rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.metric-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.metric-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.metric-info h3 {
  font-size: 2rem;
  font-weight: 800;
  margin: 0;
  color: #333;
}

.metric-info p {
  margin: 0.25rem 0 0.5rem;
  color: #666;
  font-size: 0.9rem;
}

.metric-change {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
}

.metric-change.positive {
  background: #d4edda;
  color: #155724;
}

.metric-change.negative {
  background: #f8d7da;
  color: #721c24;
}

.metric-change.neutral {
  background: #fff3cd;
  color: #856404;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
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

.chart-section {
  grid-row: span 2;
}

.quick-actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.quick-action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem;
  border: 2px solid #f0f0f0;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  color: inherit;
}

.quick-action-btn:hover {
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
}

.action-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.quick-action-btn span {
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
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
  border-left: 4px solid #667eea;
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

.notification-warning {
  background: #fff3cd;
  color: #856404;
}

.notification-info {
  background: #cce7ff;
  color: #0066cc;
}

.notification-success {
  background: #d4edda;
  color: #155724;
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

.form-control, .form-select-sm {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
}

.form-control:focus, .form-select-sm:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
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

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.btn-outline-primary {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-outline-primary:hover {
  background: #667eea;
  color: white;
}

.btn-outline-secondary {
  background: transparent;
  color: #6c757d;
  border: 1px solid #dee2e6;
}

.btn-outline-secondary:hover {
  background: #f8f9fa;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
}

.me-2 {
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .welcome-section {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  .welcome-actions {
    justify-content: center;
  }

  .metrics-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .row {
    grid-template-columns: 1fr;
  }

  .quick-actions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
