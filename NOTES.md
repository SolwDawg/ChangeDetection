# Ghi chú giảng dạy

## Người học

- Ngôn ngữ ưu tiên: tiếng Việt.
- Nền tự khai báo: JavaScript và TypeScript cơ bản.
- Mục tiêu: học toàn bộ kiến thức, tư duy và lý thuyết cần thiết để tự xây lại changedetection.io bằng ngôn ngữ khác.
- Cách học đã chọn: khóa thực hành nhiều phiên với dự án chạy song song.
- Cần bắt đầu từ nền tảng backend, async/concurrency, persistence, HTTP và testing; dùng checkpoint để tăng hoặc giảm độ chi tiết.

## Quyết định ban đầu

- Dự án song song: ChangeLab trong `changelab/`.
- Đường chính: TypeScript/Node.js vì người học đã có nền JS/TS và Playwright có SDK chính thức.
- Go không bị loại bỏ: Module 9 và capstone có cổng benchmark để quyết định giữ monolith TypeScript hay tách scheduler/HTTP worker hiệu năng cao.
- Không dạy theo thứ tự file. Mỗi bài xuất phát từ một vấn đề, invariant hoặc trade-off rồi mới đối chiếu mã nguồn tham chiếu.

## Môi trường đã quan sát ngày 2026-08-04

- Windows 11 Pro 64-bit.
- Git 2.52.0.windows.1.
- Node.js v24.12.0; npm 11.9.0; pnpm 11.9.0; Corepack 0.34.5.
- Python 3.12.10.
- Chưa phát hiện Go và Docker trên PATH.
- Repository sạch trên nhánh `master`, commit `aac6fcfa594f17511b8ff73e5eaa4f6c33899de0`.

## Nguyên tắc chấm

- Khi người học báo hoàn thành code: đọc file thật và chạy test thật.
- Chỉ tăng tốc khi có bằng chứng hiểu; không xem việc đã đọc nội dung là đã học.
- Không cài package, commit hoặc push nếu chưa có yêu cầu rõ cho hành động đó.
