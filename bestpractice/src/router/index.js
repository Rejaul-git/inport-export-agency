import { createRouter, createWebHistory } from "vue-router";
// Lazy loading (best practice)
const Home = () => import("../views/AppHome.vue");
const About = () => import("../views/AppAbout.vue");
const Contact = () => import("../views/AppContact.vue");
const Login = () => import("../views/AppLogin.vue");
const Register = () => import("../views/AppRegistration.vue");
const Profile = () => import("../views/AppProfile.vue");

const routes = [
  {
    path: "/",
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
  // {
  //   path: "/logout",
  //   redirect: "/",
  // },
  {
    path: "/profile",
    component: Profile,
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

export default router;
