<template>
  <div class="exporter-shipments">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Export Shipments</h1>
        <p class="page-subtitle">Track and manage your export shipments</p>
      </div>
      <button class="btn btn-primary" @click="showAddShipmentModal = true">
        <i class="bi bi-plus-circle me-2"></i>Create Export Shipment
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
            <input type="text" v-model="searchQuery" placeholder="Search shipments by ID, client, destination..." />
          </div>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready for Shipment</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
          </select>
          <select class="form-select" v-model="filterDestination">
            <option value="">All Destinations</option>
            <option value="usa">USA</option>
            <option value="germany">Germany</option>
            <option value="uk">United Kingdom</option>
            <option value="france">France</option>
            <option value="japan">Japan</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Shipments Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Export Shipments ({{ filteredShipments.length }})</h5>
        <div class="card-actions">
          <button class="btn btn-sm btn-outline-primary">
            <i class="bi bi-download me-2"></i>Export Report
          </button>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Shipment</th>
                <th>Client</th>
                <th>Route</th>
                <th>Status</th>
                <th>Value</th>
                <th>ETA</th>
                <th>Progress</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="shipment in paginatedShipments" :key="shipment.id">
                <td>
                  <div class="shipment-info">
                    <div class="shipment-icon">
                      <i class="bi bi-box-arrow-up"></i>
                    </div>
                    <div>
                      <div class="shipment-id">{{ shipment.id }}</div>
                      <div class="shipment-type">{{ shipment.type }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="client-info">
                    <div class="client-name">{{ shipment.clientName }}</div>
                    <div class="client-company">{{ shipment.clientCompany }}</div>
                  </div>
                </td>
                <td>
                  <div class="route-info">
                    <div class="origin">
                      <span class="country-flag">{{ shipment.originFlag }}</span>
                      {{ shipment.origin }}
                    </div>
                    <div class="route-arrow">→</div>
                    <div class="destination">
                      <span class="country-flag">{{ shipment.destinationFlag }}</span>
                      {{ shipment.destination }}
                    </div>
                  </div>
                </td>
                <td>
                  <span class="status-badge" :class="'status-' + shipment.status">
                    {{ shipment.status }}
                  </span>
                </td>
                <td class="shipment-value">${{ shipment.value.toLocaleString() }}</td>
                <td>{{ shipment.eta }}</td>
                <td>
                  <div class="progress-wrapper">
                    <div class="progress-bar">
                      <div class="progress-fill" :style="{ width: shipment.progress + '%' }"></div>
                    </div>
                    <span class="progress-text">{{ shipment.progress }}%</span>
                  </div>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View Details" @click="viewShipment(shipment)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Edit Shipment" @click="editShipment(shipment)">
                      <i class="bi bi-pencil"></i>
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

    <!-- Add Shipment Modal -->
    <div v-if="showAddShipmentModal" class="modal-overlay" @click.self="showAddShipmentModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ editingShipment ? 'Edit Shipment' : 'Create Export Shipment' }}</h3>
          <button class="close-btn" @click="showAddShipmentModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Shipment ID</label>
            <input type="text" class="form-control" v-model="formData.id" placeholder="Enter shipment ID" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Shipment Type</label>
                <select class="form-control" v-model="formData.type">
                  <option value="Sea Freight">Sea Freight</option>
                  <option value="Air Freight">Air Freight</option>
                  <option value="Land Transport">Land Transport</option>
                  <option value="Rail Transport">Rail Transport</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Status</label>
                <select class="form-control" v-model="formData.status">
                  <option value="preparing">Preparing</option>
                  <option value="ready">Ready for Shipment</option>
                  <option value="in-transit">In Transit</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Client Name</label>
                <input type="text" class="form-control" v-model="formData.clientName" placeholder="Enter client name" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Client Company</label>
                <input type="text" class="form-control" v-model="formData.clientCompany" placeholder="Enter company name" />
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
                <label>Shipment Value (USD)</label>
                <input type="number" class="form-control" v-model="formData.value" placeholder="Enter shipment value" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>ETA</label>
                <input type="date" class="form-control" v-model="formData.eta" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="formData.description" rows="3" placeholder="Enter shipment description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showAddShipmentModal = false">Cancel</button>
          <button class="btn btn-primary" @click="saveShipment">
            {{ editingShipment ? 'Update Shipment' : 'Create Shipment' }}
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
const filterDestination = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const showAddShipmentModal = ref(false);
const editingShipment = ref(null);

const formData = ref({
  id: '',
  type: 'Sea Freight',
  status: 'preparing',
  clientName: '',
  clientCompany: '',
  origin: '',
  destination: '',
  value: '',
  eta: '',
  description: '',
  progress: 0
});

const shipmentStats = [
  { label: 'Total Exports', value: '342', icon: 'bi bi-box-arrow-up', color: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)' },
  { label: 'In Transit', value: '45', icon: 'bi bi-truck', color: 'linear-gradient(135deg, #17a2b8 0%, #007bff 100%)' },
  { label: 'Delivered', value: '289', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' },
  { label: 'Preparing', value: '8', icon: 'bi bi-clock', color: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)' }
];

const shipments = ref([
  {
    id: 'EXP-001',
    type: 'Sea Freight',
    status: 'in-transit',
    clientName: 'John Smith',
    clientCompany: 'Global Imports LLC',
    origin: 'USA',
    originFlag: '🇺🇸',
    destination: 'Germany',
    destinationFlag: '🇩🇪',
    value: 65000,
    eta: '2024-01-18',
    progress: 75,
    description: 'Electronics and consumer goods export'
  },
  {
    id: 'EXP-002',
    type: 'Air Freight',
    status: 'delivered',
    clientName: 'Maria Garcia',
    clientCompany: 'European Trading Co.',
    origin: 'USA',
    originFlag: '🇺🇸',
    destination: 'France',
    destinationFlag: '🇫🇷',
    value: 42000,
    eta: '2024-01-15',
    progress: 100,
    description: 'Automotive parts and components'
  },
  {
    id: 'EXP-003',
    type: 'Land Transport',
    status: 'preparing',
    clientName: 'David Wilson',
    clientCompany: 'UK Imports Ltd',
    origin: 'USA',
    originFlag: '🇺🇸',
    destination: 'United Kingdom',
    destinationFlag: '🇬🇧',
    value: 28500,
    eta: '2024-01-22',
    progress: 25,
    description: 'Industrial machinery and equipment'
  },
  {
    id: 'EXP-004',
    type: 'Sea Freight',
    status: 'ready',
    clientName: 'Sarah Johnson',
    clientCompany: 'Asia Pacific Trading',
    origin: 'USA',
    originFlag: '🇺🇸',
    destination: 'Japan',
    destinationFlag: '🇯🇵',
    value: 78000,
    eta: '2024-01-20',
    progress: 90,
    description: 'Technology and software products'
  },
  {
    id: 'EXP-005',
    type: 'Air Freight',
    status: 'in-transit',
    clientName: 'Michael Brown',
    clientCompany: 'International Commerce',
    origin: 'USA',
    originFlag: '🇺🇸',
    destination: 'Australia',
    destinationFlag: '🇦🇺',
    value: 35000,
    eta: '2024-01-19',
    progress: 60,
    description: 'Fashion and textile products'
  }
]);

const filteredShipments = computed(() => {
  return shipments.value.filter(shipment => {
    const matchesSearch = shipment.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         shipment.clientName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         shipment.destination.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesStatus = !filterStatus.value || shipment.status === filterStatus.value;
    const matchesDestination = !filterDestination.value || shipment.destination.toLowerCase() === filterDestination.value.toLowerCase();
    return matchesSearch && matchesStatus && matchesDestination;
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

const viewShipment = (shipment) => {
  alert('View shipment details: ' + shipment.id);
};

const editShipment = (shipment) => {
  editingShipment.value = shipment;
  formData.value = { ...shipment };
  showAddShipmentModal.value = true;
};

const deleteShipment = (shipment) => {
  if (confirm(`Are you sure you want to delete shipment ${shipment.id}?`)) {
    shipments.value = shipments.value.filter(s => s.id !== shipment.id);
  }
};

const saveShipment = () => {
  if (editingShipment.value) {
    Object.assign(editingShipment.value, formData.value);
  } else {
    shipments.value.push({
      id: 'EXP-' + String(shipments.value.length + 1).padStart(3, '0'),
      ...formData.value,
      progress: formData.value.status === 'preparing' ? 25 :
                formData.value.status === 'ready' ? 90 :
                formData.value.status === 'in-transit' ? 60 : 100,
      originFlag: '🇺🇸',
      destinationFlag: '🌍'
    });
  }
  showAddShipmentModal.value = false;
  editingShipment.value = null;
  formData.value = { id: '', type: 'Sea Freight', status: 'preparing', clientName: '', clientCompany: '', origin: '', destination: '', value: '', eta: '', description: '' };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.exporter-shipments {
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

.mb-4 {
  margin-bottom: 1.5rem;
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

.shipment-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.shipment-icon {
  width: 40px;
  height: 40px;
  background: #f8f9fa;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #007bff;
}

.shipment-id {
  font-weight: 600;
  color: #333;
}

.shipment-type {
  font-size: 0.8rem;
  color: #999;
}

.client-info {
  text-align: left;
}

.client-name {
  font-weight: 600;
  color: #333;
}

.client-company {
  font-size: 0.8rem;
  color: #999;
}

.route-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.origin, .destination {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.route-arrow {
  color: #999;
  font-weight: bold;
}

.country-flag {
  font-size: 1.1rem;
}

.shipment-value {
  font-weight: 600;
  color: #28a745;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-preparing {
  background: #fff3cd;
  color: #856404;
}

.status-ready {
  background: #e8f5e9;
  color: #388e3c;
}

.status-in-transit {
  background: #cce7ff;
  color: #0066cc;
}

.status-delivered {
  background: #d4edda;
  color: #155724;
}

.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: #e9ecef;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #007bff 0%, #0056b3 100%);
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 0.8rem;
  color: #666;
  min-width: 35px;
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
  background: #007bff;
  color: white;
  border-color: #007bff;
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
  max-width: 700px;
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

  .route-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>
