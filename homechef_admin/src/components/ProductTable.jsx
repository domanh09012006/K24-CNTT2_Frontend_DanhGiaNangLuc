import ProductRow from "./ProductRow";
import sampleProducts from "../data/sample.js";
export default function ProductTable(
    categoryMap = {},
    onEdit,
    onDelete
) {
    const products = sampleProducts;
    return (
        <div className="product-table" >
            <table>
                <tr>
                    <th>Ten</th>
                    <th>SKU</th>
                    <th>Danh muc</th>
                    <th>Gia</th>
                    <th>Ton kho</th>
                    <th>Trang thai</th>
                    <th>Thao tac</th>
                </tr>
                <tr>
                    {products.map((product) => (
                        <ProductRow
                            key={product.id}
                            product={product}
                            categoryMap={categoryMap}
                            onEdit={onEdit}
                            onDelete={onEdit}
                        />
                    ))}
                </tr>
            </table>
        </div>
    )
}