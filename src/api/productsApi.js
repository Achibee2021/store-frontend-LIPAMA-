import {api} from './apiClient'

export const getProducts = () => api.get("/products/");

export const createProducts = (data) => api.post("/products/", data);

export const updateProducts = (id, data) => api.put(`/products/ ${id}`, data);

export const removeProducts = (id) => api.delete(`/products/ ${id}`);

export const getCategories = () => api.get("/categories/");

export const getSuppliers = () => api.get("/suppliers/");