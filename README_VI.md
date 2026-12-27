# NB SA1 Manufacturing Efficiency — Source v15

Mã nguồn phiên bản 15, xuất ngày 27/12/2026 (Asia/Bangkok).
Website: https://nb-sa1-manufacturing-monthly.workspace-663112.chatgpt.site
Source commit: 1ad2da534c7e4e6fb5a6418115745264b4aad368

## Chạy trên máy tính

Cài Node.js 22 trở lên. Mở terminal trong thư mục này:

```sh
npm run dev
```

Mở http://localhost:4173. Dừng bằng Ctrl+C.
Không cần npm install: ứng dụng không có thư viện npm phụ thuộc.
Script phát triển dùng thư mục /tmp/nb-sa1-preview-v2 để giữ dữ liệu tải lên; trên Windows có thể dùng WSL để chạy nguyên trạng.
Không mở trực tiếp web/index.html bằng cách nhấp đúp: dashboard cần API /api/dataset và /api/refresh.

## Kiểm tra và build

```sh
npm test
npm run build
```

Bản Worker được tạo tại dist/server/index.js. Các file trong web/ được nhúng vào bản build.

## Chức năng hiện có

- 5 trang: Tổng quan, Auto Cut, Computer Stitching, Auto Printing, Adhesive Application.
- KPI từ Executive Summary; Detail theo model, phân loại thủ công/tự động/khác OIB khi nguồn có OIB.
- Bộ lọc tháng, quý, nửa năm, tổng năm và lũy kế; bộ lọc riêng của từng trang.
- Tải bộ 4 file Excel và Refresh; xuất CSV, in/lưu PDF.
- VI / EN / KO; Theme Light / Dark; biểu tượng người để hiện/ẩn chú thích.
- Trình chiếu: phím trái/phải chuyển vòng qua 5 trang, Esc để thoát, giữ lựa chọn và bộ lọc.
- Đường mục tiêu nét đứt màu cam trên biểu đồ xu hướng của 4 hạng mục.
- Auto Printing dùng bản cập nhật 2026Y SA1 Auto Printing Implementation(1).xlsx, 427 công đoạn / 53 model.

## Cấu trúc

- web/: giao diện HTML, CSS, JavaScript, bản dịch và dữ liệu khởi tạo data.json.
- worker/index.mjs: API đọc/lưu dữ liệu, kiểm tra đầu vào và chống ghi đè cập nhật đồng thời.
- scripts/dev.mjs: máy chủ chạy tại máy tính; lưu dữ liệu tạm trên đĩa.
- scripts/build.mjs: tạo bản Worker triển khai.
- tests/: bộ kiểm tra KPI, bộ lọc, import, Detail, bản dịch và trình chiếu.
- .openai/hosting.json: cấu hình dự án Sites hiện tại và binding R2 BUCKET.
- dist/server/index.js: bản Worker đã build của phiên bản xuất.

## Triển khai

Bản production sử dụng Cloudflare Worker với R2 binding tên BUCKET. Dữ liệu tải lên được lưu trong R2 dưới key monthly-dataset-v2.json. Nền tảng Sites quản lý quyền truy cập của website hiện tại.
Khi triển khai ra ngoài Sites, cấu hình Worker/R2 và lớp đăng nhập/quyền truy cập phù hợp cho dữ liệu nội bộ. Sao chép riêng mã nguồn không mang theo cấu hình xác thực của nền tảng.
Khi tạo một website mới trên Sites, cần dùng project_id mới thay cho ID của website hiện tại trong manifest; giữ ID cũ chỉ khi cập nhật chính website hiện tại.

## Phạm vi dữ liệu đi kèm

web/data.json là bản dữ liệu khởi tạo trong mã nguồn của phiên bản 15, gồm cập nhật Auto Printing mới. File ZIP không phải bản sao lưu riêng của kho R2 và không bao gồm các file Excel gốc. Nếu đã tải thêm dữ liệu lên website sau phiên bản này, cần sao lưu dữ liệu đó riêng.
Không kèm thông tin đăng nhập, token, .git hoặc bộ nhớ tạm của môi trường phát triển.
