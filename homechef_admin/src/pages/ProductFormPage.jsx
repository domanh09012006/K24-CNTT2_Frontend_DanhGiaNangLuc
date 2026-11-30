import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductForm from '../components/ProductForm.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [categories, setCategories] = useState([]);
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function loadFormData() {
      setLoading(true);
      setLoadError(null);

      try {
        const categoriesPromise = api.get('/categories', {
          signal: controller.signal,
        });
        const productPromise = isEdit
          ? api.get(`/products/${id}`, { signal: controller.signal })
          : Promise.resolve(null);

        const [catRes, prodRes] = await Promise.all([
          categoriesPromise,
          productPromise,
        ]);

        if (ignore) return;
        setCategories(Array.isArray(catRes.data) ? catRes.data : []);

        if (isEdit && prodRes?.data) {
          const product = prodRes.data;
          setInitialValues({
            name: product.name ?? '',
            sku: product.sku ?? '',
            category: product.category ?? '',
            price: product.price !== undefined ? String(product.price) : '',
            stock: product.stock !== undefined ? String(product.stock) : '',
            status: product.status ?? 'active',
          });
        } else {
          setInitialValues({
            name: '',
            sku: '',
            category: '',
            price: '',
            stock: '',
            status: 'active',
          });
        }
      } catch (err) {
        const isCanceled =
          err.name === 'CanceledError' ||
          err.code === 'ERR_CANCELED' ||
          controller.signal.aborted;
        if (!isCanceled && !ignore) {
          if (err.response?.status === 404) {
            setLoadError('Không tìm thấy sản phẩm');
          } else {
            setLoadError(
              err.response?.data?.message || err.message || 'Không thể tải dữ liệu',
            );
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadFormData();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [id, isEdit]);

  async function handleSubmit(payload) {
    if (isEdit) {
      await api.put(`/products/${id}`, payload);
      showToast('Đã cập nhật sản phẩm');
    } else {
      await api.post('/products', payload);
      showToast('Đã thêm sản phẩm');
    }
    navigate('/products');
  }

  return (
    <section className="form-page">
      <div className="page-header">
        <h1>{isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h1>
      </div>

      {loading && (
        <div className="state-box" data-testid="loading">
          Đang tải dữ liệu...
        </div>
      )}

      {!loading && loadError && (
        <div className="state-box state-error" data-testid="error-message">
          <p>{loadError}</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/products')}
          >
            Quay lại danh sách
          </button>
        </div>
      )}

      {!loading && !loadError && initialValues && (
        <ProductForm
          initialValues={initialValues}
          categories={categories}
          submitLabel={isEdit ? 'Cập nhật' : 'Lưu sản phẩm'}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/products')}
        />
      )}
    </section>
  );
}
