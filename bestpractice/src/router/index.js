import DefaultLayout from "@/layouts/DefaultLayout.vue";
import { createRouter, createWebHistory } from "vue-router";
import { user, fetchUser } from "@/stores/userStore";

// Lazy loading (best practice)
const Home = () => import("../views/AppHome.vue");
const About = () => import("../views/AppAbout.vue");
const Contact = () => import("../views/AppContact.vue");
const Login = () => import("../views/AppLogin.vue");
const Register = () => import("../views/AppRegistration.vue");
const Profile = () => import("../views/AppProfile.vue");
const AdminLayout = () => import("../layouts/AdminLayout.vue");
const AdminDashboard = () => import("../views/admin/AppDashboard.vue");
const AdminAnalytics = () => import("../views/admin/AppAnalytics.vue");
const AdminUsers = () => import("../views/admin/AppUsers.vue");
const AdminProducts = () => import("../views/admin/AppProducts.vue");
const AdminDocuments = () => import("../views/admin/AppDocuments.vue");
const AdminInvoices = () => import("../views/admin/AppInvoices.vue");
const AdminPayments = () => import("../views/admin/AppPayments.vue");
const AdminReports = () => import("../views/admin/AppReports.vue");
const AdminActivityLogs = () => import("../views/admin/AppActivityLogs.vue");
const AdminSettings = () => import("../views/admin/AppSettings.vue");
const AdminShipments = () => import("../views/admin/AppShipments.vue");
// Importer Panel
const ImporterLayout = () => import("../layouts/ImporterLayout.vue");
const ImporterDashboard = () => import("../views/importer/ImporterDashboard.vue");
const ImporterShipments = () => import("../views/importer/ImporterShipments.vue");
const ImporterProducts = () => import("../views/importer/ImporterProducts.vue");
const ImporterDocuments = () => import("../views/importer/ImporterDocuments.vue");
const ImporterInvoices = () => import("../views/importer/ImporterInvoices.vue");
const ImporterPayments = () => import("../views/importer/ImporterPayments.vue");
const ImporterSuppliers = () => import("../views/importer/ImporterSuppliers.vue");
const ImporterSupport = () => import("../views/importer/ImporterSupport.vue");
const ImporterSettings = () => import("../views/importer/ImporterSettings.vue");
const ImporterProfile = () => import("../views/importer/ImporterProfile.vue");
const ImporterLogs = () => import("../views/importer/ImporterLogs.vue");
// Exporter Panel
const ExporterLayout = () => import("../layouts/ExporterLayout.vue");
const ExporterDashboard = () => import("../views/exporter/ExporterDashboard.vue");
const ExporterShipments = () => import("../views/exporter/ExporterShipments.vue");
const ExporterProducts = () => import("../views/exporter/ExporterProducts.vue");
const ExporterOrders = () => import("../views/exporter/ExporterOrders.vue");
const ExporterDestinations = () => import("../views/exporter/ExporterDestinations.vue");
const ExporterClients = () => import("../views/exporter/ExporterClients.vue");
const ExporterDocuments = () => import("../views/exporter/ExporterDocuments.vue");
const ExporterInvoices = () => import("../views/exporter/ExporterInvoices.vue");
const ExporterPayments = () => import("../views/exporter/ExporterPayments.vue");
const ExporterSupport = () => import("../views/exporter/ExporterSupport.vue");
const ExporterSettings = () => import("../views/exporter/ExporterSettings.vue");
const ExporterProfile = () => import("../views/exporter/ExporterProfile.vue");
const ExporterLogs = () => import("../views/exporter/ExporterLogs.vue");

const routes = [
  // frontend routes
  {
    path: "/",
    name: "DefaultLayout",
    component: DefaultLayout,
    children: [
      {
        path: "",
        name: "Home",
        component: Home,
      },
      {
        path: "/about",
        name: "About",
        component: About,
      },
      {
        path: "/contact",
        name: " Contact",
        component: Contact,
      },
      { path: "/login", component: Login },
      { path: "/register", component: Register },
      {
        path: "/profile",
        component: Profile,
      },
    ],
  },

  // admin routes
  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAuth: true, role: "admin" },
    children: [
      {
        path: "dashboard",
        name: "AdminDashboard",
        component: AdminDashboard,
      },
      {
        path: "analytics",
        name: "AdminAnalytics",
        component: AdminAnalytics,
      },
      {
        path: "users",
        name: "AdminUsers",
        component: AdminUsers,
      },
      {
        path: "shipments",
        name: "AdminShipments",
        component: AdminShipments,
      },
      {
        path: "products",
        name: "AdminProducts",
        component: AdminProducts,
      },
      {
        path: "documents",
        name: "AdminDocuments",
        component: AdminDocuments,
      },
      {
        path: "invoices",
        name: "AdminInvoices",
        component: AdminInvoices,
      },
      {
        path: "payments",
        name: "AdminPayments",
        component: AdminPayments,
      },
      {
        path: "reports",
        name: "AdminReports",
        component: AdminReports,
      },
      {
        path: "logs",
        name: "AdminActivityLogs",
        component: AdminActivityLogs,
      },
      {
        path: "settings",
        name: "AdminSettings",
        component: AdminSettings,
      },
    ],
  },

  // importer routes
  {
    path: "/importer",
    component: ImporterLayout,
    meta: { requiresAuth: true, role: "importer" },
    children: [
      {
        path: "dashboard",
        name: "ImporterDashboard",
        component: ImporterDashboard,
      },
      {
        path: "shipments",
        name: "ImporterShipments",
        component: ImporterShipments,
      },
      {
        path: "products",
        name: "ImporterProducts",
        component: ImporterProducts,
      },
      {
        path: "documents",
        name: "ImporterDocuments",
        component: ImporterDocuments,
      },
      {
        path: "suppliers",
        name: "ImporterSuppliers",
        component: ImporterSuppliers,
      },
      {
        path: "invoices",
        name: "ImporterInvoices",
        component: ImporterInvoices,
      },
      {
        path: "payments",
        name: "ImporterPayments",
        component: ImporterPayments,
      },
      {
        path: "support",
        name: "ImporterSupport",
        component: ImporterSupport,
      },
      {
        path: "settings",
        name: "ImporterSettings",
        component: ImporterSettings,
      },
      {
        path: "profile",
        name: "ImporterProfile",
        component: ImporterProfile,
      },
      {
        path: "logs",
        name: "ImporterLogs",
        component: ImporterLogs,
      },
    ],
  },

  // exporter routes
  {
    path: "/exporter",
    component: ExporterLayout,
    meta: { requiresAuth: true, role: "exporter" },
    children: [
      {
        path: "dashboard",
        name: "ExporterDashboard",
        component: ExporterDashboard,
      },
      {
        path: "shipments",
        name: "ExporterShipments",
        component: ExporterShipments,
      },
      {
        path: "products",
        name: "ExporterProducts",
        component: ExporterProducts,
      },
      {
        path: "orders",
        name: "ExporterOrders",
        component: ExporterOrders,
      },
      {
        path: "destinations",
        name: "ExporterDestinations",
        component: ExporterDestinations,
      },
      {
        path: "clients",
        name: "ExporterClients",
        component: ExporterClients,
      },
      {
        path: "documents",
        name: "ExporterDocuments",
        component: ExporterDocuments,
      },
      {
        path: "invoices",
        name: "ExporterInvoices",
        component: ExporterInvoices,
      },
      {
        path: "payments",
        name: "ExporterPayments",
        component: ExporterPayments,
      },
      {
        path: "support",
        name: "ExporterSupport",
        component: ExporterSupport,
      },
      {
        path: "settings",
        name: "ExporterSettings",
        component: ExporterSettings,
      },
      {
        path: "profile",
        name: "ExporterProfile",
        component: ExporterProfile,
      },
      {
        path: "logs",
        name: "ExporterLogs",
        component: ExporterLogs,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  //   scrollBehavior(to, from, savedPosition) {
  //     if (savedPosition) {
  //       return savedPosition;
  //     } else {
  //       return { top: 0 };
  //     }
  //   },
});

// Route Protection Middleware
const checkAuth = (to, from, next) => {
  const token = localStorage.getItem("token");
  const userData = user.value;

  // Check if route requires authentication
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!token) {
      // No token, redirect to login
      next("/login");
      return;
    }

    if (!userData) {
      // No user data, fetch it
      fetchUser()
        .then(() => {
          if (user.value) {
            checkRole(to, from, next);
          } else {
            next("/login");
          }
        })
        .catch(() => {
          next("/login");
        });
      return;
    }

    checkRole(to, from, next);
  } else {
    next();
  }
};

const checkRole = (to, from, next) => {
  const userData = user.value;
  const requiredRole = to.matched.find((record) => record.meta.role)?.meta.role;

  if (requiredRole && userData?.role !== requiredRole) {
    // User doesn't have required role
    if (userData?.role === "admin") {
      next("/admin/dashboard");
    } else if (userData?.role === "importer") {
      next("/importer/dashboard");
    } else if (userData?.role === "exporter") {
      next("/exporter/dashboard");
    } else {
      next("/");
    }
    return;
  }

  next();
};

// Apply navigation guard to all routes
router.beforeEach(checkAuth);

export default router;
