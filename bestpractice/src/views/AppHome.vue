<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="row align-items-center min-vh-100">
          <div class="col-lg-6" data-aos="fade-right">
            <div class="hero-content">
              <span class="badge hero-badge mb-3">
                <i class="bi bi-stars me-2"></i>
                #1 Import/Export Management System
              </span>
              <h1 class="hero-title">
                Simplify Your <span class="gradient-text">Import/Export</span> <br />Business
                Operations
              </h1>
              <p class="hero-description">
                Complete platform for shipment tracking, document management, invoice generation,
                and real-time communication. Take your international business to the next level.
              </p>
              <div class="hero-buttons">
                <router-link to="/register" class="btn btn-primary btn-lg">
                  <i class="bi bi-rocket-takeoff me-2"></i>
                  Get Started Now
                </router-link>
                <button class="btn btn-outline-light btn-lg ms-3" @click="scrollToFeatures">
                  <i class="bi bi-play-circle me-2"></i>
                  Learn More
                </button>
              </div>
              <div class="hero-stats mt-5">
                <div class="stat-item">
                  <h3 class="stat-number">{{ animatedUsers }}+</h3>
                  <p class="stat-label">Active Users</p>
                </div>
                <div class="stat-item">
                  <h3 class="stat-number">{{ animatedShipments }}+</h3>
                  <p class="stat-label">Shipments</p>
                </div>
                <div class="stat-item">
                  <h3 class="stat-number">{{ animatedCountries }}+</h3>
                  <p class="stat-label">Countries</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6" data-aos="fade-left">
            <div class="hero-image">
              <div class="floating-card card-1">
                <i class="bi bi-box-seam"></i>
                <div>
                  <strong>Shipment Tracking</strong>
                  <p>Real-time updates</p>
                </div>
              </div>
              <div class="floating-card card-2">
                <i class="bi bi-graph-up-arrow"></i>
                <div>
                  <strong>Analytics</strong>
                  <p>Growth +45%</p>
                </div>
              </div>
              <div class="floating-card card-3">
                <i class="bi bi-shield-check"></i>
                <div>
                  <strong>Secure</strong>
                  <p>100% Protected</p>
                </div>
              </div>
              <svg class="hero-svg" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color: #667eea; stop-opacity: 1" />
                    <stop offset="100%" style="stop-color: #764ba2; stop-opacity: 1" />
                  </linearGradient>
                </defs>
                <circle cx="250" cy="250" r="200" fill="url(#grad1)" opacity="0.1" />
                <path d="M200,250 L250,200 L300,250 L250,300 Z" fill="url(#grad1)" opacity="0.3" />
                <circle
                  cx="250"
                  cy="250"
                  r="150"
                  fill="none"
                  stroke="url(#grad1)"
                  stroke-width="2"
                  opacity="0.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features-section">
      <div class="container">
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-badge">Our Features</span>
          <h2 class="section-title">Powerful Features for Your Business</h2>
          <p class="section-description">
            Everything you need to manage your import/export operations efficiently
          </p>
        </div>

        <div class="row g-4 mt-4">
          <div
            class="col-lg-4 col-md-6"
            v-for="(feature, index) in features"
            :key="index"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="feature-card">
              <div class="feature-icon" :style="{ background: feature.gradient }">
                <i :class="feature.icon"></i>
              </div>
              <h4 class="feature-title">{{ feature.title }}</h4>
              <p class="feature-description">{{ feature.description }}</p>
              <router-link :to="feature.link" class="feature-link">
                Learn More <i class="bi bi-arrow-right ms-1"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="how-it-works-section">
      <div class="container">
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-badge">Process</span>
          <h2 class="section-title">How It Works</h2>
          <p class="section-description">Get started in just 4 simple steps</p>
        </div>

        <div class="row mt-5">
          <div
            class="col-lg-3 col-md-6 mb-4"
            v-for="(step, index) in steps"
            :key="index"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="step-card">
              <div class="step-number">{{ index + 1 }}</div>
              <div class="step-icon">
                <i :class="step.icon"></i>
              </div>
              <h5 class="step-title">{{ step.title }}</h5>
              <p class="step-description">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="row text-center">
          <div
            class="col-lg-3 col-md-6 mb-4"
            v-for="(stat, index) in stats"
            :key="index"
            data-aos="zoom-in"
            :data-aos-delay="index * 100"
          >
            <div class="stat-box">
              <i :class="stat.icon"></i>
              <h3 class="stat-value">{{ stat.value }}</h3>
              <p class="stat-label">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
      <div class="container">
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-badge">Testimonials</span>
          <h2 class="section-title">What Our Clients Say</h2>
          <p class="section-description">Trusted by thousands of satisfied customers worldwide</p>
        </div>

        <div class="row mt-5">
          <div
            class="col-lg-4 col-md-6 mb-4"
            v-for="(testimonial, index) in testimonials"
            :key="index"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="testimonial-card">
              <div class="quote-icon">
                <i class="bi bi-quote"></i>
              </div>
              <p class="testimonial-text">{{ testimonial.text }}</p>
              <div class="testimonial-author">
                <div class="author-avatar">
                  {{ testimonial.name.charAt(0) }}
                </div>
                <div class="author-info">
                  <h6 class="author-name">{{ testimonial.name }}</h6>
                  <p class="author-position">{{ testimonial.position }}</p>
                </div>
              </div>
              <div class="rating">
                <i class="bi bi-star-fill" v-for="star in 5" :key="star"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-box" data-aos="zoom-in">
          <div class="row align-items-center">
            <div class="col-lg-8">
              <h2 class="cta-title">Ready to Start Your Business Journey?</h2>
              <p class="cta-description">
                Register today and get 14 days free trial. No credit card required.
              </p>
            </div>
            <div class="col-lg-4 text-lg-end">
              <router-link to="/register" class="btn btn-light btn-lg">
                <i class="bi bi-rocket-takeoff me-2"></i>
                Start Free Trial
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// Animated counter
const animatedUsers = ref(0);
const animatedShipments = ref(0);
const animatedCountries = ref(0);

const animateValue = (ref, start, end, duration) => {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    ref.value = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
};

const scrollToFeatures = () => {
  const element = document.getElementById("features");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const features = [
  {
    icon: "bi bi-box-seam",
    title: "Product Management",
    description:
      "Easily add, edit and manage products. Organize by HS code and category for efficient inventory control.",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    link: "/products",
  },
  {
    icon: "bi bi-truck",
    title: "Shipment Tracking",
    description:
      "Real-time shipment status tracking. Get instant notifications for every update on your shipments.",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    link: "/shipments",
  },
  {
    icon: "bi bi-file-earmark-text",
    title: "Document Management",
    description:
      "Store and manage all documents in one place - invoices, bills of lading, certificates, and more.",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    link: "/documents",
  },
  {
    icon: "bi bi-credit-card",
    title: "Invoice & Payment",
    description:
      "Automatic invoice generation with secure payment gateway integration for seamless transactions.",
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    link: "/invoices",
  },
  {
    icon: "bi bi-bell",
    title: "Real-time Notifications",
    description:
      "Receive instant notifications via email and dashboard for every important update and action.",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    link: "/notifications",
  },
  {
    icon: "bi bi-graph-up",
    title: "Analytics Dashboard",
    description:
      "View detailed analytics and reports to track your business growth and make data-driven decisions.",
    gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    link: "/analytics",
  },
];

const steps = [
  {
    icon: "bi bi-person-plus",
    title: "Create Account",
    description: "Sign up for a free account in just 2 minutes with simple registration.",
  },
  {
    icon: "bi bi-gear",
    title: "Setup Profile",
    description: "Add your profile and business information to customize your experience.",
  },
  {
    icon: "bi bi-plus-circle",
    title: "Create Shipment",
    description: "Create new shipment requests and start tracking them in real-time.",
  },
  {
    icon: "bi bi-check-circle",
    title: "Manage Business",
    description: "Easily manage your complete import/export process from one platform.",
  },
];

const stats = [
  {
    icon: "bi bi-people",
    value: "5000+",
    label: "Active Users",
  },
  {
    icon: "bi bi-box-seam",
    value: "25,000+",
    label: "Shipments Completed",
  },
  {
    icon: "bi bi-globe",
    value: "50+",
    label: "Countries",
  },
  {
    icon: "bi bi-star",
    value: "4.9/5",
    label: "User Rating",
  },
];

const testimonials = [
  {
    name: "John Anderson",
    position: "Import Manager, ABC Trading",
    text: "This CRM system has simplified our import process tremendously. Real-time tracking and document management are outstanding!",
  },
  {
    name: "Sarah Williams",
    position: "Export Director, Global Exports Inc",
    text: "Everything in one place. From invoice generation to shipment tracking - everything is automated. Highly recommended!",
  },
  {
    name: "Michael Chen",
    position: "Business Owner, International Traders",
    text: "Excellent customer support and very user-friendly system. Perfect solution for my business needs!",
  },
];

onMounted(() => {
  // Animate counters
  setTimeout(() => {
    animateValue(animatedUsers, 0, 5000, 2000);
    animateValue(animatedShipments, 0, 25000, 2500);
    animateValue(animatedCountries, 0, 50, 1500);
  }, 500);
});
</script>

<style scoped>
/* Hero Section */
.hero-section {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.05" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,122.7C1248,107,1344,85,1392,74.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>')
    no-repeat bottom;
  background-size: cover;
  opacity: 0.1;
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 2rem 0;
}

.hero-badge {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  backdrop-filter: blur(10px);
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 1.5rem;
}

.gradient-text {
  background: linear-gradient(to right, #ffd89b, #19547b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.8;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.hero-buttons .btn {
  padding: 1rem 2.5rem;
  font-weight: 600;
  border-radius: 50px;
  transition: all 0.3s ease;
}

.hero-buttons .btn-primary {
  background: white;
  color: #667eea;
  border: none;
}

.hero-buttons .btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.3);
}

.hero-buttons .btn-outline-light {
  border: 2px solid white;
}

.hero-buttons .btn-outline-light:hover {
  background: white;
  color: #667eea;
  transform: translateY(-3px);
}

.hero-stats {
  display: flex;
  gap: 3rem;
}

.stat-item {
  text-align: left;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
  color: white;
}

.stat-label {
  font-size: 0.95rem;
  opacity: 0.8;
  margin: 0;
}

/* Hero Image */
.hero-image {
  position: relative;
  height: 600px;
}

.hero-svg {
  width: 100%;
  height: 100%;
  animation: float 6s ease-in-out infinite;
}

.floating-card {
  position: absolute;
  background: white;
  border-radius: 15px;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  animation: float 3s ease-in-out infinite;
}

.floating-card i {
  font-size: 2rem;
  color: #667eea;
}

.floating-card strong {
  display: block;
  color: #333;
  font-size: 0.9rem;
}

.floating-card p {
  margin: 0;
  color: #666;
  font-size: 0.8rem;
}

.card-1 {
  top: 10%;
  right: 10%;
  animation-delay: 0s;
}

.card-2 {
  top: 50%;
  right: 5%;
  animation-delay: 1s;
}

.card-3 {
  bottom: 15%;
  right: 20%;
  animation-delay: 2s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Features Section */
.features-section {
  padding: 6rem 0;
  background: #f8f9fa;
}

.section-badge {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #333;
  margin-bottom: 1rem;
}

.section-description {
  font-size: 1.1rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  height: 100%;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.feature-icon {
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  color: white;
}

.feature-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.feature-description {
  color: #666;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.feature-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.feature-link:hover {
  padding-left: 0.5rem;
}

/* How It Works Section */
.how-it-works-section {
  padding: 6rem 0;
  background: white;
}

.step-card {
  text-align: center;
  padding: 2rem;
  position: relative;
}

.step-number {
  position: absolute;
  top: -20px;
  right: 20px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 800;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
}

.step-icon {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 2.5rem;
  color: #667eea;
}

.step-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 1rem;
}

.step-description {
  color: #666;
  line-height: 1.6;
}

/* Stats Section */
.stats-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stat-box {
  padding: 2rem;
}

.stat-box i {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.stat-value {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.1rem;
  opacity: 0.9;
}

/* Testimonials Section */
.testimonials-section {
  padding: 6rem 0;
  background: #f8f9fa;
}

.testimonial-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  height: 100%;
  position: relative;
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
}

.quote-icon {
  font-size: 3rem;
  color: #667eea;
  opacity: 0.2;
  margin-bottom: 1rem;
}

.testimonial-text {
  color: #666;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.author-avatar {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
}

.author-name {
  margin: 0;
  font-weight: 700;
  color: #333;
}

.author-position {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
}

.rating i {
  color: #ffc107;
  margin-right: 0.2rem;
}

/* CTA Section */
.cta-section {
  padding: 4rem 0;
  background: white;
}

.cta-box {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 30px;
  padding: 4rem;
  color: white;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.cta-description {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.cta-box .btn-light {
  padding: 1rem 2.5rem;
  font-weight: 600;
  border-radius: 50px;
}

.cta-box .btn-light:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.3);
}

/* Responsive */
@media (max-width: 991.98px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-stats {
    gap: 1.5rem;
  }

  .hero-image {
    height: 400px;
    margin-top: 3rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .cta-title {
    font-size: 1.8rem;
  }

  .cta-box {
    padding: 2rem;
    text-align: center;
  }
}

@media (max-width: 767.98px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 1rem;
  }

  .hero-buttons .btn {
    width: 100%;
    margin: 0.5rem 0 !important;
  }

  .hero-stats {
    flex-direction: column;
    gap: 1rem;
  }
}

/* Bootstrap Icons */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css");
</style>
