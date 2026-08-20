import { createApiClient } from "./axiosClient";

export const MENU_API_BASE_URL =
  import.meta.env.VITE_MENU_API_URL || "http://localhost:5067";

const menuClient = createApiClient(MENU_API_BASE_URL);

export function getMenuItemsUrl() {
  return `${MENU_API_BASE_URL}/api/menu`;
}

export function getMenuItems() {
  return menuClient.get("/api/menu");
}

export function getMenuItem(id) {
  return menuClient.get(`/api/menu/${id}`);
}

export function createMenuItem(item) {
  return menuClient.post("/api/menu", item);
}

export function updateMenuItem(id, item) {
  return menuClient.put(`/api/menu/${id}`, item);
}

export function deleteMenuItem(id) {
  return menuClient.delete(`/api/menu/${id}`);
}
