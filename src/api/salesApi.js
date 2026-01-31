import {api} from './apiClient'

export const getSales = () => api.get("/sales/");

export const createSales = (data) => api.post("/sales/", data);

export const updateSales = (id, data) => api.put(`/sales/ ${id}`, data);

export const removeSales = (id) => api.delete(`/sales/ ${id}`);

export const reprintReceipt = (id, pin=null) => api.get(`/sales/${id}/receipt`, {pin});

export const voidSale = (saleId, pin = null) => api.post(`/sales/${saleId}/void`, pin ? {pin} : {});