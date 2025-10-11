<template>
  <div class="shipments-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Shipments Management</h1>
        <p class="page-subtitle">Manage all import and export shipments</p>
      </div>
      <button class="btn btn-primary" @click="showAddShipmentModal = true">
        <i class="bi bi-plus-circle me-2"></i>Add New Shipment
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
                    <button class="btn-icon" title="Edit Shipment" @click="editShipment(shipment)">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn-icon" title="Track Shipment" @click="trackShipment(shipment)">
                      <i class="bi bi-geo-alt"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete Shipment" @click="deleteShipment(shipment)">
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

    <!-- Add/Edit Shipment Modal -->
    <div v-if="showAddShipmentModal" class="modal-overlay" @click.self="showAddShipmentModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ editingShipment ? 'Edit Shipment' : 'Add New Shipment' }}</h3>
          <button class="close-btn" @click="showAddShipmentModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Tracking ID</label>
                <input type="text" class="form-control" v-model="formData.trackingId" placeholder="Enter tracking ID" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Shipment Type</label>
                <select class="form-control" v-model="formData.type">
                  <option value="import">Import</option>
                  <option value="export">Export</option>
                </select>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Origin Country</label>
                <input type="text" class="form-control" v-model="formData.origin" placeholder="Enter origin country" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Destination Country</label>
                <input type="text" class="form-control" v-model="formData.destination" placeholder="Enter destination country" />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Shipment Value ($)</label>
                <input type="number" class="form-control" v-model="formData.value" placeholder="Enter shipment value" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Shipment Status</label>
                <select class="form-control" v-model="formData.status">
                  <option value="pending">Pending</option>
                  <option value="in-transit">In Transit</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Shipment Date</label>
            <input type="date" class="form-control" v-model="formData.date" />
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="formData.description" rows="3" placeholder="Enter shipment description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showAddShipmentModal = false">Cancel</button>
          <button class="btn btn-primary" @click="saveShipment">
            {{ editingShipment ? 'Update Shipment' : 'Add Shipment' }}
          </button>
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
const showAddShipmentModal = ref(false);
const editingShipment = ref(null);

const formData = ref({
  trackingId: '',
  type: 'import',
  origin: '',
  destination: '',
  value: '',
  status: 'pending',
  date: '',
  description: ''
});

const shipmentStats = [
  { label: 'Total Shipments', value: '12,847', icon: 'bi bi-box-seam', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'In Transit', value: '3,291', icon: 'bi bi-truck', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Delivered', value: '8,942', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { label: 'Pending', value: '614', icon: 'bi bi-clock', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
];

const shipments = ref([
  { id: 'SHP-001', trackingId: 'TRK123456789', type: 'import', origin: 'China', originFlag: '🇨🇳', destination: 'USA', destinationFlag: '🇺🇸', status: 'delivered', value: 25000, date: '2024-01-15', description: 'Electronics and gadgets' },
  { id: 'SHP-002', trackingId: 'TRK987654321', type: 'export', origin: 'Germany', originFlag: '🇩🇪', destination: 'UK', destinationFlag: '🇬🇧', status: 'in-transit', value: 18500, date: '2024-01-20', description: 'Automotive parts' },
  { id: 'SHP-003', trackingId: 'TRK456789123', type: 'import', origin: 'India', originFlag: '🇮🇳', destination: 'Canada', destinationFlag: '🇨🇦', status: 'pending', value: 32000, date: '2024-01-25', description: 'Textiles and fabrics' },
  { id: 'SHP-004', trackingId: 'TRK789123456', type: 'export', origin: 'USA', originFlag: '🇺🇸', destination: 'Australia', destinationFlag: '🇦🇺', status: 'delivered', value: 15750, date: '2024-02-01', description: 'Agricultural products' },
  { id: 'SHP-005', trackingId: 'TRK321654987', type: 'import', origin: 'Brazil', originFlag: '🇧🇷', destination: 'France', destinationFlag: '🇫🇷', status: 'in-transit', value: 28900, date: '2024-02-05', description: 'Coffee beans and food products' },
  { id: 'SHP-006', trackingId: 'TRK654987321', type: 'export', origin: 'Japan', originFlag: '🇯🇵', destination: 'South Korea', destinationFlag: '🇰🇷', status: 'delivered', value: 41200, date: '2024-02-10', description: 'Technology components' },
  { id: 'SHP-007', trackingId: 'TRK147258369', type: 'import', origin: 'Mexico', originFlag: '🇲🇽', destination: 'Spain', destinationFlag: '🇪🇸', status: 'pending', value: 19800, date: '2024-02-15', description: 'Handicrafts and artwork' },
  { id: 'SHP-008', trackingId: 'TRK963852741', type: 'export', origin: 'Italy', originFlag: '🇮🇹', destination: 'Netherlands', destinationFlag: '🇳🇱', status: 'in-transit', value: 35600, date: '2024-02-20', description: 'Fashion and luxury goods' }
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

const editShipment = (shipment) => {
  editingShipment.value = shipment;
  formData.value = { ...shipment };
  showAddShipmentModal.value = true;
};

const trackShipment = (shipment) => {
  alert('Track shipment: ' + shipment.trackingId);
};

const deleteShipment = (shipment) => {
  if (confirm(`Are you sure you want to delete shipment ${shipment.trackingId}?`)) {
    shipments.value = shipments.value.filter(s => s.id !== shipment.id);
  }
};

const saveShipment = () => {
  if (editingShipment.value) {
    Object.assign(editingShipment.value, formData.value);
  } else {
    shipments.value.push({
      id: 'SHP-' + String(shipments.value.length + 1).padStart(3, '0'),
      ...formData.value,
      originFlag: '🌍',
      destinationFlag: '🌍'
    });
  }
  showAddShipmentModal.value = false;
  editingShipment.value = null;
  formData.value = { trackingId: '', type: 'import', origin: '', destination: '', value: '', status: 'pending', date: '', description: '' };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.shipments-management {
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
  background: #f3e5f5;
  color: #7b1fa2;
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
  max-width: 800px;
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
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

textarea.form-control {
  resize: vertical;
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

.mb-4 {
  margin-bottom: 1.5rem;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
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