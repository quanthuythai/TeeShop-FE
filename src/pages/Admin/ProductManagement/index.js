import React, { useState, useEffect, useCallback } from 'react';
import { getProductsApi } from '../../../api/product';
import { useToast } from '../../../contexts/ToastContext';
import Button from '../../../components/Button';
import './ProductManagement.css';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: 10,
        totalPages: 0,
        totalElements: 0,
    });
    const { showError } = useToast();

    const fetchProducts = useCallback(async (page, pageSize) => {
        setIsLoading(true);
        try {
            const res = await getProductsApi({ page, pageSize });
            const items = Array.isArray(res?.data) ? res.data : (Array.isArray(res) ? res : []);
            setProducts(items);
            const meta = res?.paginate || {};
            setPagination(prev => ({
                ...prev,
                page: meta.page ?? page,
                pageSize: meta.pageSize ?? pageSize,
                totalPages: meta.totalPage ?? 0,
                totalElements: meta.totalItem ?? 0,
            }));
        } catch (error) {
            showError(error.message || 'Không thể tải danh sách sản phẩm.');
            setProducts([]);
        } finally {
            setIsLoading(false);
        }
    }, [showError]);

    useEffect(() => {
        fetchProducts(pagination.page, pagination.pageSize);
    }, [pagination.page, pagination.pageSize, fetchProducts]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            setPagination(prev => ({ ...prev, page: newPage }));
        }
    };

    const handleAddProduct = () => {
        console.log("Action: Add new product");
    };

    const handleEditProduct = (id) => {
        console.log(`Action: Edit product with ID ${id}`);
    };

    const handleDeleteProduct = (id) => {
        console.log(`Action: Delete product with ID ${id}`);
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <div className="product-management-container">
            <div className="page-header">
                <h1>Quản lý Sản phẩm</h1>
                <Button variant="primary" onClick={handleAddProduct}>
                    Thêm sản phẩm
                </Button>
            </div>

            <div className="product-table-container">
                {isLoading ? (
                    <div className="loading-state">Đang tải dữ liệu...</div>
                ) : products.length > 0 ? (
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>Tên sản phẩm</th>
                                <th>Giá tiền</th>
                                <th>Trạng thái</th>
                                <th>Danh mục</th>
                                <th>Ngày tạo</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{(() => {
                                        const variants = Array.isArray(product.productVariants) ? product.productVariants : [];
                                        if (variants.length === 0) return '-';
                                        const prices = variants
                                            .map(v => typeof v?.price === 'number' ? v.price : undefined)
                                            .filter(v => typeof v === 'number');
                                        if (prices.length === 0) return '-';
                                        const min = Math.min(...prices);
                                        const max = Math.max(...prices);
                                        if (min === max) return formatCurrency(min);
                                        return `${formatCurrency(min)} - ${formatCurrency(max)}`;
                                    })()}</td>
                                    <td>{product.status}</td>
                                    <td>{Array.isArray(product.categories) ? product.categories.join(', ') : 'N/A'}</td>
                                    <td>{product.createdAt}</td>
                                    <td className="action-buttons">
                                        <Button variant="outline" size="small" onClick={() => handleEditProduct(product.id)}>Sửa</Button>
                                        <Button variant="danger" size="small" onClick={() => handleDeleteProduct(product.id)}>Xoá</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="empty-state">Không tìm thấy sản phẩm nào.</div>
                )}
            </div>

            {pagination.totalPages > 0 && (
                <div className="pagination-controls">
                    <span>
                        Hiển thị {products.length} trên tổng số {pagination.totalElements} kết quả
                    </span>
                    <div className="page-buttons">
                        <Button
                            onClick={() => handlePageChange(pagination.page - 1)}
                            disabled={pagination.page <= 1}
                        >
                            Trước
                        </Button>
                        <span>Trang {pagination.page} / {pagination.totalPages}</span>
                        <Button
                            onClick={() => handlePageChange(pagination.page + 1)}
                            disabled={pagination.page >= pagination.totalPages}
                        >
                            Sau
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductManagement;