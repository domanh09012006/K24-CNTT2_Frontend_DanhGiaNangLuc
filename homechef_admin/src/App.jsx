// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import ProductTable from './components/ProductTable.jsx';
export default function App() {
  return
  <div>
    <header>
      HomeChef Admin
    </header>
    <main>
      <Routes>
        <Route path="/" element={<ProductTable />} />
      </Routes>
    </main>
  </div>
}
