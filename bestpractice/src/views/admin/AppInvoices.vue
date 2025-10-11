<template>
  <div class="invoices-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Invoices Management</h1>
        <p class="page-subtitle">Generate and manage invoices</p>
      </div>
      <button class="btn btn-primary" @click="showCreateModal = true">
        <i class="bi bi-plus-circle me-2"></i>Create Invoice
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in invoiceStats" :key="stat.label">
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
            <input type="text" v-model="searchQuery" placeholder="Search invoices..." />
          </div>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="partial">Partial</option>
            <option value="overdue">Overdue</option>
          </select>
          <input type="date" class="form-control" v-model="filterDate" placeholder="Filter by date" />
        </div>
      </div>
    </div>

    <!-- Invoices Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Invoices ({{ filteredInvoices.length }})</h5>
        <button class="btn btn-sm btn-outline-primary">
          <i class="bi bi-download me-2"></i>Export
        </button>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Invoice No</th>
                <th>Client</th>
                <th>Shipment</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="invoice in paginatedInvoices" :key="invoice.id">
                <td>
                  <strong>{{ invoice.invoiceNo }}</strong>
                </td>
                <td>
                  <div class="client-info">
                    <div class="client-avatar" :style="{ background: invoice.client.color }">
                      {{ invoice.client.name.charAt(0) }}
                    </div>
                    <div>
                      <div class="fw-medium">{{ invoice.client.name }}</div>
                      <div class="text-muted small">{{ invoice.client.company }}</div>
                    </div>
                  </div>
                </td>
                <td>{{ invoice.shipmentId }}</td>
                <td>{{ formatDate(invoice.issueDate) }}</td>
                <td>{{ formatDate(invoice.dueDate) }}</td>
                <td>
                  <div class="fw-bold">${{ formatNumber(invoice.amount) }}</div>
                  <div class="text-muted small">Tax: ${{ formatNumber(invoice.tax) }}</div>
                </td>
                <td>
                  <span class="status-badge" :class="'status-' + invoice.status">
                    {{ invoice.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View" @click="viewInvoice(invoice)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Download PDF" @click="downloadPDF(invoice)">
                      <i class="bi bi-file-pdf"></i>
                    </button>
                    <button class="btn-icon" title="Send Email" @click="sendEmail(invoice)">
                      <i class="bi bi-envelope"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete" @click="deleteInvoice(invoice)">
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
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredInvoices.length) }} of {{ filteredInvoices.length }} invoices
          </div>
          <div class="pagination">
            <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button v-for="page in totalPages" :key="page" class="page-btn" :class="{ active: currentPage === page }" @click="currentPage = page">
              {{ page }}
            </button>
            <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterStatus = ref('');
const filterDate = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const showCreateModal = ref(false);

const invoiceStats = [
  { label: 'Total Revenue', value: '$1.2M', icon: 'bi bi-cash-stack', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'Paid Invoices', value: '456', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { label: 'Pending', value: '89', icon: 'bi bi-clock-history', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Overdue', value: '12', icon: 'bi bi-exclamation-triangle', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
];

const invoices = ref([
  { id: 1, invoiceNo: 'INV-2023-001', client: { name: 'John Anderson', company: 'Global Imports Inc.', color: '#667eea' }, shipmentId: 'SH-2023-001', issueDate: '2023-11-01', dueDate: '2023-11-30', amount: 125000, tax: 12500, status: 'paid' },
  { id: 2, invoiceNo: 'INV-2023-002', client: { name: 'Sarah Williams', company: 'Tech Solutions Ltd.', color: '#f093fb' }, shipmentId: 'SH-2023-002', issueDate: '2023-11-05', dueDate: '2023-12-05', amount: 225000, tax: 22500, status: 'unpaid' },
  { id: 3, invoiceNo: 'INV-2023-003', client: { name: 'Michael Chen', company: 'Eastern Trading Co.', color: '#4facfe' }, shipmentId: 'SH-2023-003', issueDate: '2023-11-10', dueDate: '2023-12-10', amount: 85000, tax: 8500, status: 'partial' },
  { id: 4, invoiceNo: 'INV-2023-004', client: { name: 'Emma Johnson', company: 'Euro Goods GmbH', color: '#43e97b' }, shipmentId: 'SH-2023-004', issueDate: '2023-10-15', dueDate: '2023-11-15', amount: 156000, tax: 15600, status: 'overdue' }
]);

const filteredInvoices = computed(() => {
  return invoices.value.filter(invoice => {
    const matchesSearch = invoice.invoiceNo.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         invoice.client.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         invoice.shipmentId.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesStatus = !filterStatus.value || invoice.status === filterStatus.value;
    const matchesDate = !filterDate.value || invoice.issueDate === filterDate.value;
    return matchesSearch && matchesStatus && matchesDate;
  });
});

const paginatedInvoices = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredInvoices.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredInvoices.value.length / itemsPerPage.value);
});

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const viewInvoice = (invoice) => {
  alert('View invoice: ' + invoice.invoiceNo);
};

const downloadPDF = (invoice) => {
  alert('Download PDF: ' + invoice.invoiceNo);
};

const sendEmail = (invoice) => {
  alert('Send email for: ' + invoice.invoiceNo);
};

const deleteInvoice = (invoice) => {
  if (confirm(`Are you sure you want to delete ${invoice.invoiceNo}?`)) {
    invoices.value = invoices.value.filter(inv => inv.id !== invoice.id);
  }
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.invoices-management {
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
  grid-template-columns: 2fr 1fr 1fr;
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

.form-select, .form-control {
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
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

.client-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.client-avatar {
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

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-paid {
  background: #d4edda;
  color: #155724;
}

.status-unpaid {
  background: #f8d7da;
  color: #721c24;
}

.status-partial {
  background: #fff3cd;
  color: #856404;
}

.status-overdue {
  background: #f8d7da;
  color: #721c24;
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

.me-2 {
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }
}
</style>
