<template>
  <div class="importer-shipments">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">My Shipments</h1>
        <p class="page-subtitle">Track and manage your import shipments</p>
      </div>
      <button class="btn btn-primary" @click="showNewShipmentModal = true">
        <i class="bi bi-plus-circle me-2"></i>Track New Shipment
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in shipmentStats" :key="stat.label">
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
            <input type="text" v-model="searchQuery" placeholder="Search shipments by tracking ID, origin, destination..." />
          </div>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select class="form-select" v-model="filterType">
            <option value="">All Types</option>
            <option value="import">Import</option>
            <option value="export">Export</option>
          </select>
          <button class="btn btn-outline-primary">
            <i class="bi bi-funnel"></i> More Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Shipments Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Shipments ({{ filteredShipments.length }})</h5>
        <div class="card-actions">
          <button class="btn btn-sm btn-outline-primary">
            <i class="bi bi-download me-2"></i>Export CSV
          </button>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" @change="toggleSelectAll" />
                </th>
                <th>Tracking ID</th>
                <th>Type</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Value</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="shipment in paginatedShipments" :key="shipment.id">
                <td>
                  <input type="checkbox" v-model="selectedShipments" :value="shipment.id" />
                </td>
                <td>
                  <div class="tracking-info">
                    <div class="tracking-id">{{ shipment.trackingId }}</div>
                    <div class="shipment-id">ID: {{ shipment.id }}</div>
                  </div>
                </td>
                <td>
                  <span class="type-badge" :class="'type-' + shipment.type">
                    <i :class="getTypeIcon(shipment.type)"></i>
                    {{ shipment.type }}
                  </span>
                </td>
                <td>
                  <div class="location-info">
                    <span class="country-flag">{{ shipment.originFlag }}</span>
                    {{ shipment.origin }}
                  </div>
                </td>
                <td>
                  <div class="location-info">
                    <span class="country-flag">{{ shipment.destinationFlag }}</span>
                    {{ shipment.destination }}
                  </div>
                </td>
                <td>
                  <span class="status-badge" :class="'status-' + shipment.status">
                    {{ shipment.status }}
                  </span>
                </td>
                <td class="shipment-value">${{ shipment.value.toLocaleString() }}</td>
                <td>{{ shipment.date }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View Details" @click="viewShipment(shipment)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Track Shipment" @click="trackShipment(shipment)">
                      <i class="bi bi-geo-alt"></i>
                    </button>
                    <button class="btn-icon" title="Download Documents" @click="downloadDocuments(shipment)">
                      <i class="bi bi-download"></i>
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
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredShipments.length) }} of {{ filteredShipments.length }} shipments
          </div>
          <div class="pagination">
            <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
              <i class="bi bi-chevron-left"></i>
            </button>
            <button
              v-for="page in totalPages"
              :key="page"
              class="page-btn"
              :class="{ active: currentPage === page }"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- New Shipment Modal -->
    <div v-if="showNewShipmentModal" class="modal-overlay" @click.self="showNewShipmentModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Track New Shipment</h3>
          <button class="close-btn" @click="showNewShipmentModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Tracking ID</label>
            <input type="text" class="form-control" v-model="newShipment.trackingId" placeholder="Enter tracking ID" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Origin Country</label>
                <input type="text" class="form-control" v-model="newShipment.origin" placeholder="Enter origin country" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Destination Country</label>
                <input type="text" class="form-control" v-model="newShipment.destination" placeholder="Enter destination country" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="newShipment.description" rows="3" placeholder="Enter shipment description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showNewShipmentModal = false">Cancel</button>
          <button class="btn btn-primary" @click="addShipment">Add Shipment</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterStatus = ref('');
const filterType = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const selectedShipments = ref([]);
const showNewShipmentModal = ref(false);

const newShipment = ref({
  trackingId: '',
  origin: '',
  destination: '',
  description: ''
});

const shipmentStats = [
  { label: 'Total Shipments', value: '24', icon: 'bi bi-box-seam', color: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' },
  { label: 'In Transit', value: '8', icon: 'bi bi-truck', color: 'linear-gradient(135deg, #17a2b8 0%, #007bff 100%)' },
  { label: 'Delivered', value: '14', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)' },
  { label: 'Pending', value: '2', icon: 'bi bi-clock', color: 'linear-gradient(135deg, #dc3545 0%, #e83e8c 100%)' }
];

const shipments = ref([
  { id: 'SHP-001', trackingId: 'TRK123456789', type: 'import', origin: 'China', originFlag: '🇨🇳', destination: 'USA', destinationFlag: '🇺🇸', status: 'delivered', value: 25000, date: '2024-01-15', description: 'Electronics and gadgets' },
  { id: 'SHP-002', trackingId: 'TRK987654321', type: 'import', origin: 'India', originFlag: '🇮🇳', destination: 'USA', destinationFlag: '🇺🇸', status: 'in-transit', value: 18500, date: '2024-01-20', description: 'Textiles and fabrics' },
  { id: 'SHP-003', trackingId: 'TRK456789123', type: 'import', origin: 'Germany', originFlag: '🇩🇪', destination: 'USA', destinationFlag: '🇺🇸', status: 'pending', value: 32000, date: '2024-01-25', description: 'Automotive parts' },
  { id: 'SHP-004', trackingId: 'TRK789123456', type: 'import', origin: 'Japan', originFlag: '🇯🇵', destination: 'USA', destinationFlag: '🇺🇸', status: 'delivered', value: 15750, date: '2024-02-01', description: 'Technology components' }
]);

const filteredShipments = computed(() => {
  return shipments.value.filter(shipment => {
    const matchesSearch = shipment.trackingId.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         shipment.origin.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         shipment.destination.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         shipment.description.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesStatus = !filterStatus.value || shipment.status === filterStatus.value;
    const matchesType = !filterType.value || shipment.type === filterType.value;
    return matchesSearch && matchesStatus && matchesType;
  });
});

const paginatedShipments = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredShipments.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredShipments.value.length / itemsPerPage.value);
});

const getTypeIcon = (type) => {
  const icons = {
    import: 'bi bi-box-arrow-in-down',
    export: 'bi bi-box-arrow-up'
  };
  return icons[type] || 'bi bi-box';
};

const toggleSelectAll = (event) => {
  if (event.target.checked) {
    selectedShipments.value = paginatedShipments.value.map(s => s.id);
  } else {
    selectedShipments.value = [];
  }
};

const viewShipment = (shipment) => {
  alert('View shipment details: ' + shipment.trackingId);
};

const trackShipment = (shipment) => {
  alert('Track shipment: ' + shipment.trackingId);
};

const downloadDocuments = (shipment) => {
  alert('Download documents for: ' + shipment.trackingId);
};

const addShipment = () => {
  if (newShipment.value.trackingId) {
    shipments.value.push({
      id: 'SHP-' + String(shipments.value.length + 1).padStart(3, '0'),
      ...newShipment.value,
      type: 'import',
      status: 'pending',
      value: 0,
      date: new Date().toISOString().split('T')[0],
      originFlag: '🌍',
      destinationFlag: '🇺🇸'
    });
    showNewShipmentModal.value = false;
    newShipment.value = { trackingId: '', origin: '', destination: '', description: '' };
  }
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.importer-shipments {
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
  grid-template-columns: 2fr 1fr 1fr auto;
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

.tracking-info {
  text-align: left;
}

.tracking-id {
  font-weight: 600;
  color: #333;
  font-family: monospace;
}

.shipment-id {
  font-size: 0.8rem;
  color: #999;
}

.type-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
}

.type-import {
  background: #d4edda;
  color: #155724;
}

.type-export {
  background: #e8f5e9;
  color: #388e3c;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.country-flag {
  font-size: 1.2rem;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-in-transit {
  background: #cce7ff;
  color: #0066cc;
}

.status-delivered {
  background: #d4edda;
  color: #155724;
}

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

.shipment-value {
  font-weight: 600;
  color: #28a745;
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
  background: #28a745;
  color: white;
  border-color: #28a745;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
}

.form-control:focus {
  outline: none;
  border-color: #28a745;
  box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1);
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
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(40, 167, 69, 0.4);
}

.btn-outline-primary {
  background: transparent;
  color: #28a745;
  border: 2px solid #28a745;
}

.btn-outline-primary:hover {
  background: #28a745;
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

.mb-4 {
  margin-bottom: 1.5rem;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
}

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
  }

  .page-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .pagination-wrapper {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
}
</style>
