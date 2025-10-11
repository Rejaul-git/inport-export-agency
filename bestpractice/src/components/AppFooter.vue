<template>
  <footer class="footer">
    <!-- Main Footer -->
    <div class="footer-main">
      <div class="container">
        <div class="row g-4">
          <!-- Company Info -->
          <div class="col-lg-4 col-md-6">
            <div class="footer-widget">
              <div class="footer-logo mb-3">
                <router-link
                  to="/"
                  class="d-flex align-items-center text-white text-decoration-none"
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="me-2"
                  >
                    <path
                      d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"
                    ></path>
                    <path
                      d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"
                    ></path>
                    <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
                    <path d="M12 10v4"></path>
                    <path d="M12 2v3"></path>
                  </svg>
                  <span class="fs-4 fw-bold">Import/Export CRM</span>
                </router-link>
              </div>
              <p class="footer-description">
                আপনার import/export ব্যবসাকে সহজ এবং কার্যকর করার জন্য সম্পূর্ণ সমাধান। Shipment
                tracking থেকে document management - সব এক প্ল্যাটফর্মে।
              </p>
              <div class="social-links mt-4">
                <a href="#" class="social-link" aria-label="Facebook">
                  <i class="bi bi-facebook"></i>
                </a>
                <a href="#" class="social-link" aria-label="Twitter">
                  <i class="bi bi-twitter"></i>
                </a>
                <a href="#" class="social-link" aria-label="LinkedIn">
                  <i class="bi bi-linkedin"></i>
                </a>
                <a href="#" class="social-link" aria-label="Instagram">
                  <i class="bi bi-instagram"></i>
                </a>
                <a href="#" class="social-link" aria-label="YouTube">
                  <i class="bi bi-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="col-lg-2 col-md-6">
            <div class="footer-widget">
              <h5 class="footer-title">Quick Links</h5>
              <ul class="footer-links">
                <li>
                  <router-link to="/"> <i class="bi bi-chevron-right"></i> Home </router-link>
                </li>
                <li>
                  <router-link to="/about">
                    <i class="bi bi-chevron-right"></i> About Us
                  </router-link>
                </li>
                <li>
                  <router-link to="/services">
                    <i class="bi bi-chevron-right"></i> Services
                  </router-link>
                </li>
                <li>
                  <router-link to="/pricing">
                    <i class="bi bi-chevron-right"></i> Pricing
                  </router-link>
                </li>
                <li>
                  <router-link to="/contact">
                    <i class="bi bi-chevron-right"></i> Contact
                  </router-link>
                </li>
              </ul>
            </div>
          </div>

          <!-- Services -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-widget">
              <h5 class="footer-title">Our Services</h5>
              <ul class="footer-links">
                <li>
                  <router-link to="/shipments">
                    <i class="bi bi-chevron-right"></i> Shipment Tracking
                  </router-link>
                </li>
                <li>
                  <router-link to="/products">
                    <i class="bi bi-chevron-right"></i> Product Management
                  </router-link>
                </li>
                <li>
                  <router-link to="/documents">
                    <i class="bi bi-chevron-right"></i> Document Management
                  </router-link>
                </li>
                <li>
                  <router-link to="/invoices">
                    <i class="bi bi-chevron-right"></i> Invoice & Payment
                  </router-link>
                </li>
                <li>
                  <router-link to="/analytics">
                    <i class="bi bi-chevron-right"></i> Analytics Dashboard
                  </router-link>
                </li>
              </ul>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="col-lg-3 col-md-6">
            <div class="footer-widget">
              <h5 class="footer-title">Contact Us</h5>
              <ul class="contact-info">
                <li>
                  <i class="bi bi-geo-alt-fill"></i>
                  <div>
                    <strong>Address:</strong>
                    <p>Dhaka, Bangladesh</p>
                  </div>
                </li>
                <li>
                  <i class="bi bi-telephone-fill"></i>
                  <div>
                    <strong>Phone:</strong>
                    <p>+880 1XXX-XXXXXX</p>
                  </div>
                </li>
                <li>
                  <i class="bi bi-envelope-fill"></i>
                  <div>
                    <strong>Email:</strong>
                    <p>info@importexport.com</p>
                  </div>
                </li>
                <li>
                  <i class="bi bi-clock-fill"></i>
                  <div>
                    <strong>Working Hours:</strong>
                    <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Newsletter Section -->
    <div class="newsletter-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-3 mb-lg-0">
            <h4 class="newsletter-title mb-2">
              <i class="bi bi-envelope-paper me-2"></i>
              Subscribe to Our Newsletter
            </h4>
            <p class="newsletter-text mb-0">
              Get latest updates, news and special offers directly to your inbox
            </p>
          </div>
          <div class="col-lg-6">
            <div class="newsletter-form">
              <div class="input-group">
                <input
                  type="email"
                  class="form-control"
                  placeholder="Enter your email address"
                  v-model="email"
                  @keyup.enter="subscribeNewsletter"
                />
                <button class="btn btn-primary" type="button" @click="subscribeNewsletter">
                  <i class="bi bi-send-fill me-1"></i> Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Footer -->
    <div class="footer-bottom">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start mb-2 mb-md-0">
            <p class="mb-0">&copy; {{ currentYear }} Import/Export CRM. All rights reserved.</p>
          </div>
          <div class="col-md-6">
            <ul class="footer-bottom-links">
              <li>
                <router-link to="/privacy-policy">Privacy Policy</router-link>
              </li>
              <li>
                <router-link to="/terms-conditions">Terms & Conditions</router-link>
              </li>
              <li>
                <router-link to="/faq">FAQ</router-link>
              </li>
              <li>
                <router-link to="/support">Support</router-link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Back to Top Button -->
    <transition name="fade">
      <button
        v-if="showBackToTop"
        @click="scrollToTop"
        class="back-to-top"
        aria-label="Back to top"
      >
        <i class="bi bi-arrow-up"></i>
      </button>
    </transition>
  </footer>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const email = ref("");
const showBackToTop = ref(false);

const currentYear = computed(() => new Date().getFullYear());

const subscribeNewsletter = () => {
  if (email.value && validateEmail(email.value)) {
    alert(`Thank you for subscribing! Email: ${email.value}`);
    email.value = "";
  } else {
    alert("Please enter a valid email address");
  }
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const handleScroll = () => {
  showBackToTop.value = window.pageYOffset > 300;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
}

.footer-main {
  padding: 4rem 0 2rem;
}

.footer-logo {
  margin-bottom: 1rem;
}

.footer-description {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
  font-size: 0.95rem;
}

.footer-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  position: relative;
  padding-bottom: 0.75rem;
}

.footer-title::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 50px;
  height: 3px;
  background: linear-gradient(to right, #667eea, #764ba2);
  border-radius: 2px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.75rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
}

.footer-links a:hover {
  color: #fff;
  padding-left: 0.5rem;
}

.footer-links a i {
  font-size: 0.75rem;
  margin-right: 0.5rem;
}

.contact-info {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-info li {
  display: flex;
  margin-bottom: 1.25rem;
  color: rgba(255, 255, 255, 0.7);
}

.contact-info li i {
  font-size: 1.2rem;
  margin-right: 1rem;
  color: #667eea;
  margin-top: 0.2rem;
  flex-shrink: 0;
}

.contact-info strong {
  color: #fff;
  display: block;
  margin-bottom: 0.25rem;
}

.contact-info p {
  margin: 0;
  font-size: 0.9rem;
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.1rem;
}

.social-link:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

/* Newsletter Section */
.newsletter-section {
  background: rgba(255, 255, 255, 0.05);
  padding: 2.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.newsletter-title {
  color: #fff;
  font-weight: 700;
  margin: 0;
}

.newsletter-text {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
}

.newsletter-form .form-control {
  border: 2px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  padding: 0.75rem 1.25rem;
  border-radius: 50px 0 0 50px;
}

.newsletter-form .form-control::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.newsletter-form .form-control:focus {
  background: rgba(255, 255, 255, 0.15);
  border-color: #667eea;
  color: #fff;
  box-shadow: none;
}

.newsletter-form .btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 0 50px 50px 0;
  font-weight: 600;
  transition: all 0.3s ease;
}

.newsletter-form .btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

/* Footer Bottom */
.footer-bottom {
  padding: 1.5rem 0;
  background: rgba(0, 0, 0, 0.2);
}

.footer-bottom p {
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.footer-bottom-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.footer-bottom-links li {
  display: inline-block;
}

.footer-bottom-links a {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 0.9rem;
}

.footer-bottom-links a:hover {
  color: #fff;
}

/* Back to Top Button */
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-to-top:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.6);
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
@media (max-width: 767.98px) {
  .footer-main {
    padding: 3rem 0 1.5rem;
  }

  .footer-widget {
    margin-bottom: 2rem;
  }

  .footer-title {
    font-size: 1.1rem;
  }

  .newsletter-section {
    padding: 2rem 0;
  }

  .newsletter-title {
    font-size: 1.1rem;
  }

  .newsletter-text {
    font-size: 0.85rem;
  }

  .footer-bottom-links {
    justify-content: center;
    margin-top: 1rem;
  }

  .back-to-top {
    bottom: 1rem;
    right: 1rem;
    width: 45px;
    height: 45px;
  }
}

/* Bootstrap Icons */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");
</style>
