<template>
  <div class="documents-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Documents Management</h1>
        <p class="page-subtitle">Manage all shipment-related documents</p>
      </div>
      <button class="btn btn-primary" @click="showUploadModal = true">
        <i class="bi bi-cloud-upload me-2"></i>Upload Document
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in documentStats" :key="stat.label">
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
            <input type="text" v-model="searchQuery" placeholder="Search documents..." />
          </div>
          <select class="form-select" v-model="filterType">
            <option value="">All Types</option>
            <option value="invoice">Invoice</option>
            <option value="bill-of-lading">Bill of Lading</option>
            <option value="certificate">Certificate of Origin</option>
            <option value="customs">Customs Declaration</option>
            <option value="packing-list">Packing List</option>
          </select>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Documents Grid -->
    <div class="documents-grid">
      <div v-for="doc in paginatedDocuments" :key="doc.id" class="document-card">
        <div class="document-preview" :style="{ background: getDocumentColor(doc.type) }">
          <i :class="getDocumentIcon(doc.type)"></i>
        </div>
        <div class="document-info">
          <h4 class="document-name">{{ doc.name }}</h4>
          <div class="document-meta">
            <span class="meta-item">
              <i class="bi bi-file-earmark"></i>
              {{ doc.type }}
            </span>
            <span class="meta-item">
              <i class="bi bi-calendar"></i>
              {{ formatDate(doc.uploadDate) }}
            </span>
          </div>
          <div class="document-details">
            <span class="detail-item">Shipment: {{ doc.shipmentId }}</span>
            <span class="detail-item">Size: {{ doc.size }}</span>
          </div>
          <div class="document-status">
            <span class="status-badge" :class="'status-' + doc.status">
              {{ doc.status }}
            </span>
          </div>
        </div>
        <div class="document-actions">
          <button class="btn-icon" title="View" @click="viewDocument(doc)">
            <i class="bi bi-eye"></i>
          </button>
          <button class="btn-icon" title="Download" @click="downloadDocument(doc)">
            <i class="bi bi-download"></i>
          </button>
          <button v-if="doc.status === 'pending'" class="btn-icon text-success" title="Approve" @click="approveDocument(doc)">
            <i class="bi bi-check-circle"></i>
          </button>
          <button v-if="doc.status === 'pending'" class="btn-icon text-danger" title="Reject" @click="rejectDocument(doc)">
            <i class="bi bi-x-circle"></i>
          </button>
          <button class="btn-icon text-danger" title="Delete" @click="deleteDocument(doc)">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <div class="pagination-info">
        Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredDocuments.length) }} of {{ filteredDocuments.length }} documents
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

    <!-- Upload Modal -->
    <div v-if="showUploadModal" class="modal-overlay" @click.self="showUploadModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Upload Document</h3>
          <button class="close-btn" @click="showUploadModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Document Type <span class="text-danger">*</span></label>
            <select class="form-control" v-model="uploadForm.type" required>
              <option value="invoice">Invoice</option>
              <option value="bill-of-lading">Bill of Lading</option>
              <option value="certificate">Certificate of Origin</option>
              <option value="customs">Customs Declaration</option>
              <option value="packing-list">Packing List</option>
            </select>
          </div>
          <div class="form-group">
            <label>Shipment ID <span class="text-danger">*</span></label>
            <input type="text" class="form-control" v-model="uploadForm.shipmentId" required />
          </div>
          <div class="form-group">
            <label>Document Name</label>
            <input type="text" class="form-control" v-model="uploadForm.name" />
          </div>
          <div class="form-group">
            <label>File <span class="text-danger">*</span></label>
            <div class="file-upload-area">
              <i class="bi bi-cloud-upload"></i>
              <p>Drag & drop files here or click to browse</p>
              <input type="file" @change="handleFileUpload" accept=".pdf,.doc,.docx,.jpg,.png" />
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showUploadModal = false">Cancel</button>
          <button class="btn btn-primary" @click="uploadDocument">
            <i class="bi bi-cloud-upload me-2"></i>Upload
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterType = ref('');
const filterStatus = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(12);
const showUploadModal = ref(false);

const uploadForm = ref({
  type: 'invoice',
  shipmentId: '',
  name: '',
  file: null
});

const documentStats = [
  { label: 'Total Documents', value: '842', icon: 'bi bi-file-earmark-text', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'Pending Review', value: '42', icon: 'bi bi-clock-history', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Approved', value: '756', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { label: 'Rejected', value: '44', icon: 'bi bi-x-circle', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
];

const documents = ref([
  { id: 1, name: 'Commercial Invoice #INV-2023-001', type: 'invoice', shipmentId: 'SH-2023-001', uploadDate: '2023-11-15', size: '2.4 MB', status: 'approved', uploadedBy: 'John Doe' },
  { id: 2, name: 'Bill of Lading #BOL-2023-001', type: 'bill-of-lading', shipmentId: 'SH-2023-001', uploadDate: '2023-11-16', size: '1.8 MB', status: 'approved', uploadedBy: 'Sarah Williams' },
  { id: 3, name: 'Certificate of Origin', type: 'certificate', shipmentId: 'SH-2023-002', uploadDate: '2023-11-18', size: '856 KB', status: 'pending', uploadedBy: 'Michael Chen' },
  { id: 4, name: 'Customs Declaration Form', type: 'customs', shipmentId: 'SH-2023-003', uploadDate: '2023-11-20', size: '1.2 MB', status: 'pending', uploadedBy: 'Emma Johnson' },
  { id: 5, name: 'Packing List #PL-2023-001', type: 'packing-list', shipmentId: 'SH-2023-001', uploadDate: '2023-11-15', size: '645 KB', status: 'approved', uploadedBy: 'David Brown' },
  { id: 6, name: 'Invoice #INV-2023-002', type: 'invoice', shipmentId: 'SH-2023-004', uploadDate: '2023-11-22', size: '3.1 MB', status: 'rejected', uploadedBy: 'Lisa Martinez' }
]);

const filteredDocuments = computed(() => {
  return documents.value.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         doc.shipmentId.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesType = !filterType.value || doc.type === filterType.value;
    const matchesStatus = !filterStatus.value || doc.status === filterStatus.value;
    return matchesSearch && matchesType && matchesStatus;
  });
});

const paginatedDocuments = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredDocuments.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredDocuments.value.length / itemsPerPage.value);
});

const getDocumentIcon = (type) => {
  const icons = {
    'invoice': 'bi bi-receipt',
    'bill-of-lading': 'bi bi-file-earmark-text',
    'certificate': 'bi bi-award',
    'customs': 'bi bi-building',
    'packing-list': 'bi bi-list-check'
  };
  return icons[type] || 'bi bi-file-earmark';
};

const getDocumentColor = (type) => {
  const colors = {
    'invoice': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'bill-of-lading': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'certificate': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'customs': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'packing-list': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  };
  return colors[type] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
};

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const viewDocument = (doc) => {
  alert('View document: ' + doc.name);
};

const downloadDocument = (doc) => {
  alert('Download document: ' + doc.name);
};

const approveDocument = (doc) => {
  doc.status = 'approved';
};

const rejectDocument = (doc) => {
  if (confirm('Are you sure you want to reject this document?')) {
    doc.status = 'rejected';
  }
};

const deleteDocument = (doc) => {
  if (confirm(`Are you sure you want to delete ${doc.name}?`)) {
    documents.value = documents.value.filter(d => d.id !== doc.id);
  }
};

const handleFileUpload = (event) => {
  uploadForm.value.file = event.target.files[0];
  if (!uploadForm.value.name && uploadForm.value.file) {
    uploadForm.value.name = uploadForm.value.file.name;
  }
};

const uploadDocument = () => {
  if (!uploadForm.value.file) {
    alert('Please select a file');
    return;
  }
  
  documents.value.unshift({
    id: documents.value.length + 1,
    name: uploadForm.value.name || uploadForm.value.file.name,
    type: uploadForm.value.type,
    shipmentId: uploadForm.value.shipmentId,
    uploadDate: new Date().toISOString(),
    size: (uploadForm.value.file.size / 1024 / 1024).toFixed(2) + ' MB',
    status: 'pending',
    uploadedBy: 'Current User'
  });
  
  showUploadModal.value = false;
  uploadForm.value = { type: 'invoice', shipmentId: '', name: '', file: null };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.documents-management {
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

.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.document-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
}

.document-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.document-preview {
  width: 100%;
  height: 150px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.document-preview i {
  font-size: 3rem;
  color: white;
}

.document-info {
  margin-bottom: 1rem;
}

.document-name {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.document-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: #666;
}

.document-details {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 0.75rem;
}

.detail-item {
  font-size: 0.85rem;
  color: #999;
}

.document-status {
  margin-bottom: 1rem;
}

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-pending {
  background: #fff3cd;
  color: #856404;
}

.status-approved {
  background: #d4edda;
  color: #155724;
}

.status-rejected {
  background: #f8d7da;
  color: #721c24;
}

.document-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.btn-icon {
  flex: 1;
  min-width: 40px;
  height: 36px;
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

.btn-icon.text-success:hover {
  background: #d4edda;
  color: #28a745;
}

.btn-icon.text-danger:hover {
  background: #f8d7da;
  color: #dc3545;
}

.pagination-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 0;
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

.file-upload-area {
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.file-upload-area:hover {
  border-color: #667eea;
  background: #f8f9fa;
}

.file-upload-area i {
  font-size: 3rem;
  color: #667eea;
  margin-bottom: 1rem;
}

.file-upload-area p {
  color: #666;
  margin: 0;
}

.file-upload-area input[type="file"] {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.modal-footer {
  padding: 1.5rem;
  border-top: 1px solid #f0f0f0;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.btn {
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.btn-primary {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.btn-primary:hover {
  background: #5a67d8;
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

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }

  .documents-grid {
    grid-template-columns: 1fr;
  }
}
</style>
