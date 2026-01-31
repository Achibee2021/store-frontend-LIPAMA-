import Axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
export const api = Axios.create({
  baseURL:BASE_URL,
  withCredentials: true
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && originalRequest.url.includes("/auth/refresh")) {
      console.log("Refresh token expired. Loggin out....")
      localStorage.clear();
      window.location.href = "/login";
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const response = await api.post("/auth/refresh");

        const newAccessToken = response.data.access_token;
        localStorage.setItem("authToken", newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);

      } catch (refreshError) {

        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }

    }
    return Promise.reject(error);
  }
);