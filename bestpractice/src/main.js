import { createApp } from "vue";
import App from "./App.vue";

// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
// Bootstrap JS (optional)
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import router from "./router";

const app = createApp(App);
app.use(router);
app.mount("#app");
