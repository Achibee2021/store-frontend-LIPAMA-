import { api } from "./apiClient";

export const getCustomers = () => api.get("/customers/");

export const createCustomers = (data) => api.post("/customers/", data);

export const updateCustomers = (id, data) => api.put(`/customers/ ${id}`, data);

export const removeCustomers = (id) => api.delete(`/customers/ ${id}`);