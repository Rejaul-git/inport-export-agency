<template>
  <div class="payments-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Payments Management</h1>
        <p class="page-subtitle">Track payments and revenue</p>
      </div>
      <button class="btn btn-primary">
        <i class="bi bi-plus-circle me-2"></i>Record Payment
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in paymentStats" :key="stat.label">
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
            <input type="text" v-model="searchQuery" placeholder="Search by transaction ID or invoice..." />
          </div>
          <select class="form-select" v-model="filterMethod">
            <option value="">All Methods</option>
            <option value="credit-card">Credit Card</option>
            <option value="bank-transfer">Bank Transfer</option>
            <option value="paypal">PayPal</option>
            <option value="stripe">Stripe</option>
          </select>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Payments Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Payments ({{ filteredPayments.length }})</h5>
        <button class="btn btn-sm btn-outline-primary">
          <i class="bi bi-download me-2"></i>Export Report
        </button>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Invoice</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="payment in paginatedPayments" :key="payment.id">
                <td>
                  <strong>{{ payment.transactionId }}</strong>
                </td>
                <td>{{ payment.invoiceNo }}</td>
                <td>
                  <div class="client-info">
                    <div class="client-avatar" :style="{ background: payment.client.color }">
                      {{ payment.client.name.charAt(0) }}
                    </div>
                    <span>{{ payment.client.name }}</span>
                  </div>
                </td>
                <td>
                  <div class="fw-bold">${{ formatNumber(payment.amount) }}</div>
                </td>
                <td>
                  <span class="method-badge" :class="'method-' + payment.method">
                    <i :class="getMethodIcon(payment.method)"></i>
                    {{ formatMethod(payment.method) }}
                  </span>
                </td>
                <td>
                  <span class="status-badge" :class="'status-' + payment.status">
                    {{ payment.status }}
                  </span>
                </td>
                <td>{{ formatDate(payment.date) }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View" @click="viewPayment(payment)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Receipt" @click="downloadReceipt(payment)">
                      <i class="bi bi-receipt"></i>
                    </button>
                    <button v-if="payment.status === 'completed'" class="btn-icon text-warning" title="Refund" @click="refundPayment(payment)">
                      <i class="bi bi-arrow-counterclockwise"></i>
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
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredPayments.length) }} of {{ filteredPayments.length }} payments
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
const filterMethod = ref('');
const filterStatus = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);

const paymentStats = [
  { label: 'Total Revenue', value: '$1.8M', icon: 'bi bi-cash-stack', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'Completed', value: '1,245', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { label: 'Pending', value: '89', icon: 'bi bi-clock-history', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Refunded', value: '23', icon: 'bi bi-arrow-counterclockwise', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
];

const payments = ref([
  { id: 1, transactionId: 'TXN-2023-001', invoiceNo: 'INV-2023-001', client: { name: 'John Anderson', color: '#667eea' }, amount: 125000, method: 'credit-card', status: 'completed', date: '2023-11-15T10:30:00Z' },
  { id: 2, transactionId: 'TXN-2023-002', invoiceNo: 'INV-2023-002', client: { name: 'Sarah Williams', color: '#f093fb' }, amount: 225000, method: 'bank-transfer', status: 'pending', date: '2023-11-16T14:20:00Z' },
  { id: 3, transactionId: 'TXN-2023-003', invoiceNo: 'INV-2023-003', client: { name: 'Michael Chen', color: '#4facfe' }, amount: 85000, method: 'paypal', status: 'completed', date: '2023-11-17T09:15:00Z' },
  { id: 4, transactionId: 'TXN-2023-004', invoiceNo: 'INV-2023-004', client: { name: 'Emma Johnson', color: '#43e97b' }, amount: 156000, method: 'stripe', status: 'failed', date: '2023-11-18T16:45:00Z' },
  { id: 5, transactionId: 'TXN-2023-005', invoiceNo: 'INV-2023-005', client: { name: 'David Brown', color: '#ffc107' }, amount: 95000, method: 'credit-card', status: 'refunded', date: '2023-11-19T11:00:00Z' }
]);

const filteredPayments = computed(() => {
  return payments.value.filter(payment => {
    const matchesSearch = payment.transactionId.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         payment.invoiceNo.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         payment.client.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesMethod = !filterMethod.value || payment.method === filterMethod.value;
    const matchesStatus = !filterStatus.value || payment.status === filterStatus.value;
    return matchesSearch && matchesMethod && matchesStatus;
  });
});

const paginatedPayments = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredPayments.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredPayments.value.length / itemsPerPage.value);
});

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const formatMethod = (method) => {
  return method.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const getMethodIcon = (method) => {
  const icons = {
    'credit-card': 'bi bi-credit-card',
    'bank-transfer': 'bi bi-bank',
    'paypal': 'bi bi-paypal',
    'stripe': 'bi bi-stripe'
  };
  return icons[method] || 'bi bi-cash';
};

const viewPayment = (payment) => {
  alert('View payment: ' + payment.transactionId);
};

const downloadReceipt = (payment) => {
  alert('Download receipt for: ' + payment.transactionId);
};

const refundPayment = (payment) => {
  if (confirm(`Are you sure you want to refund ${payment.transactionId}?`)) {
    payment.status = 'refunded';
  }
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.payments-management {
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

.form-select {
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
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
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 0.9rem;
}

.method-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
}

.method-credit-card {
  background: #e3f2fd;
  color: #1976d2;
}

.method-bank-transfer {
  background: #f3e5f5;
  color: #7b1fa2;
}

.method-paypal {
  background: #e8f5e9;
  color: #388e3c;
}

.method-stripe {
  background: #fff3e0;
  color: #f57c00;
}

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-completed {
  background: #d4edda;
  color: #155724;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-failed {
  background: #f8d7da;
  color: #721c24;
}

.status-refunded {
  background: #e2e3e5;
  color: #383d41;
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

.btn-icon.text-warning:hover {
  background: #fff3cd;
  color: #ffc107;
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
