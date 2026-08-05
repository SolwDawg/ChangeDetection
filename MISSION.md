# Mission: Tái xây dựng changedetection.io từ nguyên lý

## Why
Hiểu bài toán, tư duy thiết kế, lý thuyết và các đánh đổi của changedetection.io đủ sâu để có thể tự thiết kế, triển khai, kiểm thử và vận hành một hệ thống tương đương bằng ngôn ngữ khác mà không sao chép máy móc mã Python.

## Success looks like
- Giải thích được toàn bộ luồng từ lịch kiểm tra đến fetch, chuẩn hóa, phát hiện thay đổi, lưu lịch sử và gửi thông báo.
- Tự phân rã hệ thống thành domain model, module và contract độc lập với framework hoặc ngôn ngữ.
- Xây được ChangeLab có HTTP fetcher, Playwright fetcher, filter/diff/history, scheduler/worker, API/UI và notification chạy thật.
- Dùng test, profiling và failure injection để chứng minh tính đúng, khả năng phục hồi và giới hạn hiệu năng.
- Biện minh được khi nào TypeScript đủ tốt và khi nào một thành phần đáng được tách hoặc viết bằng Go.

## Constraints
- Điểm xuất phát tự khai báo: JavaScript và TypeScript cơ bản; chưa có bằng chứng thực hành cho các mảng backend, concurrency, browser automation và vận hành.
- Bài giảng, giải thích và comment code dùng tiếng Việt; thuật ngữ gốc tiếng Anh được giữ khi cần chính xác.
- Đường triển khai ban đầu là TypeScript trên Node.js 24 để dùng Playwright chính thức; quyết định Go chỉ thay đổi sau benchmark, không dựa vào cảm giác.
- Mỗi bài nhỏ, dạy một ý, có kiểm tra hoặc kết quả chạy thật; kiến trúc luôn được diễn giải ở dạng trung lập ngôn ngữ.
- Khẳng định về project hoặc công nghệ phải dựa trên mã nguồn tại commit đã khóa hoặc tài liệu chính thức.

## Parallel project
có — **ChangeLab**: dịch vụ self-hosted theo dõi URL, thu thập bằng HTTP/Playwright, tạo lịch sử thay đổi và gửi webhook; được xây tăng dần trong thư mục `changelab/`.

- Người dùng đích: một cá nhân hoặc nhóm nhỏ tự host để theo dõi website và API.
- Hoàn thành khi: chạy được end-to-end, có API/UI tối thiểu, kiểm thử tự động, quan sát được, chịu được lỗi phổ biến và có báo cáo benchmark/parity.

## Out of scope
- Sao chép pixel-perfect toàn bộ giao diện hoặc tái tạo ngay mọi provider thông báo mà Apprise hỗ trợ.
- Xây SaaS thương mại multi-tenant, billing hoặc hạ tầng quy mô toàn cầu trước khi lõi single-tenant được chứng minh.
- Giữ tương thích từng chi tiết triển khai Python; khóa học ưu tiên hành vi, invariant và contract có thể chuyển ngôn ngữ.
