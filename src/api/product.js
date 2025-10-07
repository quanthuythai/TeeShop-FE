import { http } from './http';

/**
 * Get products (admin) with pagination per Swagger `/api/v1/admin/product`.
 * Accepts 1-based page indexing (server examples use page=1).
 */
export const getProductsApi = ({ page = 1, pageSize = 10, categoriesIds } = {}) => {
    const qs = new URLSearchParams();
    if (page != null) qs.set('page', String(page));
    if (pageSize != null) qs.set('pageSize', String(pageSize));
    if (Array.isArray(categoriesIds)) {
        // append multiple query params for array
        categoriesIds.forEach((id) => qs.append('categoriesIds', String(id)));
    }
    return http.get(`/admin/product?${qs.toString()}`, { auth: true });
};

export const getProductDetailApi = (id) => {
    return http.get(`/admin/product/${encodeURIComponent(id)}`, { auth: true });
};

export const createProductApi = (payload) => {
    return http.post('/admin/product', payload, { auth: true });
};

export const updateProductApi = (id, payload) => {
    return http.put(`/admin/product/${encodeURIComponent(id)}`, payload, { auth: true });
};

export const updateProductStatusApi = (id, payload) => {
    return http.put(`/admin/product/${encodeURIComponent(id)}`, payload, { auth: true });
};

export const uploadProductImageApi = ({ fileName, contentType }) => {
    return http.post('/admin/product/image/upload', { fileName, contentType }, { auth: true });
};