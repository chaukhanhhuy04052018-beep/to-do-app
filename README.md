# NB SA1 Dashboard — GitHub → Vercel

Bản chuyển đổi v16 từ Dashboard NB SA1 v15, giữ nguyên giao diện và chức năng báo cáo. Source này dành riêng cho Vercel, không phải bộ Windows portable.

## Cấu trúc triển khai

- Giao diện 5 trang: web/ (VI/EN/KO, Theme, trình chiếu trái/phải, model Detail, bộ lọc và biểu đồ mục tiêu).
- api/index.mjs: Vercel Function dùng Node.js 22.
- server/vercel-app.mjs: bảo vệ đăng nhập, xử lý request và nén dữ liệu.
- server/blob-bucket.mjs: dữ liệu lưu trong Vercel Blob Private, có điều kiện ETag chống ghi đè cập nhật đồng thời.
- worker/index.mjs: nghiệp vụ KPI, kiểm tra batch và cập nhật dữ liệu đã có.
- scripts/build-vercel.mjs: nhúng giao diện và dữ liệu gốc vào server/generated-assets.mjs. Thư mục public chỉ chứa trang 404 chung, không có dữ liệu báo cáo.

## 1. Đưa source lên GitHub

1. Giải nén ZIP này.
2. Tại GitHub, tạo repository mới, ví dụ nb-sa1-dashboard. Chọn **Private** vì source có dữ liệu báo cáo NB.
3. Mở repo, chọn **Add file → Upload files**.
4. Tải các file/thư mục BÊN TRONG thư mục source lên gốc repo. package.json, package-lock.json, vercel.json, api, server, web, worker, scripts, tests phải cùng ở gốc.
5. Bấm Commit changes. Không chỉ tải mỗi file ZIP lên GitHub.

Nếu dùng Git trên máy, chạy trong thư mục đã giải nén, thay đường link bên dưới bằng repo thực tế:

    git init
    git add .
    git commit -m "Prepare NB SA1 Dashboard for Vercel"
    git branch -M main
    git remote add origin https://github.com/TEN_TAI_KHOAN/nb-sa1-dashboard.git
    git push -u origin main

Không đưa mật khẩu, Blob token, .env thật hoặc dữ liệu tạm trên máy vào repo. File .env.example chỉ chứa tên biến và giá trị trống.

## 2. Import repo vào Vercel

1. Đăng nhập https://vercel.com bằng tài khoản của anh.
2. Chọn Add New → Project, kết nối GitHub và Import repo vừa tạo.
3. Dùng các thiết lập (vercel.json đã khai báo sẵn):

| Mục | Giá trị |
| --- | --- |
| Framework Preset | Other |
| Root Directory | ./ |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | public |
| Node.js | 22.x |

4. Trong Environment Variables, thêm:

| Biến | Giá trị |
| --- | --- |
| DASHBOARD_USERNAME | nb (hoặc tên đăng nhập anh chọn) |
| DASHBOARD_PASSWORD | Mật khẩu riêng ít nhất 12 ký tự, chỉ nhập vào Vercel |

5. Deploy để tạo project. Bước Storage tiếp theo cần hoàn tất trước khi báo cáo đọc/lưu được dữ liệu.

## 3. Tạo kho lưu dữ liệu để Refresh hoạt động

1. Trong project Vercel, mở tab Storage → Create Storage → Blob.
2. Chọn access **Private**, đặt tên ví dụ nb-sa1-data.
3. Connect store với project. Chọn thêm biến read-write token cho kết nối để Vercel tạo **BLOB_READ_WRITE_TOKEN** (đúng tên, không thêm prefix khác).
4. Chọn các môi trường sẽ dùng, thường Production và Preview.
5. Mở Deployments, Redeploy bản mới nhất để nạp biến môi trường.

Bản này yêu cầu Blob Private. Không dùng Public store cho dữ liệu này. Không nhập Blob token vào trình duyệt, mã frontend hoặc GitHub.

## 4. Mở và kiểm tra

- Mở URL .vercel.app sau khi deploy thành công. Trình duyệt yêu cầu đăng nhập bằng username/password đã đặt.
- Kiểm tra 5 trang; Auto Cut tháng 11 là 83,49%, Auto Printing tháng 11 là 39,61%.
- Auto Printing Detail có 427 công đoạn / 53 model theo file cập nhật gần nhất.
- Thử VI/EN/KO, Light/Dark, bộ lọc quý/nửa năm/năm, click model và trình chiếu trái/phải.
- Tải đủ 4 file Excel có cùng năm/phạm vi tháng, rồi Refresh cập nhật. Sau đó tải lại trang để xác nhận dữ liệu đã lưu.
- Khi có hai phiên cập nhật cùng lúc, phiên dùng ETag cũ sẽ bị từ chối để tránh ghi đè. Nhấn Refresh để lấy dữ liệu mới trước khi thử lại.

## Dữ liệu ban đầu, Preview và lần triển khai sau

- web/data.json là dữ liệu khởi tạo từ bản v15. Gói không tự sao chép dữ liệu đã tải thêm vào bản Windows hoặc kho R2 của website Sites.
- Sau lần Refresh cập nhật đầu tiên, Vercel Blob giữ bản đã lưu qua các lần deploy; deploy source mới không tự ghi đè Blob.
- Production lưu dưới nb-sa1/production/. Preview mặc định dùng thư mục riêng theo commit để không ghi lên dữ liệu production.
- Không đặt DATASET_NAMESPACE trùng nhau giữa Preview và Production trừ khi anh chủ động muốn chia sẻ cùng kho dữ liệu.

## Giới hạn và truyền dữ liệu

Excel được đọc ngay trên trình duyệt. Batch JSON sau khi kiểm tra được nén gzip/base64 rồi gửi đến Function, không gửi nguyên 4 file Excel lên server. Giới hạn hiện tại: tối đa 10 MB JSON sau giải nén, tối đa 4 MB request đã đóng gói. Chrome/Edge hiện đại hỗ trợ nén; trình duyệt thiếu hỗ trợ vẫn gửi JSON trực tiếp nếu dưới giới hạn.
Phản hồi JSON có thể nén gzip. Không lưu dữ liệu vào ổ đĩa /tmp hoặc filesystem của Vercel.

## Cập nhật source sau này

Sửa code rồi commit/push lên nhánh main. Khi repo đã kết nối, Vercel tự tạo deployment mới. Nhánh khác dùng Preview và dữ liệu tách riêng như trên.
Không thay repo GitHub thành Public nếu chưa xem lại dữ liệu khởi tạo trong web/data.json và server/generated-assets.mjs.

## Kiểm tra tại máy phát triển

    npm ci
    npm test
    npm run build

Có thể dùng Vercel CLI sau khi liên kết project và biến môi trường để thử Vercel dev. Gói không kèm Node portable hoặc token truy cập tài khoản.

## Chẩn đoán nhanh

| Triệu chứng | Kiểm tra |
| --- | --- |
| Configure DASHBOARD_PASSWORD | Thêm mật khẩu >=12 ký tự vào Vercel Environment Variables và Redeploy |
| Đăng nhập lặp lại | Username/password đúng với môi trường deployment đang mở |
| Chưa tải được dữ liệu / không lưu được | Blob Private đã kết nối, biến BLOB_READ_WRITE_TOKEN đã có, đã Redeploy |
| Trang 404 thay vì Dashboard | package.json và vercel.json ở gốc repo; Root ./, Output public; file api/index.mjs đã được tải lên |
| Lỗi payload lớn | Dùng Chrome/Edge mới; kiểm tra batch không vượt giới hạn ở trên |
| Ghi đè bị từ chối / 409 | Nhấn Refresh để tải phiên bản mới nhất trước khi cập nhật lại |

## Phạm vi xác minh

Đã build và kiểm tra nghiệp vụ, bảo vệ tài sản/API bằng mật khẩu, định dạng nén, lưu/đọc qua các instance, cập nhật có điều kiện và tách namespace Preview/Production bằng SDK giả lập.
Chưa deploy trực tiếp lên tài khoản Vercel của anh hoặc thử với Blob store thật vì chưa có kết nối tài khoản và repo đích.

## Tài liệu chính thức

- https://vercel.com/docs/git/vercel-for-github
- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/docs/vercel-blob/using-blob-sdk
- https://vercel.com/docs/environment-variables
