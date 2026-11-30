export const SKU_REGEX = /^[A-Z]{3}\d{5}$/;

export function formatPrice(price) {
  const num = Number(price);
  if (Number.isNaN(num)) return '0 ₫';
  return `${num.toLocaleString('vi-VN')} ₫`;
}

export function validateProductForm(values) {
  const errors = {};
  const trimmedName = typeof values.name === 'string' ? values.name.trim() : '';
  const sku = typeof values.sku === 'string' ? values.sku : '';
  const category = typeof values.category === 'string' ? values.category.trim() : '';
  const rawPrice = values.price === undefined || values.price === null ? '' : String(values.price).trim();
  const rawStock = values.stock === undefined || values.stock === null ? '' : String(values.stock).trim();

  if (!trimmedName) {
    errors.name = 'Tên sản phẩm là bắt buộc';
  } else if (trimmedName.length < 3 || trimmedName.length > 100) {
    errors.name = 'Tên sản phẩm phải từ 3 đến 100 ký tự';
  }

  if (!sku.trim()) {
    errors.sku = 'SKU là bắt buộc';
  } else if (!SKU_REGEX.test(sku)) {
    errors.sku = 'SKU phải gồm 3 chữ in hoa và 5 chữ số (ví dụ: ABC12345)';
  }

  if (!category) {
    errors.category = 'Vui lòng chọn danh mục';
  }

  const priceNum = Number(rawPrice);
  if (rawPrice === '' || Number.isNaN(priceNum) || priceNum <= 0) {
    errors.price = 'Giá phải là số lớn hơn 0';
  }

  const stockNum = Number(rawStock);
  if (rawStock === '' || Number.isNaN(stockNum) || !Number.isInteger(stockNum) || stockNum < 0) {
    errors.stock = 'Tồn kho phải là số nguyên không âm';
  }

  if (!['active', 'inactive'].includes(values.status)) {
    errors.status = 'Trạng thái không hợp lệ';
  }

  return errors;
}
