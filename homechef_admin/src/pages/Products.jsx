import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ProductTable from '../components/ProductTable.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useProductSearch from '../hooks/useProductSearch.js';

const PAGE_LIMIT = 15;
const VALID_STATUSES = ['active', 'inactive'];

export default function Products() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const rawQ = searchParams.get('q') || '';
  const qParam = rawQ.trim();
  const categoryParam = searchParams.get('category') || '';
  const rawStatus = searchParams.get('status') || '';
  const statusParam = VALID_STATUSES.includes(rawStatus) ? rawStatus : '';
  const rawPageParam = searchParams.get('page');
  const parsedPage = Number(rawPageParam);
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const [searchInput, setSearchInput] = useState(rawQ);
  const [categories, setCategories] = useState([]);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const updateUrlParams = useCallback(
    (updates, replace = false) => {
      const next = new URLSearchParams(searchParams);
      if ('q' in updates) {
        const val = (updates.q || '').trim();
        if (val) next.set('q', val);
        else next.delete('q');
      }
      if ('category' in updates) {
        if (updates.category) next.set('category', updates.category);
        else next.delete('category');
      }
      if ('status' in updates) {
        if (updates.status) next.set('status', updates.status);
        else next.delete('status');
      }
      if ('page' in updates) {
        const nextPage = Number(updates.page);
        next.set('page', String(Number.isInteger(nextPage) && nextPage >= 1 ? nextPage : 1));
      }
      setSearchParams(next, { replace });
    },
    [searchParams, setSearchParams],
  );

  useEffect(() => {
    setSearchInput(rawQ);
  }, [rawQ]);

  useEffect(() => {
    if (rawPageParam !== null && (!Number.isInteger(parsedPage) || parsedPage < 1)) {
      updateUrlParams({ page: 1 }, true);
    }
  }, [rawPageParam, parsedPage, updateUrlParams]);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function loadCategories() {
      try {
        const res = await api.get('/categories', { signal: controller.signal });
        if (!ignore) {
          setCategories(Array.isArray(res.data) ? res.data : []);
        }
      } catch {
        // Ignore abort or fallback to id display if categories fail
      }
    }

    loadCategories();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const normalizedInput = searchInput.trim();
    if (normalizedInput === qParam) return;

    const timer = setTimeout(() => {
      updateUrlParams({ q: normalizedInput, page: 1 });
    }, 450);

    return () => clearTimeout(timer);
  }, [searchInput, qParam, updateUrlParams]);

  const { data: products, total, loading, error, reload } = useProductSearch({
    q: qParam,
    category: categoryParam,
    status: statusParam,
    page,
    limit: PAGE_LIMIT,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

  useEffect(() => {
    if (!loading && !error && total > 0 && page > totalPages) {
      updateUrlParams({ page: totalPages }, true);
    }
  }, [loading, error, total, page, totalPages, updateUrlParams]);

  const categoryMap = useMemo(() => {
    const map = {};
    for (const cat of categories) {
      map[cat.id] = cat.name;
    }
    return map;
  }, [categories]);

  function handleCategoryChange(event) {
    updateUrlParams({ category: event.target.value, page: 1 });
  }

  function handleStatusChange(event) {
    updateUrlParams({ status: event.target.value, page: 1 });
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;
    updateUrlParams({ page: nextPage });
  }

  function handleEdit(product) {
    navigate(`/products/${product.id}/edit`);
  }

  function handleDeleteClick(product) {
    setDeletingProduct(product);
  }

  async function handleConfirmDelete() {
    if (!deletingProduct || isDeleting) return;
    setIsDeleting(true);
    try {
      await api.delete(`/products/${deletingProduct.id}`);
      setDeletingProduct(null);
      showToast('Đã xóa sản phẩm');
      reload();
    } catch (err) {
      const message = err.response?.data?.message || 'Không thể xóa sản phẩm';
      showToast(message, 'error');
      setDeletingProduct(null);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <section className="products-page">
      <div className="page-header">
        <h1>Sản phẩm</h1>
        <button
          type="button"
          className="btn-primary"
          data-testid="add-button"
          onClick={() => navigate('/products/new')}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="filter-bar">
        <div className="filter-search">
          <input
            type="search"
            data-testid="search-input"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Tìm theo tên hoặc SKU..."
            aria-label="Tìm kiếm sản phẩm"
          />
        </div>

        <div className="filter-selects">
          <select
            data-testid="category-filter"
            value={categoryParam}
            onChange={handleCategoryChange}
            aria-label="Lọc theo danh mục"
          >
            <option value="">Tất cả</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            data-testid="status-filter"
            value={statusParam}
            onChange={handleStatusChange}
            aria-label="Lọc theo trạng thái"
          >
            <option value="">Tất cả</option>
            <option value="active">Đang bày bán</option>
            <option value="inactive">Tạm ngưng bán</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="state-box" data-testid="loading">
          Đang tải danh sách sản phẩm...
        </div>
      )}

      {!loading && error && (
        <div className="state-box state-error" data-testid="error-message">
          <p>{error}</p>
          <button
            type="button"
            className="btn-secondary"
            data-testid="retry-button"
            onClick={reload}
          >
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="state-box" data-testid="empty-state">
          Không tìm thấy sản phẩm nào.
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <ProductTable
          products={products}
          categoryMap={categoryMap}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      )}

      {!loading && !error && total > 0 && (
        <div className="pagination" data-testid="pagination">
          <button
            type="button"
            className="btn-secondary"
            data-testid="page-prev"
            disabled={page <= 1}
            onClick={() => handlePageChange(page - 1)}
          >
            Trước
          </button>
          <span className="page-current" data-testid="page-current">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            className="btn-secondary"
            data-testid="page-next"
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
          >
            Sau
          </button>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deletingProduct)}
        title="Xác nhận xóa sản phẩm"
        message={
          deletingProduct
            ? `Bạn có chắc chắn muốn xóa sản phẩm "${deletingProduct.name}" không?`
            : ''
        }
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingProduct(null)}
      />
    </section>
  );
}
