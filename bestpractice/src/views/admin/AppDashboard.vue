<template>
  <div class="dashboard">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">
          Welcome back, {{ user?.name || "Admin" }}! Here's what's happening today.
        </p>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline-primary">
          <i class="bi bi-download me-2"></i>Export Report
        </button>
        <button class="btn btn-primary"><i class="bi bi-plus-circle me-2"></i>New Shipment</button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card" v-for="(stat, index) in stats" :key="index">
        <div class="stat-icon" :style="{ background: stat.gradient }">
          <i :class="stat.icon"></i>
        </div>
        <div class="stat-details">
          <h3 class="stat-value">{{ stat.value }}</h3>
          <p class="stat-label">{{ stat.label }}</p>
          <div class="stat-trend" :class="stat.trend > 0 ? 'positive' : 'negative'">
            <i :class="stat.trend > 0 ? 'bi bi-arrow-up' : 'bi bi-arrow-down'"></i>
            <span>{{ Math.abs(stat.trend) }}% from last month</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="row g-4 mb-4">
      <!-- Revenue Chart -->
      <div class="col-lg-8">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Revenue Overview</h5>
            <div class="card-actions">
              <select class="form-select form-select-sm" v-model="revenueFilter">
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
          <div class="card-body">
            <canvas ref="revenueChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Shipment Status -->
      <div class="col-lg-4">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Shipment Status</h5>
          </div>
          <div class="card-body">
            <canvas ref="shipmentChart"></canvas>
            <div class="shipment-legend">
              <div class="legend-item" v-for="status in shipmentStatus" :key="status.label">
                <span class="legend-color" :style="{ background: status.color }"></span>
                <span class="legend-label">{{ status.label }}</span>
                <span class="legend-value">{{ status.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Activities & Top Countries -->
    <div class="row g-4 mb-4">
      <!-- Recent Activities -->
      <div class="col-lg-6">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Recent Activities</h5>
            <router-link to="/admin/logs" class="text-primary">View All</router-link>
          </div>
          <div class="card-body p-0">
            <div class="activity-list">
              <div class="activity-item" v-for="activity in recentActivities" :key="activity.id">
                <div class="activity-icon" :style="{ background: activity.color }">
                  <i :class="activity.icon"></i>
                </div>
                <div class="activity-details">
                  <p class="activity-text">{{ activity.text }}</p>
                  <small class="activity-time">{{ activity.time }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Countries -->
      <div class="col-lg-6">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Top Export Countries</h5>
            <select class="form-select form-select-sm" v-model="countryFilter">
              <option value="export">Export</option>
              <option value="import">Import</option>
            </select>
          </div>
          <div class="card-body">
            <div class="country-list">
              <div class="country-item" v-for="country in topCountries" :key="country.name">
                <div class="country-info">
                  <span class="country-flag">{{ country.flag }}</span>
                  <span class="country-name">{{ country.name }}</span>
                </div>
                <div class="country-stats">
                  <span class="country-value">${{ country.value }}K</span>
                  <div class="country-progress">
                    <div
                      class="progress-bar"
                      :style="{ width: country.percentage + '%', background: country.color }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Shipments & Quick Stats -->
    <div class="row g-4">
      <!-- Recent Shipments -->
      <div class="col-lg-8">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Recent Shipments</h5>
            <router-link to="/admin/shipments" class="text-primary">View All</router-link>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover">
                <thead>
                  <tr>
                    <th>Shipment ID</th>
                    <th>Importer</th>
                    <th>Destination</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="shipment in recentShipments" :key="shipment.id">
                    <td>
                      <strong>{{ shipment.id }}</strong>
                    </td>
                    <td>
                      <div class="user-info">
                        <div class="user-avatar-sm">{{ shipment.importer.charAt(0) }}</div>
                        <span>{{ shipment.importer }}</span>
                      </div>
                    </td>
                    <td>{{ shipment.destination }}</td>
                    <td>
                      <span class="badge" :class="getStatusClass(shipment.status)">
                        {{ shipment.status }}
                      </span>
                    </td>
                    <td>{{ shipment.date }}</td>
                    <td>
                      <button class="btn btn-sm btn-outline-primary">
                        <i class="bi bi-eye"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Stats & Notifications -->
      <div class="col-lg-4">
        <!-- User Distribution -->
        <div class="dashboard-card mb-4">
          <div class="card-header">
            <h5 class="card-title">User Distribution</h5>
          </div>
          <div class="card-body">
            <div class="user-distribution">
              <div class="distribution-item">
                <div class="distribution-icon importers">
                  <i class="bi bi-box-arrow-in-down"></i>
                </div>
                <div class="distribution-details">
                  <span class="distribution-label">Importers</span>
                  <strong class="distribution-value">{{ userDistribution.importers }}</strong>
                </div>
              </div>
              <div class="distribution-item">
                <div class="distribution-icon exporters">
                  <i class="bi bi-box-arrow-up"></i>
                </div>
                <div class="distribution-details">
                  <span class="distribution-label">Exporters</span>
                  <strong class="distribution-value">{{ userDistribution.exporters }}</strong>
                </div>
              </div>
              <div class="distribution-item">
                <div class="distribution-icon admins">
                  <i class="bi bi-shield-check"></i>
                </div>
                <div class="distribution-details">
                  <span class="distribution-label">Admins</span>
                  <strong class="distribution-value">{{ userDistribution.admins }}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Pending Actions -->
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Pending Actions</h5>
          </div>
          <div class="card-body">
            <div class="pending-actions">
              <div class="pending-item" v-for="action in pendingActions" :key="action.label">
                <div class="pending-info">
                  <i :class="action.icon"></i>
                  <span>{{ action.label }}</span>
                </div>
                <span class="pending-badge">{{ action.count }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { user } from "../../stores/userStore";

const revenueFilter = ref("month");
const countryFilter = ref("export");
const revenueChart = ref(null);
const shipmentChart = ref(null);

const stats = [
  {
    icon: "bi bi-box-seam",
    label: "Total Shipments",
    value: "1,247",
    trend: 12.5,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    icon: "bi bi-people",
    label: "Active Users",
    value: "5,420",
    trend: 8.2,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    icon: "bi bi-cash-stack",
    label: "Total Revenue",
    value: "$284.5K",
    trend: 15.3,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    icon: "bi bi-graph-up",
    label: "Growth Rate",
    value: "23.8%",
    trend: 5.1,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
];

const shipmentStatus = [
  { label: "Pending", value: 45, color: "#ffc107" },
  { label: "In Transit", value: 120, color: "#17a2b8" },
  { label: "Delivered", value: 280, color: "#28a745" },
  { label: "Cancelled", value: 15, color: "#dc3545" },
];

const recentActivities = [
  {
    id: 1,
    icon: "bi bi-box-seam",
    text: "New shipment #SHP-2547 created by John Doe",
    time: "5 minutes ago",
    color: "rgba(102, 126, 234, 0.1)",
  },
  {
    id: 2,
    icon: "bi bi-person-plus",
    text: "New user Sarah Williams registered as Importer",
    time: "15 minutes ago",
    color: "rgba(40, 167, 69, 0.1)",
  },
  {
    id: 3,
    icon: "bi bi-check-circle",
    text: "Shipment #SHP-2540 marked as delivered",
    time: "1 hour ago",
    color: "rgba(23, 162, 184, 0.1)",
  },
  {
    id: 4,
    icon: "bi bi-file-earmark-check",
    text: "Document approved for shipment #SHP-2538",
    time: "2 hours ago",
    color: "rgba(255, 193, 7, 0.1)",
  },
  {
    id: 5,
    icon: "bi bi-credit-card",
    text: "Payment received for invoice #INV-1234",
    time: "3 hours ago",
    color: "rgba(32, 201, 151, 0.1)",
  },
];

const topCountries = [
  { name: "United States", flag: "🇺🇸", value: 145.2, percentage: 95, color: "#667eea" },
  { name: "China", flag: "🇨🇳", value: 128.5, percentage: 85, color: "#764ba2" },
  { name: "United Kingdom", flag: "🇬🇧", value: 98.3, percentage: 65, color: "#f093fb" },
  { name: "Germany", flag: "🇩🇪", value: 87.6, percentage: 58, color: "#4facfe" },
  { name: "India", flag: "🇮🇳", value: 76.4, percentage: 50, color: "#43e97b" },
];

const recentShipments = [
  {
    id: "SHP-2547",
    importer: "John Anderson",
    destination: "New York, USA",
    status: "In Transit",
    date: "2025-10-08",
  },
  {
    id: "SHP-2546",
    importer: "Sarah Williams",
    destination: "London, UK",
    status: "Pending",
    date: "2025-10-08",
  },
  {
    id: "SHP-2545",
    importer: "Michael Chen",
    destination: "Shanghai, China",
    status: "Delivered",
    date: "2025-10-07",
  },
  {
    id: "SHP-2544",
    importer: "Emma Johnson",
    destination: "Berlin, Germany",
    status: "In Transit",
    date: "2025-10-07",
  },
  {
    id: "SHP-2543",
    importer: "David Brown",
    destination: "Mumbai, India",
    status: "Pending",
    date: "2025-10-06",
  },
];

const userDistribution = {
  importers: 2840,
  exporters: 2380,
  admins: 200,
};

const pendingActions = [
  { icon: "bi bi-clock-history", label: "Pending Approvals", count: 12 },
  { icon: "bi bi-file-earmark-text", label: "Documents to Review", count: 8 },
  { icon: "bi bi-exclamation-triangle", label: "Delayed Shipments", count: 5 },
  { icon: "bi bi-credit-card", label: "Pending Payments", count: 15 },
];

const getStatusClass = (status) => {
  const classes = {
    Pending: "badge-warning",
    "In Transit": "badge-info",
    Delivered: "badge-success",
    Cancelled: "badge-danger",
  };
  return classes[status] || "badge-secondary";
};

const initCharts = () => {
  // Revenue Chart
  if (revenueChart.value) {
    const ctx = revenueChart.value.getContext("2d");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        datasets: [
          {
            label: "Revenue",
            data: [45, 52, 48, 62, 58, 75, 72, 85, 88, 92, 98, 105],
            borderColor: "#667eea",
            backgroundColor: "rgba(102, 126, 234, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                return "$" + value + "K";
              },
            },
          },
        },
      },
    });
  }

  // Shipment Chart
  if (shipmentChart.value) {
    const ctx = shipmentChart.value.getContext("2d");
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Pending", "In Transit", "Delivered", "Cancelled"],
        datasets: [
          {
            data: [45, 120, 280, 15],
            backgroundColor: ["#ffc107", "#17a2b8", "#28a745", "#dc3545"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    });
  }
};

onMounted(() => {
  // Load Chart.js
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js";
  script.onload = () => {
    setTimeout(initCharts, 100);
  };
  document.head.appendChild(script);
});
</script>

<style scoped>
.dashboard {
  padding: 0;
}

/* Page Header */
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

.header-actions {
  display: flex;
  gap: 1rem;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 70px;
  height: 70px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  flex-shrink: 0;
}

.stat-details {
  flex: 1;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0 0 0.25rem;
}

.stat-label {
  color: #666;
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.stat-trend.positive {
  color: #28a745;
}

.stat-trend.negative {
  color: #dc3545;
}

/* Dashboard Card */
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

.card-actions {
  display: flex;
  gap: 1rem;
}

.form-select-sm {
  padding: 0.375rem 2rem 0.375rem 0.75rem;
  font-size: 0.875rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.card-body {
  padding: 1.5rem;
}

.card-body canvas {
  height: 300px !important;
}

/* Shipment Legend */
.shipment-legend {
  margin-top: 1.5rem;
}

.legend-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.legend-item:last-child {
  border-bottom: none;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 0.75rem;
}

.legend-label {
  flex: 1;
  color: #666;
}

.legend-value {
  font-weight: 700;
  color: #333;
}

/* Activity List */
.activity-list {
  max-height: 400px;
  overflow-y: auto;
}

.activity-item {
  display: flex;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s ease;
}

.activity-item:hover {
  background: #f8f9fa;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.activity-details {
  flex: 1;
}

.activity-text {
  margin: 0 0 0.25rem;
  color: #333;
  font-size: 0.9rem;
}

.activity-time {
  color: #999;
  font-size: 0.8rem;
}

/* Country List */
.country-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.country-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.country-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.country-flag {
  font-size: 1.5rem;
}

.country-name {
  font-weight: 600;
  color: #333;
}

.country-stats {
  text-align: right;
  flex: 1;
}

.country-value {
  display: block;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
}

.country-progress {
  width: 150px;
  height: 6px;
  background: #f0f0f0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  transition: width 0.3s ease;
}

/* Table */
.table {
  margin: 0;
}

.table thead th {
  border-bottom: 2px solid #f0f0f0;
  color: #666;
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  padding: 1rem;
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

.user-avatar-sm {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
}

.badge {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.badge-warning {
  background: #fff3cd;
  color: #856404;
}

.badge-info {
  background: #d1ecf1;
  color: #0c5460;
}

.badge-success {
  background: #d4edda;
  color: #155724;
}

.badge-danger {
  background: #f8d7da;
  color: #721c24;
}

/* User Distribution */
.user-distribution {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.distribution-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
}

.distribution-icon {
  width: 50px;
  height: 50px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.distribution-icon.importers {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.distribution-icon.exporters {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.distribution-icon.admins {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.distribution-details {
  flex: 1;
}

.distribution-label {
  display: block;
  color: #666;
  font-size: 0.9rem;
}

.distribution-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 800;
  color: #333;
}

/* Pending Actions */
.pending-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pending-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.875rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.pending-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.pending-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #666;
}

.pending-info i {
  font-size: 1.1rem;
}

.pending-badge {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.85rem;
}

/* Responsive */
@media (max-width: 991.98px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .header-actions {
    width: 100%;
  }

  .header-actions button {
    flex: 1;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .table-responsive {
    overflow-x: auto;
  }
}

/* Bootstrap Icons */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");
</style>
