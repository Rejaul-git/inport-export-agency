<template>
  <div class="products-management">
    <!-- Page Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Products Management</h1>
        <p class="page-subtitle">Manage your product catalog and inventory</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline-primary me-2">
          <i class="bi bi-upload me-2"></i>Import CSV
        </button>
        <button class="btn btn-primary" @click="showAddProductModal = true">
          <i class="bi bi-plus-circle me-2"></i>Add Product
        </button>
      </div>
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
            <input type="text" v-model="searchQuery" placeholder="Search by name, SKU, or HS Code..." />
          </div>
          <select class="form-select" v-model="filterCategory">
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="textiles">Textiles</option>
            <option value="machinery">Machinery</option>
            <option value="chemicals">Chemicals</option>
            <option value="food">Food Products</option>
            <option value="automotive">Automotive</option>
          </select>
          <select class="form-select" v-model="filterStock">
            <option value="">All Stock</option>
            <option value="in-stock">In Stock</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Products Table -->
    <div class="dashboard-card">
      <div class="card-header">
        <h5 class="card-title">All Products ({{ filteredProducts.length }})</h5>
        <div class="card-actions">
          <button class="btn btn-sm btn-outline-primary">
            <i class="bi bi-download me-2"></i>Export
          </button>
        </div>
      </div>
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>HS Code</th>
                <th>Stock</th>
                <th>Weight</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in paginatedProducts" :key="product.id">
                <td>
                  <div class="product-info">
                    <div class="product-image" :style="{ background: product.color }">
                      <i class="bi bi-box-seam"></i>
                    </div>
                    <div>
                      <div class="product-name">{{ product.name }}</div>
                      <div class="product-desc">{{ product.description }}</div>
                    </div>
                  </div>
                </td>
                <td><span class="badge bg-secondary">{{ product.sku }}</span></td>
                <td>{{ product.category }}</td>
                <td>{{ product.hsCode }}</td>
                <td>
                  <div class="stock-info">
                    <span :class="getStockClass(product.stock, product.minStock)">
                      {{ product.stock }} {{ product.unit }}
                    </span>
                    <div class="stock-bar">
                      <div class="stock-fill" :style="{ width: getStockPercentage(product) + '%', background: getStockColor(product) }"></div>
                    </div>
                  </div>
                </td>
                <td>{{ product.weight }} {{ product.weightUnit }}</td>
                <td>
                  <div class="fw-bold">${{ product.price.toFixed(2) }}</div>
                </td>
                <td>
                  <span class="status-badge" :class="'status-' + product.status">
                    {{ product.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon" title="View" @click="viewProduct(product)">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn-icon" title="Edit" @click="editProduct(product)">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn-icon text-danger" title="Delete" @click="deleteProduct(product)">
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

    <!-- Add/Edit Product Modal -->
    <div v-if="showAddProductModal" class="modal-overlay" @click.self="showAddProductModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ editingProduct ? 'Edit Product' : 'Add New Product' }}</h3>
          <button class="close-btn" @click="closeModal">
            <i class="bi bi-x"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Product Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" v-model="formData.name" required />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>SKU <span class="text-danger">*</span></label>
                <input type="text" class="form-control" v-model="formData.sku" required />
              </div>
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" v-model="formData.description" rows="3"></textarea>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Category <span class="text-danger">*</span></label>
                <select class="form-control" v-model="formData.category" required>
                  <option value="electronics">Electronics</option>
                  <option value="textiles">Textiles</option>
                  <option value="machinery">Machinery</option>
                  <option value="chemicals">Chemicals</option>
                  <option value="food">Food Products</option>
                  <option value="automotive">Automotive</option>
                </select>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>HS Code <span class="text-danger">*</span></label>
                <input type="text" class="form-control" v-model="formData.hsCode" required />
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-4">
              <div class="form-group">
                <label>Stock Quantity</label>
                <input type="number" class="form-control" v-model.number="formData.stock" min="0" />
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label>Min Stock</label>
                <input type="number" class="form-control" v-model.number="formData.minStock" min="0" />
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label>Unit</label>
                <select class="form-control" v-model="formData.unit">
                  <option value="pcs">Pieces</option>
                  <option value="kg">Kilograms</option>
                  <option value="box">Boxes</option>
                  <option value="carton">Cartons</option>
                </select>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Weight</label>
                <input type="number" class="form-control" v-model.number="formData.weight" step="0.01" />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Weight Unit</label>
                <select class="form-control" v-model="formData.weightUnit">
                  <option value="kg">Kilograms</option>
                  <option value="g">Grams</option>
                  <option value="lb">Pounds</option>
                </select>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label>Price (USD) <span class="text-danger">*</span></label>
                <input type="number" class="form-control" v-model.number="formData.price" step="0.01" required />
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label>Status</label>
                <select class="form-control" v-model="formData.status">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline-secondary" @click="closeModal">Cancel</button>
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
const filterStock = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);
const showAddProductModal = ref(false);
const editingProduct = ref(null);

const formData = ref({
  name: '',
  sku: '',
  description: '',
  category: 'electronics',
  hsCode: '',
  stock: 0,
  minStock: 10,
  unit: 'pcs',
  weight: 0,
  weightUnit: 'kg',
  price: 0,
  status: 'active'
});

const productStats = [
  { label: 'Total Products', value: '1,234', icon: 'bi bi-box-seam', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: 'In Stock', value: '987', icon: 'bi bi-check-circle', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { label: 'Low Stock', value: '156', icon: 'bi bi-exclamation-triangle', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: 'Out of Stock', value: '91', icon: 'bi bi-x-circle', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }
];

const products = ref([
  { id: 1, name: 'Smartphone XYZ', sku: 'ELEC-001', description: 'Latest model smartphone', category: 'electronics', hsCode: '8517.12.00', stock: 500, minStock: 100, unit: 'pcs', weight: 0.2, weightUnit: 'kg', price: 299.99, status: 'active', color: '#667eea' },
  { id: 2, name: 'Cotton T-Shirt', sku: 'TEXT-001', description: '100% cotton t-shirt', category: 'textiles', hsCode: '6109.10.00', stock: 1500, minStock: 200, unit: 'pcs', weight: 0.15, weightUnit: 'kg', price: 12.99, status: 'active', color: '#f093fb' },
  { id: 3, name: 'Industrial Pump', sku: 'MACH-001', description: 'Heavy duty water pump', category: 'machinery', hsCode: '8413.70.20', stock: 45, minStock: 10, unit: 'pcs', weight: 25, weightUnit: 'kg', price: 1250.00, status: 'active', color: '#4facfe' },
  { id: 4, name: 'Chemical Compound A', sku: 'CHEM-001', description: 'Industrial chemical', category: 'chemicals', hsCode: '2901.10.00', stock: 8, minStock: 20, unit: 'kg', weight: 1, weightUnit: 'kg', price: 45.50, status: 'active', color: '#43e97b' },
  { id: 5, name: 'Organic Coffee Beans', sku: 'FOOD-001', description: 'Premium arabica beans', category: 'food', hsCode: '0901.21.00', stock: 0, minStock: 50, unit: 'kg', weight: 1, weightUnit: 'kg', price: 18.99, status: 'active', color: '#ffc107' },
  { id: 6, name: 'Car Battery', sku: 'AUTO-001', description: '12V automotive battery', category: 'automotive', hsCode: '8507.10.00', stock: 250, minStock: 50, unit: 'pcs', weight: 15, weightUnit: 'kg', price: 89.99, status: 'active', color: '#17a2b8' }
]);

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         product.hsCode.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = !filterCategory.value || product.category === filterCategory.value;
    
    let matchesStock = true;
    if (filterStock.value === 'in-stock') {
      matchesStock = product.stock > product.minStock;
    } else if (filterStock.value === 'low-stock') {
      matchesStock = product.stock > 0 && product.stock <= product.minStock;
    } else if (filterStock.value === 'out-of-stock') {
      matchesStock = product.stock === 0;
    }
    
    return matchesSearch && matchesCategory && matchesStock;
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

const getStockClass = (stock, minStock) => {
  if (stock === 0) return 'text-danger fw-bold';
  if (stock <= minStock) return 'text-warning fw-bold';
  return 'text-success fw-bold';
};

const getStockPercentage = (product) => {
  const maxStock = product.minStock * 5;
  return Math.min((product.stock / maxStock) * 100, 100);
};

const getStockColor = (product) => {
  if (product.stock === 0) return '#dc3545';
  if (product.stock <= product.minStock) return '#ffc107';
  return '#28a745';
};

const viewProduct = (product) => {
  alert('View product: ' + product.name);
};

const editProduct = (product) => {
  editingProduct.value = product.id;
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
    const index = products.value.findIndex(p => p.id === editingProduct.value);
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...formData.value };
    }
  } else {
    products.value.push({
      id: products.value.length + 1,
      ...formData.value,
      color: '#' + Math.floor(Math.random()*16777215).toString(16)
    });
  }
  closeModal();
};

const closeModal = () => {
  showAddProductModal.value = false;
  editingProduct.value = null;
  formData.value = {
    name: '',
    sku: '',
    description: '',
    category: 'electronics',
    hsCode: '',
    stock: 0,
    minStock: 10,
    unit: 'pcs',
    weight: 0,
    weightUnit: 'kg',
    price: 0,
    status: 'active'
  };
};
</script>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css');

.products-management {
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
  gap: 0.5rem;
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

.product-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.product-image {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
}

.product-name {
  font-weight: 600;
  color: #333;
}

.product-desc {
  font-size: 0.85rem;
  color: #999;
}

.badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
}

.bg-secondary {
  background-color: #6c757d !important;
  color: white;
}

.stock-info {
  min-width: 120px;
}

.stock-bar {
  height: 4px;
  background: #e9ecef;
  border-radius: 2px;
  overflow: hidden;
  margin-top: 0.5rem;
}

.stock-fill {
  height: 100%;
  transition: width 0.3s ease;
}

.status-badge {
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 600;
  border-radius: 0.25rem;
  text-transform: capitalize;
}

.status-active {
  background: #d4edda;
  color: #155724;
}

.status-inactive {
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

.col-md-4 {
  grid-column: span 1;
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

@media (max-width: 768px) {
  .filters-row {
    grid-template-columns: 1fr;
  }

  .row {
    grid-template-columns: 1fr;
  }

  .col-md-4, .col-md-6 {
    grid-column: span 1;
  }
}
</style>
