# Tái xây dựng changedetection.io — Resources

## Knowledge

- [Repository snapshot — changedetection.io 0.55.8, commit aac6fcf](https://github.com/dgtlmoon/changedetection.io/tree/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0)
  Nguồn chân lý cố định của khóa học. Dùng để mọi nhận định kiến trúc không trôi theo nhánh `master`.
- [README tại commit khóa](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/README.md)
  Hợp đồng sản phẩm, use case, lựa chọn fetcher, filter, notification, API và cách triển khai mà dự án công bố.
- [Composition root và CLI](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/changedetectionio/__init__.py)
  Dùng để lần startup, tạo datastore/app, batch mode và shutdown.
- [Worker pipeline](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/changedetectionio/worker.py)
  Nguồn chính cho luồng queue → fetcher → processor → snapshot → notification và các nhánh lỗi.
- [Text/JSON processor](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/changedetectionio/processors/text_json_diff/processor.py)
  Dùng để nghiên cứu thứ tự chuẩn hóa, filter, checksum, condition và phát hiện thay đổi.
- [Watch domain model](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/changedetectionio/model/Watch.py)
  Dùng cho state, history, retention, artifact và config resolution của một watch.
- [OpenAPI specification](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/docs/api-spec.yaml)
  Contract chính thức để xây parity test cho REST API.
- [Dockerfile và runtime dependencies](https://github.com/dgtlmoon/changedetection.io/blob/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0/Dockerfile)
  Dùng để hiểu topology triển khai, optional dependency, multi-architecture và browser service.
- [Playwright — Supported languages](https://playwright.dev/docs/languages)
  Nguồn chính thức cho lựa chọn SDK: TypeScript/JavaScript, Python, Java và .NET; không liệt kê Go.
- [Playwright BrowserType API](https://playwright.dev/docs/api/class-browsertype)
  Nguồn chính cho launch, Playwright protocol, CDP và các đánh đổi khi kết nối browser từ xa.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro)
  Nguồn chính thức cho type system và module semantics được dùng trong ChangeLab.
- [Node.js 24 API documentation](https://nodejs.org/download/release/latest-v24.x/docs/api/all.html)
  Nguồn chính thức cho runtime, event loop, streams, worker threads, filesystem và process lifecycle.

## Wisdom (Communities)

- [changedetection.io Issues](https://github.com/dgtlmoon/changedetection.io/issues)
  Dùng để quan sát failure mode ngoài đời, regression và các đánh đổi mà test đơn vị không thể hiện.
- [changedetection.io Discussions](https://github.com/dgtlmoon/changedetection.io/discussions)
  Dùng để kiểm tra giả định vận hành và nhận phản hồi từ người dùng hoặc maintainer khi cần wisdom thực tế.

## Gaps

- Tài liệu Go chính thức và benchmark methodology sẽ được tuyển chọn ngay trước cổng quyết định hiệu năng ở Module 9.
- Nguồn chính thức cho từng chuẩn HTTP, selector, diff, security và observability sẽ được bổ sung đúng module trước khi soạn bài tương ứng.
- Chưa có benchmark ChangeLab; mọi kết luận Go so với Node ở thời điểm này chỉ là giả thuyết cần đo.
