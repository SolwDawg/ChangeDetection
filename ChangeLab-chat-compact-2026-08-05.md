# ChangeLab — bản compact của phiên chat `/teach`

> Thời điểm chụp trạng thái: 2026-08-05 07:55:31 +07:00  
> Workspace: `C:\Projects\changedetection.io`  
> Mục đích: đủ ngữ cảnh để mở một phiên chat mới và tiếp tục mà không phải khảo sát lại từ đầu.

## 1. Mục tiêu của người học

Người học muốn nắm **toàn bộ kiến thức, tư duy, lý thuyết và quyết định kỹ thuật** đằng sau dự án `changedetection.io`, để sau khóa học có thể tự tay xây lại một hệ thống tương đương bằng ngôn ngữ khác — không chỉ sao chép code.

Thông tin nền đã xác nhận:

- Trình độ hiện tại: JavaScript và TypeScript cơ bản.
- Muốn học bằng một dự án thực hành song song với việc đọc dự án gốc.
- Ưu tiên triển khai chính bằng **Node.js/TypeScript**.
- Về sau cần tích hợp **Playwright**.
- Không chọn Go theo cảm tính; giữ **hai cổng benchmark Go** để đo rồi mới quyết định phần nào đáng chuyển sang Go.
- Tên dự án thực hành đã duyệt: **ChangeLab**.

Câu chốt của người học:

> “Duyệt roadmap, TypeScript trước, giữ hai cổng benchmark Go và dùng tên ChangeLab.”

## 2. Quyết định kiến trúc và phương pháp học đã chốt

### Stack chính

- Node.js 24 + TypeScript.
- pnpm quản lý dependency và lockfile.
- Vitest cho kiểm thử.
- `tsx` để chạy TypeScript trong vòng lặp phát triển.
- Playwright sẽ được thêm ở module browser/fetcher, không thêm ngay từ Bài 00.
- Go chỉ được đưa vào tại hai cổng benchmark của roadmap, dự kiến ở **Bài 72** và **Bài 114**.

### Nguyên tắc ra quyết định Node hay Go

- TypeScript trước vì Playwright có SDK JavaScript/TypeScript chính thức và hệ sinh thái phù hợp với browser automation.
- Chưa kết luận Go nhanh hơn theo cách có ích cho sản phẩm.
- Chỉ cân nhắc tách/chuyển thành phần sang Go sau khi có workload, metric, baseline Node, benchmark tái lập được và ngưỡng thắng rõ ràng.
- Performance phải được đo theo bottleneck thật: CPU, memory, concurrency, queue throughput, browser startup, network latency hoặc serialization — không đo một microbenchmark không đại diện.

### Cách học

- Khóa học dùng skill `$teach` tại:
  `C:\Users\mikpr\.agents\skills\teach\SKILL.md`
- Mỗi bài phải có nhiệm vụ thực hành, giải thích “vì sao”, trade-off, sanity check, quiz và bằng chứng hoàn thành.
- Dùng project thật `ChangeLab` làm trục xuyên suốt.
- Không đánh dấu một bài là “đã học” chỉ vì trợ lý đã soạn hoặc tự chạy test; người học phải gửi bằng chứng của chính mình.
- Không cài dependency global.
- Không commit, stage hoặc push nếu người học chưa yêu cầu.

## 3. Snapshot của dự án gốc

- Repository: `C:\Projects\changedetection.io`
- Commit được khóa làm nguồn chân lý: `aac6fcfa594f17511b8ff73e5eaa4f6c33899de0`
- Phiên bản dự án gốc quan sát được: `0.55.8`
- `git describe`: `0.55.8-6-gaac6fcfa`
- Ngôn ngữ gốc chủ đạo: Python.

Các vùng code gốc đã được chọn làm nguồn nghiên cứu cho khóa học:

- Composition root/CLI: `changedetectionio/__init__.py`
- Worker pipeline: `changedetectionio/worker.py`
- Text/JSON processor: `changedetectionio/processors/text_json_diff/processor.py`
- Watch domain model: `changedetectionio/model/Watch.py`
- OpenAPI contract: `docs/api-spec.yaml`
- Runtime/deployment topology: `Dockerfile`

## 4. Roadmap đã tạo

Roadmap đầy đủ nằm tại:

- `C:\Projects\changedetection.io\lessons\index.html`

Roadmap gồm **116 bài**, đánh số liên tục từ **Bài 00 đến Bài 115**, chia theo số bài mỗi module như sau:

`1, 5, 6, 7, 8, 9, 9, 10, 9, 9, 10, 8, 10, 8, 7`

Tổng: `116` bài.

Các chủ đề đi từ:

1. Toolchain và walking skeleton.
2. Product contract/parity và domain model.
3. Scheduling, queue, worker và state machine.
4. Fetching HTTP và browser/Playwright.
5. Chuẩn hóa nội dung, filter, diff và snapshot/history.
6. Notification, retry, idempotency và failure handling.
7. API, persistence, concurrency và security.
8. Observability, deployment và performance.
9. Hai cổng benchmark Go.
10. Capstone parity và vận hành production.

Roadmap đã được kiểm tra:

- Đủ 116 bài.
- Không trùng số.
- Min = 00, max = 115.
- Không có placeholder trong index.
- Không có local link chết tại thời điểm index được tạo.

## 5. Các artifact khóa học đã có

Trong repository hiện có các file/thư mục mới, chưa được Git track:

- `MISSION.md`
- `NOTES.md`
- `RESOURCES.md`
- `GLOSSARY.md`
- `learning-records/0001-diem-xuat-phat.md`
- `lessons/index.html`
- `lessons/lesson.css`
- `lessons/lesson-enhance.js`
- `lessons/0000-dung-moi-truong-changelab.html`
- `changelab/`

Lưu ý:

- Learning record hiện chỉ ghi điểm xuất phát.
- Chưa thêm record “hoàn thành Bài 00”, vì người học chưa tự chạy và gửi bằng chứng.
- Chưa cần cheat sheet: mới ở bài đầu và Module 0 chưa được người học hoàn tất.
- Có file untracked `teach-merged-2026-08-05.zip`; nguồn gốc chưa được xác nhận trong phần công việc đã tóm tắt, nên không tự xóa hoặc sửa.

## 6. Môi trường máy đã kiểm tra

| Công cụ | Trạng thái |
|---|---:|
| Node.js | `v24.12.0` |
| npm | `11.9.0` |
| pnpm | `11.9.0` |
| Corepack | `0.34.5` |
| Git | `2.52.0.windows.1` |
| Python | `3.12.10` |
| Go | Chưa cài |
| Docker | Chưa cài |

Quyết định:

- Go và Docker **không phải blocker** cho Bài 00.
- Không cài chúng sớm; chỉ cài đúng lúc roadmap cần để giảm biến môi trường.

## 7. Trạng thái project thực hành ChangeLab

Đường dẫn:

`C:\Projects\changedetection.io\changelab`

Cấu trúc hiện tại:

```text
changelab/
├── .gitignore
├── README.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── src/
│   ├── main.ts
│   └── server.ts
└── test/
    └── server.test.ts
```

### Dependency đã khóa

| Dependency cục bộ | Phiên bản |
|---|---:|
| `typescript` | `7.0.2` |
| `@types/node` | `24.13.3` |
| `tsx` | `4.23.5` |
| `vitest` | `4.1.10` |

`package.json` còn khóa:

- `packageManager`: `pnpm@11.9.0`
- Node engine: `>=24 <25`
- pnpm engine: `>=11 <12`
- Module system: ESM qua `"type": "module"`

Scripts:

```json
{
  "dev": "tsx watch src/main.ts",
  "start": "tsx src/main.ts",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "check": "pnpm run typecheck && pnpm run test"
}
```

### TypeScript policy

`tsconfig.json` đang dùng:

- `target: ES2024`
- `module: NodeNext`
- `moduleResolution: NodeNext`
- `strict: true`
- `noUncheckedIndexedAccess: true`
- `exactOptionalPropertyTypes: true`
- `useUnknownInCatchVariables: true`
- `verbatimModuleSyntax: true`
- `isolatedModules: true`
- `noEmit: true`

### Walking skeleton hiện tại

- `src/main.ts` là composition root.
- Đọc `HOST`, mặc định `127.0.0.1`.
- Đọc `PORT`, mặc định `3100`; validate khoảng 1–65535.
- `src/server.ts` tạo Node HTTP server.
- `GET /health` trả:

```json
{"service":"changelab","status":"ok","version":1}
```

- Route khác trả HTTP 404 và:

```json
{"error":"not_found"}
```

### Tư duy thiết kế quan trọng

`createChangeLabServer()` chỉ **tạo server**, không tự `listen()`.

Lý do:

- Caller sở hữu lifecycle và tài nguyên mạng.
- App production chọn port cố định.
- Test chọn port `0` để hệ điều hành cấp port rảnh.
- Test có thể đóng server sau mỗi case.
- Import module không gây side effect chiếm cổng.

Đây là seam đầu tiên giúp module dễ test và benchmark.

## 8. Sự cố pnpm đã gặp và cách xử lý

Lần `pnpm install` đầu dừng với lỗi:

```text
[ERR_PNPM_IGNORED_BUILDS] Ignored build scripts: esbuild@0.28.1
```

Nguyên nhân:

- pnpm đang áp dụng chính sách supply-chain, không tự cho dependency chạy build/install script.
- `esbuild` cần postinstall để chuẩn bị binary cục bộ.

Cách xử lý đã chốt:

- Không tắt lớp bảo vệ toàn cục.
- Ghi allowlist theo dự án trong `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  # esbuild là dependency gián tiếp của bộ công cụ và cần build binary cục bộ.
  esbuild: true
minimumReleaseAgeExclude:
  - '@rolldown/binding-android-arm64@1.2.2'
  - '@rolldown/binding-linux-arm64-musl@1.2.2'
```

Sau thay đổi, `pnpm install --frozen-lockfile` thành công và postinstall của esbuild chạy xong.

## 9. Bằng chứng kiểm chứng đã có

### Trong workspace thật

Đã chạy:

```powershell
Set-Location 'C:\Projects\changedetection.io\changelab'
pnpm install --frozen-lockfile
pnpm check
```

Kết quả:

```text
Test Files  1 passed (1)
Tests       2 passed (2)
```

### Trong sandbox hoàn toàn sạch

Đã tạo một thư mục temp mới, chỉ copy:

- `package.json`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`
- `tsconfig.json`
- `.gitignore`
- `README.md`
- `src/`
- `test/`

Không copy `node_modules`.

Trong sandbox đã chạy đúng chuỗi:

```powershell
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm check
```

Kết quả:

- Node `v24.12.0`
- pnpm `11.9.0`
- Cài sạch `51` package.
- esbuild postinstall thành công.
- `1` test file passed.
- `2` tests passed.

### Manual HTTP smoke test

Đã xác nhận `pnpm start` thực sự mở `127.0.0.1:3100` và request thật trả:

```json
{"service":"changelab","status":"ok","version":1}
```

Sau kiểm tra, các process ChangeLab đã được dừng và cổng 3100 được xác nhận rảnh.

## 10. Bài 00 đã soạn

File:

`C:\Projects\changedetection.io\lessons\0000-dung-moi-truong-changelab.html`

Nội dung chính:

- Walking skeleton là gì.
- Kiểm kê môi trường thật.
- Vai trò của manifest, lockfile, pnpm policy và TSConfig.
- Cài dependency cục bộ bằng frozen lockfile.
- Đọc request flow qua composition root → HTTP adapter → response.
- Vì sao tách server creation khỏi `listen()`.
- Strict type-check + integration test qua TCP/HTTP thật.
- Chạy server bằng tay và gọi `/health`.
- Quiz tương tác.
- Nhiệm vụ phải nộp để qua bài.

Điều kiện người học hoàn thành Bài 00:

1. Gửi toàn bộ output tự chạy của `pnpm check`.
2. Trả lời bằng lời của mình: “Vì sao `createChangeLabServer()` không tự gọi `listen()`?”

## 11. Phần đang dở khi phiên chat được compact

Các việc sau **chưa hoàn tất** và nên là việc đầu tiên của phiên tiếp theo:

1. Cập nhật `lessons/index.html`:
   - Biến mục Bài 00 từ trạng thái `soon` thành link thật tới `0000-dung-moi-truong-changelab.html`.
   - Đổi progress label từ “chờ duyệt roadmap” thành “Bài 00 sẵn sàng”.
   - Vẫn giữ progress `0%`, vì người học chưa hoàn thành bài.
2. Bổ sung nguồn chính thức của Bài 00 vào `RESOURCES.md`:
   - Node HTTP API.
   - TypeScript `module: NodeNext` và `strict`.
   - tsx getting started.
   - Vitest guide.
   - pnpm settings / `allowBuilds` / frozen lockfile.
3. QA file HTML Bài 00:
   - Không còn marker `{{...}}`.
   - CSS/JS/local href đều tồn tại.
   - Quiz có đúng một đáp án đúng.
   - Navbar không trỏ tới Bài 01 khi file Bài 01 chưa tồn tại.
4. Xóa sandbox temp sau khi xác nhận đúng target; sandbox được dùng là:
   `C:\Users\mikpr\AppData\Local\Temp\changelab-clean-96a6e9dc0ad446a890edabc60a8dfdff`
5. Chạy lại `git status --short` và báo rõ không stage/commit.
6. Giao Bài 00 cho người học; chờ bằng chứng thật trước khi cập nhật learning record hoặc mở Bài 01.

## 12. Exact next action cho người học

Sau khi phần QA ở trên hoàn tất, yêu cầu người học chạy:

```powershell
Set-Location 'C:\Projects\changedetection.io\changelab'
pnpm install --frozen-lockfile
pnpm check
```

Sau đó gửi:

- Toàn bộ output của `pnpm check`.
- Một câu trả lời về ownership/lifecycle của server.

Không yêu cầu người học sửa code ở Bài 00.

## 13. Nguồn chính thức đã chọn

- changedetection.io snapshot: <https://github.com/dgtlmoon/changedetection.io/tree/aac6fcfa594f17511b8ff73e5eaa4f6c33899de0>
- Playwright supported languages: <https://playwright.dev/docs/languages>
- Playwright introduction: <https://playwright.dev/docs/intro>
- Playwright BrowserType API: <https://playwright.dev/docs/api/class-browsertype>
- Node.js 24 HTTP API: <https://nodejs.org/download/release/latest-v24.x/docs/api/http.html>
- TypeScript module options: <https://www.typescriptlang.org/tsconfig/module>
- TypeScript strict option: <https://www.typescriptlang.org/tsconfig/strict>
- tsx getting started: <https://tsx.is/getting-started>
- Vitest guide: <https://vitest.dev/guide/>
- pnpm settings: <https://pnpm.io/settings>
- pnpm approve builds: <https://pnpm.io/cli/approve-builds>
- pnpm install: <https://pnpm.io/cli/install>

## 14. Git/worktree tại lúc compact

`git status --short`:

```text
?? GLOSSARY.md
?? MISSION.md
?? NOTES.md
?? RESOURCES.md
?? changelab/
?? learning-records/
?? lessons/
?? teach-merged-2026-08-05.zip
```

Không có file nào trong phần công việc này được stage, commit hoặc push.

## 15. Prompt ngắn để tiếp tục ở chat mới

Có thể dán nguyên đoạn sau:

> Hãy đọc file `C:\Users\mikpr\OneDrive\Desktop\ChangeLab-chat-compact-2026-08-05.md`, tiếp tục khóa `$teach` trong `C:\Projects\changedetection.io`, hoàn tất các mục ở phần “Phần đang dở khi phiên chat được compact”, kiểm chứng Bài 00, rồi giao bài cho tôi. Không stage/commit/push và chưa cập nhật learning record cho đến khi tôi tự gửi output `pnpm check`.

