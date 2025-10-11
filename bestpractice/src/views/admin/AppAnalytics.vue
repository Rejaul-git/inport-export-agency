<template>
  <div class="analytics">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Analytics</h1>
        <p class="page-subtitle">Detailed data analysis and business insights</p>
      </div>
      <div class="header-actions">
        <select class="form-select" v-model="dateRange">
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
          <option value="custom">Custom Range</option>
        </select>
        <button class="btn btn-primary"><i class="bi bi-download me-2"></i>Export Report</button>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="metrics-grid">
      <div class="metric-card" v-for="metric in keyMetrics" :key="metric.label">
        <div class="metric-header">
          <span class="metric-label">{{ metric.label }}</span>
          <i :class="metric.icon" :style="{ color: metric.color }"></i>
        </div>
        <h2 class="metric-value">{{ metric.value }}</h2>
        <div class="metric-change" :class="metric.change > 0 ? 'positive' : 'negative'">
          <i :class="metric.change > 0 ? 'bi bi-arrow-up' : 'bi bi-arrow-down'"></i>
          <span>{{ Math.abs(metric.change) }}% vs last period</span>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="row g-4 mb-4">
      <!-- Revenue Trend -->
      <div class="col-lg-8">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Revenue Trend Analysis</h5>
            <div class="chart-controls">
              <button
                class="btn btn-sm"
                :class="{ active: revenueType === 'line' }"
                @click="revenueType = 'line'"
              >
                <i class="bi bi-graph-up"></i>
              </button>
              <button
                class="btn btn-sm"
                :class="{ active: revenueType === 'bar' }"
                @click="revenueType = 'bar'"
              >
                <i class="bi bi-bar-chart"></i>
              </button>
            </div>
          </div>
          <div class="card-body">
            <canvas ref="revenueChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Shipment Distribution -->
      <div class="col-lg-4">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Shipment Status</h5>
          </div>
          <div class="card-body">
            <canvas ref="shipmentPieChart"></canvas>
          </div>
        </div>
      </div>
    </div>

    <!-- Country-wise Analysis -->
    <div class="row g-4 mb-4">
      <div class="col-lg-6">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Country-wise Import Analysis</h5>
          </div>
          <div class="card-body">
            <canvas ref="importCountryChart"></canvas>
          </div>
        </div>
      </div>

      <div class="col-lg-6">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Country-wise Export Analysis</h5>
          </div>
          <div class="card-body">
            <canvas ref="exportCountryChart"></canvas>
          </div>
        </div>
      </div>
    </div>

    <!-- Product Performance -->
    <div class="row g-4 mb-4">
      <div class="col-lg-12">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Product Category Performance</h5>
          </div>
          <div class="card-body">
            <canvas ref="productChart"></canvas>
          </div>
        </div>
      </div>
    </div>

    <!-- User Activity & Growth -->
    <div class="row g-4 mb-4">
      <div class="col-lg-8">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">User Activity Statistics</h5>
          </div>
          <div class="card-body">
            <canvas ref="userActivityChart"></canvas>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Monthly Growth</h5>
          </div>
          <div class="card-body">
            <div class="growth-stats">
              <div class="growth-item" v-for="stat in growthStats" :key="stat.label">
                <div class="growth-label">{{ stat.label }}</div>
                <div class="growth-value" :style="{ color: stat.color }">
                  {{ stat.value }}%
                  <i :class="stat.value > 0 ? 'bi bi-arrow-up' : 'bi bi-arrow-down'"></i>
                </div>
                <div class="growth-bar">
                  <div
                    class="bar-fill"
                    :style="{ width: Math.abs(stat.value) + '%', background: stat.color }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Revenue vs Expense -->
    <div class="row g-4">
      <div class="col-lg-12">
        <div class="dashboard-card">
          <div class="card-header">
            <h5 class="card-title">Revenue vs Expense Analysis</h5>
          </div>
          <div class="card-body">
            <canvas ref="revenueExpenseChart"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const dateRange = ref("month");
const revenueType = ref("line");

const revenueChart = ref(null);
const shipmentPieChart = ref(null);
const importCountryChart = ref(null);
const exportCountryChart = ref(null);
const productChart = ref(null);
const userActivityChart = ref(null);
const revenueExpenseChart = ref(null);

const keyMetrics = [
  {
    label: "Total Revenue",
    value: "$1,245,789",
    change: 15.3,
    icon: "bi bi-cash-stack",
    color: "#667eea",
  },
  {
    label: "Total Shipments",
    value: "3,456",
    change: 12.5,
    icon: "bi bi-box-seam",
    color: "#f093fb",
  },
  {
    label: "Active Users",
    value: "5,420",
    change: 8.2,
    icon: "bi bi-people",
    color: "#4facfe",
  },
  {
    label: "Completion Rate",
    value: "94.5%",
    change: 3.1,
    icon: "bi bi-check-circle",
    color: "#43e97b",
  },
];

const growthStats = [
  { label: "Revenue Growth", value: 15.3, color: "#667eea" },
  { label: "User Growth", value: 8.2, color: "#f093fb" },
  { label: "Shipment Growth", value: 12.5, color: "#4facfe" },
  { label: "Profit Margin", value: 23.8, color: "#43e97b" },
];

const initCharts = () => {
  // Revenue Trend Chart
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
            data: [
              65000, 72000, 68000, 85000, 92000, 105000, 98000, 115000, 125000, 135000, 142000,
              155000,
            ],
            borderColor: "#667eea",
            backgroundColor: "rgba(102, 126, 234, 0.1)",
            tension: 0.4,
            fill: true,
          },
          {
            label: "Target",
            data: [
              60000, 70000, 75000, 80000, 90000, 100000, 105000, 110000, 120000, 130000, 140000,
              150000,
            ],
            borderColor: "#43e97b",
            backgroundColor: "rgba(67, 233, 123, 0.1)",
            tension: 0.4,
            fill: true,
            borderDash: [5, 5],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: "top" },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (value) {
                return "$" + value / 1000 + "K";
              },
            },
          },
        },
      },
    });
  }

  // Shipment Pie Chart
  if (shipmentPieChart.value) {
    const ctx = shipmentPieChart.value.getContext("2d");
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Delivered", "In Transit", "Pending", "Cancelled"],
        datasets: [
          {
            data: [65, 20, 10, 5],
            backgroundColor: ["#28a745", "#17a2b8", "#ffc107", "#dc3545"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom" },
        },
      },
    });
  }

  // Import Country Chart
  if (importCountryChart.value) {
    const ctx = importCountryChart.value.getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["USA", "China", "Germany", "UK", "India", "Japan"],
        datasets: [
          {
            label: "Import Value ($K)",
            data: [145, 128, 98, 87, 76, 65],
            backgroundColor: "#667eea",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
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

  // Export Country Chart
  if (exportCountryChart.value) {
    const ctx = exportCountryChart.value.getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["USA", "China", "Germany", "UK", "India", "Japan"],
        datasets: [
          {
            label: "Export Value ($K)",
            data: [165, 142, 115, 95, 82, 72],
            backgroundColor: "#f093fb",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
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

  // Product Performance Chart
  if (productChart.value) {
    const ctx = productChart.value.getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: [
          "Electronics",
          "Textiles",
          "Machinery",
          "Chemicals",
          "Food Products",
          "Automotive",
        ],
        datasets: [
          {
            label: "Sales Volume",
            data: [450, 380, 320, 280, 250, 220],
            backgroundColor: ["#667eea", "#f093fb", "#4facfe", "#43e97b", "#ffc107", "#17a2b8"],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        plugins: {
          legend: { display: false },
        },
      },
    });
  }

  // User Activity Chart
  if (userActivityChart.value) {
    const ctx = userActivityChart.value.getContext("2d");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        datasets: [
          {
            label: "Importers",
            data: [120, 145, 160, 180],
            borderColor: "#667eea",
            backgroundColor: "rgba(102, 126, 234, 0.1)",
            tension: 0.4,
            fill: true,
          },
          {
            label: "Exporters",
            data: [95, 110, 125, 145],
            borderColor: "#f093fb",
            backgroundColor: "rgba(240, 147, 251, 0.1)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: "top" },
        },
      },
    });
  }

  // Revenue vs Expense Chart
  if (revenueExpenseChart.value) {
    const ctx = revenueExpenseChart.value.getContext("2d");
    new Chart(ctx, {
      type: "bar",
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
            data: [65, 72, 68, 85, 92, 105, 98, 115, 125, 135, 142, 155],
            backgroundColor: "#43e97b",
          },
          {
            label: "Expense",
            data: [45, 52, 48, 62, 68, 75, 72, 85, 88, 92, 98, 105],
            backgroundColor: "#dc3545",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: "top" },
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
};

onMounted(() => {
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js";
  script.onload = () => {
    setTimeout(initCharts, 100);
  };
  document.head.appendChild(script);
});
</script>

<style scoped>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");

.analytics {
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

.header-actions {
  display: flex;
  gap: 1rem;
}

.form-select {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.metric-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.metric-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.metric-label {
  color: #666;
  font-size: 0.9rem;
}

.metric-header i {
  font-size: 1.5rem;
}

.metric-value {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0 0 0.5rem;
}

.metric-change {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.metric-change.positive {
  color: #28a745;
}

.metric-change.negative {
  color: #dc3545;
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

.chart-controls {
  display: flex;
  gap: 0.5rem;
}

.chart-controls .btn {
  padding: 0.5rem 1rem;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
}

.chart-controls .btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.card-body {
  padding: 1.5rem;
}

.card-body canvas {
  height: 300px !important;
}

.growth-stats {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.growth-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 10px;
}

.growth-label {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.growth-value {
  font-size: 1.5rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.growth-bar {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  transition: width 0.3s ease;
}

@media (max-width: 991.98px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
  }
}
</style>
