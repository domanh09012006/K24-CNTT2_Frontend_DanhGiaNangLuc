import { useEffect, useRef, useState } from 'react';
import { validateProductForm } from '../utils/productUtils.js';

const DEFAULT_VALUES = {
  name: '',
  sku: '',
  category: '',
  price: '',
  stock: '',
  status: 'active',
};

export default function ProductForm({
  initialValues,
  categories = [],
  submitLabel = 'Lưu sản phẩm',
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (initialValues) {
      setValues({ ...DEFAULT_VALUES, ...initialValues });
    }
  }, [initialValues]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (submitError) setSubmitError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    const validationErrors = validateProductForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');

    const payload = {
      name: values.name.trim(),
      sku: values.sku,
      category: values.category,
      price: Number(values.price),
      stock: Number(values.stock),
      status: values.status,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      const status = err.response?.status;
      const serverData = err.response?.data;
      if (status === 409) {
        const field = serverData?.field || 'sku';
        const message = serverData?.message || 'SKU đã tồn tại';
        setErrors((prev) => ({ ...prev, [field]: message }));
      } else if (status === 400 && serverData?.field) {
        setErrors((prev) => ({ ...prev, [serverData.field]: serverData.message }));
      } else {
        setSubmitError(serverData?.message || err.message || 'Không thể lưu sản phẩm');
      }
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form
      className="product-form"
      data-testid="product-form"
      onSubmit={handleSubmit}
      noValidate
    >
      {submitError && (
        <div className="form-submit-error" data-testid="error-message">
          {submitError}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">Tên sản phẩm</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          placeholder="Nhập tên sản phẩm"
        />
        {errors.name && (
          <p className="field-error" data-testid="field-error-name">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="sku">SKU</label>
        <input
          id="sku"
          name="sku"
          type="text"
          value={values.sku}
          onChange={handleChange}
          placeholder="Ví dụ: ABC12345"
        />
        {errors.sku && (
          <p className="field-error" data-testid="field-error-sku">
            {errors.sku}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="category">Danh mục</label>
        <select
          id="category"
          name="category"
          value={values.category}
          onChange={handleChange}
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="field-error" data-testid="field-error-category">
            {errors.category}
          </p>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="price">Giá (₫)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            value={values.price}
            onChange={handleChange}
            placeholder="Ví dụ: 890000"
          />
          {errors.price && (
            <p className="field-error" data-testid="field-error-price">
              {errors.price}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="stock">Tồn kho</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={values.stock}
            onChange={handleChange}
            placeholder="Ví dụ: 10"
          />
          {errors.stock && (
            <p className="field-error" data-testid="field-error-stock">
              {errors.stock}
            </p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="status">Trạng thái</label>
        <select
          id="status"
          name="status"
          value={values.status}
          onChange={handleChange}
        >
          <option value="active">Đang bày bán</option>
          <option value="inactive">Tạm ngưng bán</option>
        </select>
        {errors.status && (
          <p className="field-error" data-testid="field-error-status">
            {errors.status}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          Hủy
        </button>
        <button
          type="submit"
          className="btn-primary"
          data-testid="submit-button"
          disabled={submitting}
        >
          {submitting ? 'Đang lưu...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
