# ChangeLab

ChangeLab là dự án song song của khóa học tái xây dựng changedetection.io từ nguyên lý. Mỗi bài học thêm một mảnh chạy được vào đây.

## Bài 00

Walking skeleton hiện tại cung cấp:

- HTTP server tối thiểu bằng module chuẩn của Node.js.
- Health endpoint tại `GET /health`.
- Type checking nghiêm ngặt bằng TypeScript.
- Integration test chạy qua một TCP port thật bằng Vitest.

## Lệnh

```powershell
pnpm install --frozen-lockfile
pnpm check
pnpm start
```

Server mặc định lắng nghe tại `http://127.0.0.1:3100`.
