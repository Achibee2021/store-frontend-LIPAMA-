import {api} from './apiClient'

export const getCategories = () => api.get("/categories/");

export const createCategories = (data) => api.post("/categories/", data);

export const updateCategories = (id, data) => api.put(`/categories/ ${id}`, data);

export const removeCategories = (id) => api.delete(`/categories/ ${id}`);