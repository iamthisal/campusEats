import { createApiClient } from "./axiosClient";

const USER_API_BASE_URL = import.meta.env.VITE_USER_API_URL || "http://localhost:5066";
const userClient = createApiClient(USER_API_BASE_URL);

export function loginUser(email, password) {
  return userClient.post("/api/auth/login", { email, password });
}

export function registerUser(name, email, password) {
  return userClient.post("/api/auth/register", { name, email, password });
}

export function getCurrentUser() {
  return userClient.get("/api/auth/me");
}
