<template>
  <div class="exporter-products">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Export Products</h1>
        <p class="page-subtitle">Manage your export products and inventory</p>
      </div>
      <button class="btn btn-primary" @click="showAddProductModal = true">
        <i class="bi bi-plus-circle me-2"></i>Add Export Product
      </button>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <div class="stat-box" v-for="stat in productStats" :key="stat.label">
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
            <input type="text" v-model="searchQuery" placeholder="Search products by name, category, destination..." />
          </div>
          <select class="form-select" v-model="filterCategory">
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="machinery">Machinery</option>
            <option value="automotive">Automotive</option>
            <option value="textiles">Textiles</option>
          </select>
          <select class="form-select" v-model="filterStatus">
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Products Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Export Products ({{ filteredProducts.length }})</h5>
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
                <th>Product</th>
                <th>Category</th>
                <th>Destination</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in paginatedProducts" :key="product.id">
                <td>
                  <div class="product-info">
                    <div class="product-image">
                      <i class="bi bi-box"></i>
                    </div>
                    <div>
                      <div class="product-name">{{ product.name }}</div>
                      <div class="product-id">ID: {{ product.id }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="category-badge">{{ product.category }}</span>
                </td>
                <td>
                  <div class="location-info">
                    <span class="country-flag">{{ product.destinationFlag }}</span>
                    {{ product.destination }}
                  </div>
                </td>
                <td>{{ product.stock }} units</td>
                <td class="product-price">${{ product.price.toLocaleString() }}</td>
                <td>
                  <span class="status-badge" :class="'status-' + product.status">
                    {{ product.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View Details" @click="viewProduct(product)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Edit Product" @click="editProduct(product)">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete Product" @click="deleteProduct(product)">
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
            Showing {{ (currentPage - 1) * itemsPerPage + 1 }} to {{ Math.min(currentPage * itemsPerPage, filteredProducts.length) }} of {{ filteredProducts.length }} products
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

    <!-- Add Product Modal -->
    <div v-if="showAddProductModal" class="modal-overlay" @click.self="showAddProductModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ editingProduct ? 'Edit Product' : 'Add New Export Product' }}</h3>
          <button class="close-btn" @click="showAddProductModal = false">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Product Name</label>
            <input type="text" class="form-control" v-model="formData.name" placeholder="Enter product name" />
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Category</label>
                <select class="form-control" v-model="formData.category">
                  <option value="electronics">Electronics</option>
                  <option value="machinery">Machinery</option>
                  <option value="automotive">Automotive</option>
                  <option value="textiles">Textiles</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Primary Destination</label>
                <input type="text" class="form-control" v-model="formData.destination" placeholder="Enter primary destination" />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Stock Quantity</label>
                <input type="number" class="form-control" v-model="formData.stock" placeholder="Enter stock quantity" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Price (USD)</label>
                <input type="number" class="form-control" v-model="formData.price" placeholder="Enter price" />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="formData.description" rows="3" placeholder="Enter product description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="showAddProductModal = false">Cancel</button>
          <button class="btn btn-primary" @click="saveProduct">
            {{ editingProduct ? 'Update Product' : 'Add Product' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const filterCategory = ref('');
const filterStatus = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const showAddProductModal = ref(false);
const editingProduct = ref(null);

const formData = ref({
  name: '',
  category: 'electronics',
  destination: '',
  stock: '',
  price: '',
  description: ''
});

const productStats = [
  { label: 'Total Products', value: '156', icon: 'bi bi-box', color: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)' },
  { label: 'Available', value: '142', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' },
  { label: 'Low Stock', value: '8', icon: 'bi bi-exclamation-triangle', color: 'linear-gradient(135deg, #ffc107 0%, #fd7e14 100%)' },
  { label: 'Out of Stock', value: '6', icon: 'bi bi-x-circle', color: 'linear-gradient(135deg, #dc3545 0%, #e83e8c 100%)' }
];

const products = ref([
  { id: 'PRD-001', name: 'Smartphone Components', category: 'Electronics', destination: 'Germany', destinationFlag: '🇩🇪', stock: 150, price: 25.99, status: 'available', description: 'High-quality smartphone components' },
  { id: 'PRD-002', name: 'Industrial Machinery', category: 'Machinery', destination: 'Japan', destinationFlag: '🇯🇵', stock: 25, price: 1250.00, status: 'available', description: 'Heavy industrial machinery' },
  { id: 'PRD-003', name: 'Car Engine Parts', category: 'Automotive', destination: 'UK', destinationFlag: '🇬🇧', stock: 75, price: 85.50, status: 'available', description: 'Automotive engine components' },
  { id: 'PRD-004', name: 'Cotton Fabric', category: 'Textiles', destination: 'France', destinationFlag: '🇫🇷', stock: 0, price: 12.99, status: 'out-of-stock', description: 'Premium cotton fabric' },
  { id: 'PRD-005', name: 'LED Display Panels', category: 'Electronics', destination: 'South Korea', destinationFlag: '🇰🇷', stock: 8, price: 450.00, status: 'low-stock', description: 'High-resolution LED display panels' }
]);

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         product.destination.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = !filterCategory.value || product.category.toLowerCase() === filterCategory.value.toLowerCase();
    const matchesStatus = !filterStatus.value || product.status === filterStatus.value;
    return matchesSearch && matchesCategory && matchesStatus;
  });
});

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredProducts.value.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage.value);
});

const viewProduct = (product) => {
  alert('View product details: ' + product.name);
};

const editProduct = (product) => {
  editingProduct.value = product;
  formData.value = { ...product };
  showAddProductModal.value = true;
};

const deleteProduct = (product) => {
  if (confirm(`Are you sure you want to delete ${product.name}?`)) {
    products.value = products.value.filter(p => p.id !== product.id);
  }
};

const saveProduct = () => {
  if (editingProduct.value) {
    Object.assign(editingProduct.value, formData.value);
  } else {
    products.value.push({
      id: 'PRD-' + String(products.value.length + 1).padStart(3, '0'),
      ...formData.value,
      status: parseInt(formData.value.stock) > 50 ? 'available' :
              parseInt(formData.value.stock) > 0 ? 'low-stock' : 'out-of-stock',
      destinationFlag: '🌍'
    });
  }
  showAddProductModal.value = false;
  editingProduct.value = null;
  formData.value = { name: '', category: 'electronics', destination: '', stock: '', price: '', description: '' };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.exporter-products {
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

.product-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.product-image {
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

.product-name {
  font-weight: 600;
  color: #333;
}

.product-id {
  font-size: 0.8rem;
  color: #999;
}

.category-badge {
  background: #e8f5e9;
  color: #388e3c;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
}

.location-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.country-flag {
  font-size: 1.2rem;
}

.product-price {
  font-weight: 600;
  color: #007bff;
}

.status-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-available {
  background: #d4edda;
  color: #155724;
}

.status-low-stock {
  background: #fff3cd;
  color: #856404;
}

.status-out-of-stock {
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
}
</style>
