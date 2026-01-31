import {api} from './apiClient'

export const getSuppliers = () => api.get("/suppliers/");

export const createSuppliers = (data) => api.post("/suppliers/", data);

export const updateSuppliers = (id, data) => api.put(`/suppliers/ ${id}`, data);

export const removeSuppliers = (id) => api.delete(`/suppliers/ ${id}`);
