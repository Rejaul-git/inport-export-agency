<template>
  <div class="reports-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Reports</h1>
        <p class="page-subtitle">Generate and download business reports</p>
      </div>
    </div>

    <!-- Report Types Grid -->
    <div class="reports-grid">
      <div v-for="report in reportTypes" :key="report.id" class="report-card">
        <div class="report-icon" :style="{ background: report.color }">
          <i :class="report.icon"></i>
        </div>
        <div class="report-info">
          <h3>{{ report.title }}</h3>
          <p>{{ report.description }}</p>
        </div>
        <div class="report-actions">
          <button class="btn btn-outline-primary btn-sm" @click="configureReport(report)">
            <i class="bi bi-gear me-2"></i>Configure
          </button>
          <button class="btn btn-primary btn-sm" @click="generateReport(report)">
            <i class="bi bi-download me-2"></i>Generate
          </button>
        </div>
      </div>
    </div>

    <!-- Recent Reports -->
    <div class="dashboard-card mt-4">
      <div class="card-header">
        <h5 class="card-title">Recent Reports</h5>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Date Range</th>
                <th>Generated</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="report in recentReports" :key="report.id">
                <td><strong>{{ report.name }}</strong></td>
                <td>{{ report.type }}</td>
                <td>{{ report.dateRange }}</td>
                <td>{{ formatDate(report.generatedAt) }}</td>
                <td>
                  <span class="status-badge" :class="'status-' + report.status">
                    {{ report.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="Download PDF" @click="downloadPDF(report)">
                      <i class="bi bi-file-pdf"></i>
                    </button>
                    <button class="btn-icon" title="Download Excel" @click="downloadExcel(report)">
                      <i class="bi bi-file-excel"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete" @click="deleteReport(report)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Configure Report Modal -->
    <div v-if="showConfigModal" class="modal-overlay" @click.self="showConfigModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Configure Report: {{ selectedReport?.title }}</h3>
          <button class="close-btn" @click="showConfigModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Date Range <span class="text-danger">*</span></label>
            <select class="form-control" v-model="reportConfig.dateRange">
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last-7-days">Last 7 Days</option>
              <option value="last-30-days">Last 30 Days</option>
              <option value="this-month">This Month</option>
              <option value="last-month">Last Month</option>
              <option value="this-year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          <div v-if="reportConfig.dateRange === 'custom'" class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Start Date</label>
                <input type="date" class="form-control" v-model="reportConfig.startDate" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>End Date</label>
                <input type="date" class="form-control" v-model="reportConfig.endDate" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Export Format</label>
            <div class="format-options">
              <label class="format-option">
                <input type="radio" v-model="reportConfig.format" value="pdf" />
                <span><i class="bi bi-file-pdf"></i> PDF</span>
              </label>
              <label class="format-option">
                <input type="radio" v-model="reportConfig.format" value="excel" />
                <span><i class="bi bi-file-excel"></i> Excel</span>
              </label>
              <label class="format-option">
                <input type="radio" v-model="reportConfig.format" value="csv" />
                <span><i class="bi bi-filetype-csv"></i> CSV</span>
              </label>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showConfigModal = false">Cancel</button>
          <button class="btn btn-primary" @click="generateConfiguredReport">
            <i class="bi bi-download me-2"></i>Generate Report
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const showConfigModal = ref(false);
const selectedReport = ref(null);
const reportConfig = ref({
  dateRange: 'last-30-days',
  startDate: '',
  endDate: '',
  format: 'pdf'
});

const reportTypes = [
  { id: 1, title: 'Revenue Report', description: 'Monthly and yearly revenue analysis', icon: 'bi bi-graph-up', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 2, title: 'Shipment Summary', description: 'Detailed shipment statistics and trends', icon: 'bi bi-box-seam', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: 3, title: 'User Activity', description: 'User engagement and activity metrics', icon: 'bi bi-people', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 4, title: 'Country-wise Trade', description: 'Import/export by country analysis', icon: 'bi bi-globe', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { id: 5, title: 'Product Performance', description: 'Top performing products and categories', icon: 'bi bi-bar-chart', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 6, title: 'Payment Transactions', description: 'Payment history and transaction details', icon: 'bi bi-credit-card', color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }
];

const recentReports = ref([
  { id: 1, name: 'Monthly Revenue Report - November 2023', type: 'Revenue', dateRange: 'Nov 1 - Nov 30, 2023', generatedAt: '2023-12-01T10:30:00Z', status: 'ready' },
  { id: 2, name: 'Shipment Summary Q4 2023', type: 'Shipment', dateRange: 'Oct 1 - Dec 31, 2023', generatedAt: '2023-11-28T14:20:00Z', status: 'ready' },
  { id: 3, name: 'User Activity Report - Last 30 Days', type: 'User Activity', dateRange: 'Nov 1 - Nov 30, 2023', generatedAt: '2023-11-25T09:15:00Z', status: 'ready' },
  { id: 4, name: 'Country-wise Trade Analysis 2023', type: 'Trade', dateRange: 'Jan 1 - Dec 31, 2023', generatedAt: '2023-11-20T16:45:00Z', status: 'ready' }
]);

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const configureReport = (report) => {
  selectedReport.value = report;
  showConfigModal.value = true;
};

const generateReport = (report) => {
  alert('Generating report: ' + report.title);
};

const generateConfiguredReport = () => {
  alert('Generating configured report...');
  showConfigModal.value = false;
};

const downloadPDF = (report) => {
  alert('Download PDF: ' + report.name);
};

const downloadExcel = (report) => {
  alert('Download Excel: ' + report.name);
};

const deleteReport = (report) => {
  if (confirm(`Are you sure you want to delete ${report.name}?`)) {
    recentReports.value = recentReports.value.filter(r => r.id !== report.id);
  }
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.reports-management {
  padding: 0;
}

.page-header {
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

.reports-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.report-card {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
}

.report-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.report-icon {
  width: 80px;
  height: 80px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  color: white;
  margin-bottom: 1.5rem;
}

.report-info h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #333;
  margin: 0 0 0.5rem;
}

.report-info p {
  color: #666;
  margin: 0 0 1.5rem;
  font-size: 0.9rem;
}

.report-actions {
  display: flex;
  gap: 0.75rem;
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

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-ready {
  background: #d4edda;
  color: #155724;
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

.format-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.format-option {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.format-option:hover {
  border-color: #667eea;
  background: #f8f9fa;
}

.format-option input[type="radio"] {
  display: none;
}

.format-option input[type="radio"]:checked + span {
  color: #667eea;
  font-weight: 600;
}

.format-option span {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.format-option i {
  font-size: 2rem;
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
  grid-column: span 1;
}

.btn {
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.btn-sm {
  padding: 0.5rem 0.75rem;
  font-size: 0.85rem;
}

.btn-primary {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.btn-primary:hover {
  background: #5a67d8;
}

.btn-outline-primary {
  background: white;
  color: #667eea;
  border-color: #667eea;
}

.btn-outline-primary:hover {
  background: #f8f9fa;
}

.btn-outline-secondary {
  background: white;
  color: #6c757d;
  border-color: #e0e0e0;
}

.btn-outline-secondary:hover {
  background: #f8f9fa;
}

.me-2 {
  margin-right: 0.5rem;
}

.mt-4 {
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .reports-grid {
    grid-template-columns: 1fr;
  }

  .format-options {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
  }
}
</style>
