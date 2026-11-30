import { categoryNames } from '../data/sample.js';
export default function ProductRow({ product, categoryMap = {}, onEdit, onDelete }) {
    const categoryLabel = categoryMap[product.category] || product.category;
    const isOutOfStock = product.stock === 0;
    const isActive = product.status === 'active';
    return (
        <tr>
            <td>{product.name}</td>
            <td>{product.sku}</td>
            <td>{categoryLabel}</td>
            <td>{product.price.toLocaleString('vi-VN') + 'đ'}</td>
            <td>{isOutOfStock ? 'Het hang' : 'Con hang'}</td>
            <td>{isActive ? 'Hoat dong' : 'Khong hoat dong'}</td>
            <td>
                <button onClick={() => onEdit(product)}>Sua</button>
                <button onClick={() => onDelete(product)}>Xoa</button>
            </td>
        </tr>
    );
}