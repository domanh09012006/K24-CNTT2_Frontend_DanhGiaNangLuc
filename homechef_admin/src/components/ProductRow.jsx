import { categoryNames } from '../data/sample.js';
import { formatPrice } from '../utils/productUtils.js';

export default function ProductRow({
  product,
  categoryMap = categoryNames,
  onEdit,
  onDelete,
}) {
  const categoryLabel =
    categoryMap[product.category] ||
    categoryNames[product.category] ||
    product.category;
  const isOutOfStock = Number(product.stock) === 0;
  const isActive = product.status === 'active';

  return (
    <tr data-testid="product-row">
      <td data-label="Tên" className="cell-name">
        {product.name}
      </td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{categoryLabel}</td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {isOutOfStock ? (
          <span className="stock-out">Cháy hàng</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span
          data-testid="product-status"
          className={`status-badge ${isActive ? 'status-active' : 'status-inactive'}`}
        >
          {isActive ? 'Đang bày bán' : 'Tạm ngưng bán'}
        </span>
      </td>
      <td data-label="Thao tác" className="cell-actions">
        <div className="action-buttons">
          <button
            type="button"
            className="btn-edit"
            onClick={() => onEdit?.(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            className="btn-delete"
            onClick={() => onDelete?.(product)}
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
}
