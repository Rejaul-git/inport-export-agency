<template>
  <div class="registration-page">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-lg-5 col-md-7">
          <div class="registration-card">
            <!-- Header -->
            <div class="card-header text-center">
              <router-link to="/" class="brand-logo">
                <svg
                  width="50"
                  height="50"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
                  ></path>
                  <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path>
                  <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
                  <path d="M12 10v4"></path>
                  <path d="M12 2v3"></path>
                </svg>
              </router-link>
              <h2 class="card-title mt-3">Create Account</h2>
              <p class="card-subtitle">Join Import/Export CRM today</p>
            </div>

            <!-- Form -->
            <div class="card-body">
              <form @submit.prevent="registerUser">
                <!-- Name Field -->
                <div class="form-group">
                  <label class="form-label"> <i class="bi bi-person me-2"></i>Full Name </label>
                  <input
                    v-model="name"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.name }"
                    placeholder="Enter your full name"
                    @input="clearError('name')"
                    required
                  />
                  <div v-if="errors.name" class="invalid-feedback">
                    {{ errors.name }}
                  </div>
                </div>

                <!-- Email Field -->
                <div class="form-group">
                  <label class="form-label">
                    <i class="bi bi-envelope me-2"></i>Email Address
                  </label>
                  <input
                    v-model="email"
                    type="email"
                    class="form-control"
                    :class="{ 'is-invalid': errors.email }"
                    placeholder="Enter your email"
                    @input="clearError('email')"
                    required
                  />
                  <div v-if="errors.email" class="invalid-feedback">
                    {{ errors.email }}
                  </div>
                </div>

                <!-- Password Field -->
                <div class="form-group">
                  <label class="form-label"> <i class="bi bi-lock me-2"></i>Password </label>
                  <div class="password-input">
                    <input
                      v-model="password"
                      :type="showPassword ? 'text' : 'password'"
                      class="form-control"
                      :class="{ 'is-invalid': errors.password }"
                      placeholder="Create a password"
                      @input="clearError('password')"
                      required
                    />
                    <button
                      type="button"
                      class="password-toggle"
                      @click="showPassword = !showPassword"
                    >
                      <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                    </button>
                  </div>
                  <div v-if="errors.password" class="invalid-feedback d-block">
                    {{ errors.password }}
                  </div>
                  <div class="password-strength mt-2">
                    <div class="strength-bar">
                      <div
                        class="strength-fill"
                        :style="{
                          width: passwordStrength.width,
                          background: passwordStrength.color,
                        }"
                      ></div>
                    </div>
                    <small class="strength-text" :style="{ color: passwordStrength.color }">
                      {{ passwordStrength.text }}
                    </small>
                  </div>
                </div>

                <!-- Role Selection -->
                <div class="form-group">
                  <label class="form-label">
                    <i class="bi bi-briefcase me-2"></i>Select Role
                  </label>
                  <div class="role-selection">
                    <div
                      class="role-option"
                      :class="{ active: role === 'importer' }"
                      @click="role = 'importer'"
                    >
                      <i class="bi bi-box-arrow-in-down"></i>
                      <span>Importer</span>
                    </div>
                    <div
                      class="role-option"
                      :class="{ active: role === 'exporter' }"
                      @click="role = 'exporter'"
                    >
                      <i class="bi bi-box-arrow-up"></i>
                      <span>Exporter</span>
                    </div>
                  </div>
                </div>

                <!-- Terms & Conditions -->
                <div class="form-check mb-4">
                  <input
                    v-model="agreeTerms"
                    class="form-check-input"
                    type="checkbox"
                    id="termsCheck"
                    :class="{ 'is-invalid': errors.terms }"
                  />
                  <label class="form-check-label" for="termsCheck">
                    I agree to the
                    <router-link to="/terms" class="text-primary">Terms & Conditions</router-link>
                    and
                    <router-link to="/privacy" class="text-primary">Privacy Policy</router-link>
                  </label>
                  <div v-if="errors.terms" class="invalid-feedback d-block">
                    {{ errors.terms }}
                  </div>
                </div>

                <!-- Submit Button -->
                <button class="btn btn-primary w-100" type="submit" :disabled="reload">
                  <span v-if="!reload">
                    <i class="bi bi-rocket-takeoff me-2"></i>Create Account
                  </span>
                  <span v-else>
                    <span class="spinner-border spinner-border-sm me-2"></span>
                    Creating Account...
                  </span>
                </button>
              </form>

              <!-- Social Login -->
              <div class="social-divider">
                <span>Or continue with</span>
              </div>

              <div class="social-buttons">
                <button class="btn btn-social btn-google">
                  <i class="bi bi-google"></i>
                  Google
                </button>
                <button class="btn btn-social btn-facebook">
                  <i class="bi bi-facebook"></i>
                  Facebook
                </button>
              </div>

              <!-- Login Link -->
              <p class="text-center mt-4 mb-0">
                Already have an account?
                <router-link to="/login" class="text-primary fw-bold ms-1"> Sign In </router-link>
              </p>
            </div>

            <!-- Success/Error Message -->
            <transition name="fade">
              <div v-if="message" class="alert-container">
                <div
                  :class="['alert', messageType === 'success' ? 'alert-success' : 'alert-danger']"
                >
                  <i
                    :class="
                      messageType === 'success'
                        ? 'bi bi-check-circle-fill'
                        : 'bi bi-exclamation-circle-fill'
                    "
                  ></i>
                  {{ message }}
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- Info Column (Hidden on mobile) -->
        <div class="col-lg-5 d-none d-lg-block">
          <div class="info-section">
            <h3 class="info-title">Why Join Us?</h3>
            <ul class="info-list">
              <li>
                <i class="bi bi-check-circle-fill"></i>
                <div>
                  <strong>Real-time Tracking</strong>
                  <p>Track all your shipments in real-time</p>
                </div>
              </li>
              <li>
                <i class="bi bi-check-circle-fill"></i>
                <div>
                  <strong>Secure Platform</strong>
                  <p>Your data is encrypted and protected</p>
                </div>
              </li>
              <li>
                <i class="bi bi-check-circle-fill"></i>
                <div>
                  <strong>24/7 Support</strong>
                  <p>Get help whenever you need it</p>
                </div>
              </li>
              <li>
                <i class="bi bi-check-circle-fill"></i>
                <div>
                  <strong>Easy Management</strong>
                  <p>Manage everything from one dashboard</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import api from "../axios";
import router from "../router";
import { fetchUser } from "../stores/userStore";

const name = ref("");
const email = ref("");
const password = ref("");
const role = ref("");
const agreeTerms = ref(false);
const showPassword = ref(false);
const message = ref("");
const messageType = ref("success");
const reload = ref(false);
const errors = ref({});

// Password strength calculator
const passwordStrength = computed(() => {
  const pwd = password.value;
  if (!pwd) return { width: "0%", color: "#e0e0e0", text: "" };

  let strength = 0;
  if (pwd.length >= 8) strength++;
  if (pwd.match(/[a-z]/) && pwd.match(/[A-Z]/)) strength++;
  if (pwd.match(/\d/)) strength++;
  if (pwd.match(/[^a-zA-Z\d]/)) strength++;

  if (strength === 1) return { width: "25%", color: "#dc3545", text: "Weak" };
  if (strength === 2) return { width: "50%", color: "#ffc107", text: "Fair" };
  if (strength === 3) return { width: "75%", color: "#17a2b8", text: "Good" };
  if (strength === 4) return { width: "100%", color: "#28a745", text: "Strong" };

  return { width: "0%", color: "#e0e0e0", text: "" };
});
console.log(role.value);

const clearError = (field) => {
  errors.value[field] = null;
};

const validateForm = () => {
  errors.value = {};

  if (!name.value.trim()) {
    errors.value.name = "Name is required";
  }

  if (!email.value.trim()) {
    errors.value.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.value.email = "Please enter a valid email";
  }

  if (!password.value) {
    errors.value.password = "Password is required";
  } else if (password.value.length < 6) {
    errors.value.password = "Password must be at least 6 characters";
  }

  if (!agreeTerms.value) {
    errors.value.terms = "You must agree to the terms and conditions";
  }

  return Object.keys(errors.value).length === 0;
};

const registerUser = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    reload.value = true;
    const response = await api.post("/register", {
      name: name.value,
      email: email.value,
      password: password.value,
      role: role.value,
    });

    localStorage.setItem("token", response.data.token);
    message.value = "Registration Successful! Redirecting...";
    messageType.value = "success";

    setTimeout(async () => {
      await fetchUser();
      router.push("/");
    }, 1500);
  } catch (error) {
    reload.value = false;
    message.value = error.response?.data?.message || "Registration Failed! Please try again.";
    messageType.value = "error";

    setTimeout(() => {
      message.value = "";
    }, 5000);
  }
};
</script>

<style scoped>
.registration-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 2rem 0;
}

.registration-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  overflow: hidden;
}

.card-header {
  padding: 3rem 2rem 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.brand-logo svg {
  stroke: #667eea;
  transition: transform 0.3s ease;
}

.brand-logo:hover svg {
  transform: scale(1.1);
}

.card-title {
  font-size: 2rem;
  font-weight: 800;
  color: #333;
  margin: 0;
}

.card-subtitle {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.card-body {
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
  display: block;
}

.form-control {
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

.form-control.is-invalid {
  border-color: #dc3545;
}

.invalid-feedback {
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

/* Password Input */
.password-input {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 0;
  font-size: 1.2rem;
}

.password-toggle:hover {
  color: #667eea;
}

/* Password Strength */
.password-strength {
  margin-top: 0.5rem;
}

.strength-bar {
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  overflow: hidden;
}

.strength-fill {
  height: 100%;
  transition: all 0.3s ease;
}

.strength-text {
  display: block;
  margin-top: 0.25rem;
  font-weight: 600;
}

/* Role Selection */
.role-selection {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.role-option {
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.role-option:hover {
  border-color: #667eea;
  background: #f8f9fa;
}

.role-option.active {
  border-color: #667eea;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.role-option i {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.role-option span {
  font-weight: 600;
  font-size: 0.9rem;
}

/* Submit Button */
.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 10px;
  padding: 0.875rem;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Social Divider */
.social-divider {
  position: relative;
  text-align: center;
  margin: 2rem 0 1.5rem;
}

.social-divider::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 1px;
  background: #e0e0e0;
}

.social-divider span {
  position: relative;
  background: white;
  padding: 0 1rem;
  color: #666;
  font-size: 0.9rem;
}

/* Social Buttons */
.social-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.btn-social {
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.75rem;
  font-weight: 600;
  background: white;
  transition: all 0.3s ease;
}

.btn-social:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.btn-google:hover {
  border-color: #db4437;
  color: #db4437;
}

.btn-facebook:hover {
  border-color: #4267b2;
  color: #4267b2;
}

/* Alert Container */
.alert-container {
  margin-top: 1rem;
}

.alert {
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
}

.alert i {
  font-size: 1.25rem;
}

/* Info Section */
.info-section {
  padding: 2rem;
  color: white;
}

.info-title {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 2rem;
}

.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-list li {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.info-list i {
  font-size: 1.5rem;
  color: #ffd89b;
  flex-shrink: 0;
  margin-top: 0.25rem;
}

.info-list strong {
  display: block;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.info-list p {
  margin: 0;
  opacity: 0.9;
  font-size: 0.95rem;
}

/* Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 991.98px) {
  .registration-page {
    padding: 1rem;
  }

  .card-header {
    padding: 2rem 1.5rem 1.5rem;
  }

  .card-body {
    padding: 1.5rem;
  }

  .card-title {
    font-size: 1.5rem;
  }
}

/* Bootstrap Icons */
</style>
