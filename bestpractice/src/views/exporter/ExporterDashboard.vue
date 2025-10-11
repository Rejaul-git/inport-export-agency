<template>
  <div class="exporter-dashboard">
    <!-- Welcome Header -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">Welcome back, {{ user?.name || 'Exporter' }}!</h1>
        <p class="welcome-subtitle">Here's an overview of your export activities and performance</p>
      </div>
      <div class="welcome-actions">
        <button class="btn btn-primary" @click="showNewExportModal = true">
          <i class="bi bi-plus-circle me-2"></i>New Export Order
        </button>
        <button class="btn btn-outline-primary">
          <i class="bi bi-download me-2"></i>Export Report
        </button>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);">
          <i class="bi bi-box-arrow-up"></i>
        </div>
        <div class="metric-info">
          <h3>{{ totalExports }}</h3>
          <p>Total Exports</p>
          <span class="metric-change positive">+18% from last month</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%);">
          <i class="bi bi-currency-dollar"></i>
        </div>
        <div class="metric-info">
          <h3>${{ totalValue.toLocaleString() }}</h3>
          <p>Total Value</p>
          <span class="metric-change positive">+12% from last month</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%);">
          <i class="bi bi-truck"></i>
        </div>
        <div class="metric-info">
          <h3>{{ activeShipments }}</h3>
          <p>Active Shipments</p>
          <span class="metric-change neutral">No change</span>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-icon" style="background: linear-gradient(135deg, #dc3545 0%, #e83e8c 100%);">
          <i class="bi bi-people"></i>
        </div>
        <div class="metric-info">
          <h3>{{ totalClients }}</h3>
          <p>Active Clients</p>
          <span class="metric-change positive">+5 new this month</span>
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="dashboard-grid">
      <!-- Export Trends Chart -->
      <div class="dashboard-card chart-section">
        <div class="card-header">
          <h5 class="card-title">Export Trends</h5>
          <div class="card-actions">
            <select class="form-select-sm" v-model="chartPeriod">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 3 months</option>
            </select>
          </div>
        </div>
        <div class="card-body">
          <LineChart :data="exportTrendsData" :height="300" />
        </div>
      </div>

      <!-- Top Export Destinations -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Top Export Destinations</h5>
          <button class="btn btn-sm btn-outline-primary">View All</button>
        </div>
        <div class="card-body">
          <CountryList :countries="topExportDestinations" />
        </div>
      </div>

      <!-- Recent Activities -->
      <div class="dashboard-card">
        <div class="card-header">
          <h5 class="card-title">Recent Export Activities</h5>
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
            <button class="quick-action-btn" @click="showNewExportModal = true">
              <div class="action-icon" style="background: #cce7ff; color: #0066cc;">
                <i class="bi bi-plus-circle"></i>
              </div>
              <span>New Export</span>
            </button>

            <button class="quick-action-btn" @click="viewShipments">
              <div class="action-icon" style="background: #d4edda; color: #155724;">
                <i class="bi bi-truck"></i>
              </div>
              <span>Track Shipments</span>
            </button>

            <button class="quick-action-btn" @click="viewOrders">
              <div class="action-icon" style="background: #e8f5e9; color: #388e3c;">
                <i class="bi bi-receipt"></i>
              </div>
              <span>Export Orders</span>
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

    <!-- New Export Modal -->
    <div v-if="showNewExportModal" class="modal-overlay" @click.self="showNewExportModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Create New Export Order</h3>
          <button class="close-btn" @click="showNewExportModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Product Name</label>
            <input type="text" class="form-control" v-model="newExport.productName" placeholder="Enter product name" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Destination Country</label>
                <select class="form-control" v-model="newExport.destinationCountry">
                  <option value="">Select destination</option>
                  <option value="usa">USA</option>
                  <option value="germany">Germany</option>
                  <option value="uk">United Kingdom</option>
                  <option value="france">France</option>
                  <option value="japan">Japan</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Client Name</label>
                <input type="text" class="form-control" v-model="newExport.clientName" placeholder="Enter client name" />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Quantity</label>
                <input type="number" class="form-control" v-model="newExport.quantity" placeholder="Enter quantity" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Value (USD)</label>
                <input type="number" class="form-control" v-model="newExport.value" placeholder="Enter value" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="newExport.description" rows="3" placeholder="Enter product description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showNewExportModal = false">Cancel</button>
          <button class="btn btn-primary" @click="submitExportOrder">Submit Order</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { user } from '@/stores/userStore';
import CountryList from '@/components/dashboard/CountryList.vue';
import ActivityTimeline from '@/components/dashboard/ActivityTimeline.vue';
import LineChart from '@/components/charts/LineChart.vue';

// Reactive data
const chartPeriod = ref('30d');
const showNewExportModal = ref(false);

const newExport = ref({
  productName: '',
  destinationCountry: '',
  clientName: '',
  quantity: '',
  value: '',
  description: ''
});

// Computed data
const totalExports = computed(() => 876);
const totalValue = computed(() => 3428000);
const activeShipments = computed(() => 34);
const totalClients = computed(() => 28);

// Chart data
const exportTrendsData = computed(() => {
  const periods = {
    '7d': [
      { label: 'Mon', value: 32 },
      { label: 'Tue', value: 28 },
      { label: 'Wed', value: 45 },
      { label: 'Thu', value: 38 },
      { label: 'Fri', value: 42 },
      { label: 'Sat', value: 35 },
      { label: 'Sun', value: 31 }
    ],
    '30d': [
      { label: 'Week 1', value: 245 },
      { label: 'Week 2', value: 289 },
      { label: 'Week 3', value: 267 },
      { label: 'Week 4', value: 312 }
    ],
    '90d': [
      { label: 'Jan', value: 890 },
      { label: 'Feb', value: 1020 },
      { label: 'Mar', value: 950 }
    ]
  };
  return periods[chartPeriod.value] || periods['30d'];
});

// Top export destinations data
const topExportDestinations = ref([
  { name: 'USA', flag: '🇺🇸', value: 35 },
  { name: 'Germany', flag: '🇩🇪', value: 22 },
  { name: 'United Kingdom', flag: '🇬🇧', value: 18 },
  { name: 'France', flag: '🇫🇷', value: 12 },
  { name: 'Japan', flag: '🇯🇵', value: 13 }
]);

// Recent activities
const recentActivities = ref([
  {
    id: 1,
    type: 'export',
    title: 'Shipment Delivered',
    description: 'Electronics export to USA has been delivered successfully',
    time: '1 hour ago',
    icon: 'bi-check-circle',
    color: '#28a745'
  },
  {
    id: 2,
    type: 'order',
    title: 'New Export Order',
    description: 'New order received from client in Germany for automotive parts',
    time: '3 hours ago',
    icon: 'bi-receipt',
    color: '#007bff'
  },
  {
    id: 3,
    type: 'shipment',
    title: 'Shipment In Transit',
    description: 'Textile export to UK is now in transit',
    time: '6 hours ago',
    icon: 'bi-truck',
    color: '#17a2b8'
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment Received',
    description: 'Payment received for machinery export to France',
    time: '1 day ago',
    icon: 'bi-credit-card',
    color: '#28a745'
  }
]);

// Notifications
const notifications = ref([
  {
    id: 1,
    type: 'success',
    title: 'Order Confirmed',
    message: 'New export order from USA client has been confirmed',
    time: '30 minutes ago',
    read: false,
    icon: 'bi-check-circle'
  },
  {
    id: 2,
    type: 'info',
    title: 'Shipping Update',
    message: 'Export shipment to Germany departed from port',
    time: '2 hours ago',
    read: false,
    icon: 'bi-info-circle'
  },
  {
    id: 3,
    type: 'warning',
    title: 'Documentation Required',
    message: 'Additional export documents needed for UK shipment',
    time: '4 hours ago',
    read: true,
    icon: 'bi-exclamation-triangle'
  }
]);

// Methods
const viewShipments = () => {
  // Navigate to shipments page
  console.log('Navigate to shipments');
};

const viewOrders = () => {
  // Navigate to orders page
  console.log('Navigate to orders');
};

const contactSupport = () => {
  // Open support chat/modal
  console.log('Contact support');
};

const submitExportOrder = () => {
  // Submit new export order
  console.log('Submit export order:', newExport.value);
  showNewExportModal.value = false;

  // Reset form
  newExport.value = {
    productName: '',
    destinationCountry: '',
    clientName: '',
    quantity: '',
    value: '',
    description: ''
  };
};

onMounted(() => {
  // Initialize dashboard data
  console.log('Exporter dashboard loaded');
});
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.exporter-dashboard {
  padding: 0;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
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
  border-color: #007bff;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 123, 255, 0.1);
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
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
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
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 123, 255, 0.4);
}

.btn-outline-primary {
  background: transparent;
  color: #007bff;
  border: 2px solid #007bff;
}

.btn-outline-primary:hover {
  background: #007bff;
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
