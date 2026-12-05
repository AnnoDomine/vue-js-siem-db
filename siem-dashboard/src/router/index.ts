import { createRouter, createWebHistory } from "vue-router";
import Alert from "@/components/views/AlertView.vue";
import Home from "@/components/views/HomeView.vue";
import NotFound from "@/components/views/NotFoundView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
    },
    {
      path: "/alert/:id",
      name: "alert",
      component: Alert,
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not_found",
      component: NotFound,
    },
  ],
});

export default router;
