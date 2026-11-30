# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 04
- **Họ tên:**
- **Lớp:**
- **Link repository:** https://github.com/domanh09012006/K24-CNTT2_Frontend_DanhGiaNangLuc.git
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):** `54b448f P2: Giao dien` *(Lưu ý: commit `54b448f` chỉ là code P1 chưa hoàn chỉnh; toàn bộ các chỉnh sửa P1/P2/P3 bên dưới được thực hiện sau commit này)*
- **Phiên bản Node.js (gõ `node -v`):** v26.13.1

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

### Kiểm tra phần P1 đã làm ban đầu (trước khi chỉnh sửa)

#### Bảng kiểm tra P1 ban đầu

| STT | Yêu cầu | Trạng thái | File liên quan | Vấn đề cần xử lý |
|---|---|---|---|---|
| 1 | Header có chữ `HomeChef Admin`, có `<main>`, `<h1>` là `Sản phẩm`, nút `Thêm sản phẩm` (`data-testid="add-button"`) | Chưa đạt | `homechef_admin/src/App.jsx` | Dòng 5 viết `return` xuống dòng nên JS tự chèn dấu `;` (ASI), làm hàm `App` trả về `undefined` (màn hình trắng); chưa import `Routes`/`Route`; thiếu `<h1>Sản phẩm</h1>` và nút `data-testid="add-button"`. |
| 2 | Bảng dùng `<table>`, `<thead>`, `<tbody>`, đúng 7 cột theo thứ tự | Chưa đạt | `homechef_admin/src/components/ProductTable.jsx` | Thiếu `<thead>` và `<tbody>`; bọc các dòng con trong `<tr>...</tr>` (lồng `<tr>` trong `<tr>` gây cảnh báo `validateDOMNesting`); tiêu đề cột không dấu (`Ten`, `Danh muc`, `Gia`, `Ton kho`, `Trang thai`, `Thao tac`). |
| 3 | Nhận prop `products`, dùng `ProductRow` nhận prop `product`, hiển thị danh mục từ `categoryNames` | Chưa đạt | `homechef_admin/src/components/ProductTable.jsx`, `homechef_admin/src/components/ProductRow.jsx` | `ProductTable` viết sai tham số `(categoryMap = {}, onEdit, onDelete)` thiếu dấu `{}` destructuring và gán cứng `const products = sampleProducts`, bỏ qua prop `products`; truyền nhầm `onDelete={onEdit}`; `ProductRow` import `categoryNames` nhưng không dùng làm fallback nên hiển thị mã thô (`cookware`, `knife`). |
| 4 | Test tự kiểm tra (`data-testid="product-row"`, `data-testid="product-status"`) | Chưa đạt | `homechef_admin/src/components/ProductRow.jsx` | Thiếu `data-testid="product-row"` ở `<tr>` và `data-testid="product-status"` ở nhãn trạng thái; chạy `npm run tu-kiem-tra` ban đầu trượt 2/3 test. |
| 5 | Định dạng giá (`890.000 ₫`), trạng thái (`Đang bày bán` nền xanh / `Tạm ngưng bán` nền xám), `stock === 0` hiển thị `Cháy hàng` màu đỏ | Chưa đạt | `homechef_admin/src/components/ProductRow.jsx`, `homechef_admin/src/App.css` | Giá thiếu dấu cách trước `₫` và dùng chữ `đ`; tồn kho hiển thị `Con hang`/`Het hang` không dấu thay vì số lượng / `Cháy hàng` đỏ; trạng thái hiển thị `Hoat dong`/`Khong hoat dong` không dấu và chưa có badge nền xanh/xám; nút `Sua`/`Xoa` thiếu dấu. |
| 6 | Responsive dưới `768px` (dạng thẻ xếp dọc, không cuộn ngang tại `375px`) | Chưa đạt | `homechef_admin/src/App.css` | `App.css` ban đầu chỉ có 5 dòng style cho `body`, chưa có media query `< 768px` và chưa có bố cục thẻ cho mobile. |

#### Danh sách câu hỏi P1 phát hiện từ source code ban đầu

1. Trong `homechef_admin/src/App.jsx` (dòng 5–15): Lệnh `return` bị xuống dòng trước `<div>` và thiếu import `Routes`, `Route` từ `react-router-dom` là lỗi cú pháp/runtime khiến giao diện trắng hoàn toàn — có được sửa lại `return (...)`, chuyển sang trang `Products` và bổ sung các route `/products`, `/products/new`, `/products/:id/edit` hay không?
2. Trong `homechef_admin/src/components/ProductTable.jsx` (dòng 3–8, 11–32): Hàm nhận tham số thiếu ngoặc nhọn destructuring, không nhận prop `products`, thiếu `<thead>`/`<tbody>` và truyền `onDelete={onEdit}` — đây là lỗi code cần sửa hoàn toàn để nhận prop `{ products, categoryMap, onEdit, onDelete }`.
3. Trong `homechef_admin/src/components/ProductRow.jsx` (dòng 3, 11–16): Các nhãn tiếng Việt bị viết không dấu và sai nghiệp vụ (`Het hang` / `Con hang`, `Hoat dong` / `Khong hoat dong`, `890.000đ` thiếu khoảng trắng và ký hiệu `₫`), đồng thời thiếu `data-testid="product-row"` và `data-testid="product-status"` — xác nhận dùng `categoryNames` làm fallback khi `categoryMap` chưa được truyền (để `tu_kiem_tra.test.jsx` pass) trong khi P2/P3 truyền `categoryMap` từ API.
4. Trong `homechef_admin/src/App.jsx` và `ProductRow.jsx`: Nút thao tác xóa trong mockup `desktop.png` ghi `Xoá` trong khi đề bài viết `Xóa` — không ảnh hưởng tới `data-testid`, thống nhất dùng `Xóa` theo mô tả yêu cầu chức năng.

#### Các lỗi P1 đã xử lý
- Sửa `src/App.jsx`: bọc layout `<header>HomeChef Admin</header>` và `<main>`, khai báo `Routes`/`Route` đầy đủ (`/`, `/products`, `/products/new`, `/products/:id/edit`).
- Sửa `src/components/ProductTable.jsx`: nhận đúng destructured props `{ products = [], categoryMap, onEdit, onDelete }`, dùng `<table>`, `<thead>`, `<tbody>`, đúng 7 cột tiếng Việt có dấu, truyền đúng `onDelete={onDelete}`.
- Sửa `src/components/ProductRow.jsx`: thêm `data-testid="product-row"`, `data-testid="product-status"`, `data-label` trên từng `<td>` cho responsive mobile, hiển thị tên danh mục (ưu tiên `categoryMap`, fallback `categoryNames`), giá dạng `890.000 ₫`, `Cháy hàng` màu đỏ khi `stock === 0`, badge `Đang bày bán` / `Tạm ngưng bán`.
- Sửa `src/App.css`: bổ sung toàn bộ CSS cho header đỏ `#b91c1c`, bảng, badge trạng thái, form, dialog, toast và media query `@media (max-width: 767px)` chuyển từng dòng thành thẻ xếp dọc, không tràn ngang ở `375px`.

---

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục homechef_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

### Ghi nhận kiểm tra & hoàn thiện P2

- **Các lỗi quan trọng đã phát hiện & xử lý:**
  - Ban đầu `src/pages/Products.jsx` và `src/utils/productUtils.js` là file rỗng (`0 bytes`), `src/context/` và `src/components/` chưa có form thêm/sửa, hộp thoại xác nhận xóa và toast thông báo.
  - Đã xây dựng `src/pages/Products.jsx` gọi `GET /api/products` (`page=1`, `limit=15`) và `GET /api/categories` qua `src/api/axiosClient.js`, không import `sample.js` trong trang P2/P3.
  - Bổ sung trạng thái `loading` (`data-testid="loading"`), trạng thái lỗi (`data-testid="error-message"` hiển thị `err.response?.data?.message` kèm nút `data-testid="retry-button"`), và trạng thái rỗng (`data-testid="empty-state"`).
- **Validation, API và xử lý lỗi:**
  - `src/utils/productUtils.js` kiểm tra: `name` bắt buộc 3–100 ký tự sau `trim()`, `sku` theo `/^[A-Z]{3}\d{5}$/`, `category` bắt buộc chọn, `price > 0`, `stock` số nguyên `>= 0`, `status` hợp lệ (`active`/`inactive`). Lỗi hiển thị ngay dưới từng trường với `data-testid="field-error-<tên trường>"`; nếu không hợp lệ thì dừng trước khi gọi API.
  - `src/components/ProductForm.jsx` khóa nút `data-testid="submit-button"` và chặn submit kép bằng `submittingRef` khi đang gửi; giữ nguyên dữ liệu đã nhập và hiển thị thông báo server ở `field-error-sku` khi API trả `409`.
  - `src/pages/ProductFormPage.jsx` dùng chung `ProductForm` cho `/products/new` (`POST /api/products`) và `/products/:id/edit` (`GET /api/products/:id` + `PUT /api/products/:id`); hiển thị `Không tìm thấy sản phẩm` khi API trả `404`.
  - `src/components/ConfirmDialog.jsx` (`confirm-dialog`, `confirm-yes`, `confirm-no`) thay thế hoàn toàn `window.confirm`/`alert`; hủy đóng hộp thoại không gọi API, đồng ý gọi `DELETE /api/products/:id`, hiện toast và tải lại danh sách.
  - `src/context/ToastContext.jsx` hiển thị toast `Đã thêm sản phẩm`, `Đã cập nhật sản phẩm`, `Đã xóa sản phẩm` khi thao tác thành công.
- **Kết quả kiểm chứng thực tế:**
  - Đã test qua Vitest integration test (mock `axiosClient`) các ca: loading -> 500 -> retry -> empty-state, validation không gọi API, 409 giữ nguyên dữ liệu, chống double-submit, 404 trả thông báo `Không tìm thấy sản phẩm`, hộp thoại xóa `confirm-no`/`confirm-yes`.
  - Đã test trực tiếp qua Vite proxy (`http://localhost:5176/api/...`) nối `mock-api/server.js`: `GET /api/categories` trả 5 danh mục; `GET /api/products?page=1&limit=15` trả 15 sản phẩm (`total: 120`); `POST` trùng SKU `NOC00001` trả `409 { message: 'SKU đã tồn tại', field: 'sku' }`; `POST` hợp lệ trả `201` và đứng đầu trang 1 (`total: 121`); `PUT` trả `200`; `GET /api/products/99999` trả `404 { message: 'Không tìm thấy sản phẩm' }`; `DELETE` trả `204` (`total: 120`).
  - Đã test riêng `mock-api/server.js --mode loi` trên cổng 3102: trả về HTTP `500` với `{ message: 'Lỗi máy chủ, vui lòng thử lại' }`.

---

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API chậm bằng lệnh `npm run api:cham` và mở trang `/products`.
2. Gõ từ khoá `noi` vào ô tìm kiếm (`search-input`) và đợi khoảng 450ms để gửi request `GET /api/products?q=noi...` (request này bị server làm trễ 2,5 giây).
3. Ngay khi danh sách đang loading (trước khi đủ 2,5 giây), sửa nhanh từ khoá thành `dao` để gửi tiếp request `GET /api/products?q=dao...` (request này chỉ trễ 0,1 giây).
```

Kết quả hiển thị:

```text
Lúc ~0,55 giây sau khi gõ `dao`, danh sách hiển thị đúng các sản phẩm chứa `dao` (ví dụ "Dao kéo đa năng Pro"). Nhưng đến mốc 2,5 giây sau khi gõ `noi`, danh sách bị đổi ngược lại thành các sản phẩm chứa `noi` (ví dụ "Bộ nồi 3 chiếc Pro") dù ô tìm kiếm vẫn đang là `dao`.
```

Kết quả đúng:

```text
Danh sách phải giữ nguyên kết quả của từ khoá mới nhất (`dao`) và tuyệt đối không bị kết quả cũ của `noi` ghi đè khi response cũ về muộn hơn.
```

#### b) Vì sao hook hiển thị sai

Hook mẫu `src/ai/useProductSearch_ai.js` không sử dụng `AbortController` và không có biến cờ dọn dẹp (`cleanup flag`) trong `useEffect` nên khi tham số tìm kiếm thay đổi, request cũ (`q=noi`, trễ 2500ms) vẫn tiếp tục chạy song song với request mới (`q=dao`, trễ 100ms). Khi request `q=noi` hoàn thành muộn hơn, nó vẫn gọi `setData(res.data.data)` và `setTotal(res.data.total)`, ghi đè dữ liệu mới của `q=dao` (lỗi race condition / out-of-order response). Ngoài ra, hook cũ dùng `setError(err.message)` nên không lấy được thông điệp lỗi tiếng Việt từ `err.response?.data?.message`.

#### c) Hook đã sửa

> Chấm trực tiếp trên file `src/hooks/useProductSearch.js` và trang danh sách `src/pages/Products.jsx`.

- Tạo `src/hooks/useProductSearch.js` sử dụng `AbortController` truyền `signal` vào `api.get('/products', { params, signal })`.
- Trong cleanup function của `useEffect`: gán `ignore = true` và gọi `controller.abort()` để hủy request cũ ngay khi `q`, `category`, `status`, `page`, `limit` hoặc `reloadKey` thay đổi.
- Kiểm tra `err.name === 'CanceledError' || err.code === 'ERR_CANCELED' || controller.signal.aborted` để không hiển thị lỗi khi request bị chủ động hủy.
- Tách thông báo lỗi server từ `err.response?.data?.message || err.message` và trả thêm hàm `reload` phục vụ nút thử lại / cập nhật sau khi xóa.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI | Đoạn mã hoặc ý AI đưa ra (file) | Quyết định (giữ/sửa/loại bỏ) | Lý do | Bằng chứng kiểm chứng (chạy thử gì, kết quả) |
|---|---|---|---|---|---|
| 1 | Phân tích nguyên nhân lỗi của `src/ai/useProductSearch_ai.js` khi chạy `npm run api:cham` và viết lại `src/hooks/useProductSearch.js` dùng `AbortController` để chống ghi đè dữ liệu cũ. | Đề xuất dùng `useEffect` với `AbortController`, biến `ignore`, bỏ qua lỗi `ERR_CANCELED`/`CanceledError` và đọc `err.response?.data?.message` trong `homechef_admin/src/hooks/useProductSearch.js`. | Sửa | Ý tưởng dùng `AbortController` đúng trọng tâm, nhưng cần sửa bổ sung thêm `reload` callback cho nút `retry-button`/xóa sản phẩm và `trim()` từ khóa `q` để không gửi chuỗi toàn khoảng trắng. | Chạy Vitest test tái hiện race condition (`noi` resolve sau `dao`): hook cũ bị ghi đè sang `Nồi inox 3 đáy 24cm`, hook mới hủy request cũ (`signal.aborted === true`) và giữ đúng `Dao thái thịt Nhật`. Chạy trực tiếp `mock-api/server.js --mode cham`: `q=noi` mất `2520 ms` bị abort trả `AbortError`, `q=dao` trả về sau `231 ms` (`total: 24`). |
| 2 | Hướng dẫn đồng bộ 4 tham số `q`, `category`, `status`, `page` giữa UI và URL bằng `useSearchParams` (React Router v6), debounce 450ms ô tìm kiếm và xử lý nút Back/Forward. | Đề xuất lưu state `searchInput` riêng để debounce 450ms rồi gọi `setSearchParams`, đồng bộ ngược `searchInput` khi `q` trên URL thay đổi trong `homechef_admin/src/pages/Products.jsx`. | Sửa | Cần sửa điều kiện kiểm tra `normalizedInput === qParam` trước khi lập lịch `setTimeout` và dùng `replace: true` khi chuẩn hóa `page < 1` hoặc `page > totalPages`, tránh lặp vô hạn hoặc làm hỏng lịch sử Back/Forward của trình duyệt. | Chạy Vitest với `vi.useFakeTimers()`: gõ liên tục `n` -> `no` -> `noi` chỉ gửi 1 request sau 450ms với `q=noi`, URL cập nhật `q=noi&page=1`; truy cập `/products?page=-3` chuẩn hóa về `1 / 8`. |

## Ghi chú (không tính điểm)

- **Từ khóa chỉ chứa khoảng trắng (ví dụ `"   "`):** `searchInput.trim()` cho ra chuỗi rỗng `""`; `Products.jsx` không thêm tham số `q` lên URL và `useProductSearch.js` không gửi `q` rỗng lên API, giữ danh sách hiển thị đầy đủ sản phẩm như khi không lọc. Nếu đang tìm một từ khóa trước đó rồi xóa thành toàn khoảng trắng, sau 450ms debounce sẽ xóa `q` khỏi URL và quay về trang 1.
- **Tham số `page=-3`:** Khi đọc `searchParams.get('page')`, nếu không phải số nguyên dương (`!Number.isInteger(parsedPage) || parsedPage < 1`), trang mặc định được chuẩn hóa về `1` và đồng bộ lại URL thành `page=1` với `{ replace: true }`.
- **Tham số `page=999`:** Sau khi API trả về `total` (`totalPages = Math.max(1, Math.ceil(total / 15))`), nếu `total > 0 && page > totalPages`, `Products.jsx` tự động điều chỉnh `page` về trang cuối hợp lệ (`totalPages`, ví dụ `8 / 8` với 120 sản phẩm) bằng `setSearchParams(..., { replace: true })` thay vì hiển thị bảng trống sai ngữ cảnh.
- **Kết quả kiểm tra tự động & API đã thực hiện:**
  - `npm run tu-kiem-tra`: pass **3/3** test (`tu_kiem_tra/tu_kiem_tra.test.jsx`).
  - `npx vite build`: build thành công (`95 modules transformed`, không lỗi).
  - Vitest integration test (6 ca kiểm thử tạm thời ngoài git): pass **6/6** (P1 formatting/columns, P2 load/retry/empty/validation/409/404/delete, P3 debounce 450ms, URL sync, race condition AI hook vs hook mới).
  - Probe trực tiếp Vite proxy (`http://localhost:5176/api`) + `mock-api/server.js` (chế độ thường, `--mode cham`, `--mode loi`): xác nhận toàn bộ endpoint `/categories`, `/products` (GET/POST/PUT/DELETE, 404, 409, 500, độ trễ 2520ms vs 231ms).
  - Lưu ý: chưa mở được Chrome DevTools tự động do máy chưa bật remote debugging Chrome (`DevToolsActivePort` không tồn tại), nên cần mở trình duyệt kiểm tra trực quan thêm giao diện mobile `375px` và nút Back/Forward.
