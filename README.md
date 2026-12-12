# Portfolio Phạm Đình Thơ

Trang giới thiệu cá nhân, song ngữ Việt - Anh, viết bằng HTML/CSS/JS thuần. Không cần cài đặt hay build.

## Xem thử

Mở `index.html` bằng trình duyệt.

## Sửa nội dung

Toàn bộ chữ, sản phẩm, kinh nghiệm, học vấn và liên hệ nằm trong `content.js`.

- Chữ có hai ngôn ngữ: `{ vi: "...", en: "..." }`
- Sản phẩm: thêm mục mới vào `products`, kèm ảnh chụp màn hình máy tính (`web`) và điện thoại (`phone`)
- Ảnh cho từng nơi làm việc: bỏ ảnh vào `assets/`, rồi ghi đường dẫn vào `image` (tỉ lệ 16:9). Để trống thì trang dùng hình minh họa có sẵn
- Bốn mục đầu tiên trong `work` có biển hiệu đỏ trên dãy phố ở đầu trang

Nếu đổi tên hoặc nghề nghiệp, sửa thêm `<title>` và các thẻ `<meta>` trong `index.html`, vì Google và mạng xã hội đọc ở đó.

## Đưa lên mạng bằng Vercel

Đẩy code lên GitHub, vào [vercel.com/new](https://vercel.com/new), chọn repo này rồi bấm **Deploy**. Cấu hình đã có trong `vercel.json`, không cần chỉnh gì thêm.

`regions: ["sin1"]` là Singapore. Cài đặt này áp dụng cho Vercel Functions (API) nếu sau này có thêm. Trang tĩnh thì Vercel tự phát từ điểm CDN gần người xem.

## Đưa lên mạng bằng GitHub Pages

Đẩy code lên GitHub, vào **Settings > Pages**, chọn nhánh `main` và thư mục `/ (root)`.

## Cấu trúc

| File | Vai trò |
| --- | --- |
| `content.js` | Nội dung |
| `index.html` | Khung trang |
| `assets/style.css` | Màu sắc, bố cục, chế độ sáng và tối |
| `assets/illustrations.js` | Tranh phố và hình minh họa kinh nghiệm |
| `assets/main.js` | Đổ nội dung vào trang, đổi ngôn ngữ |
| `vercel.json` | Cấu hình deploy Vercel |
