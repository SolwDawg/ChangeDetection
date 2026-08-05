import { createChangeLabServer } from "./server.js";

const host = process.env.HOST ?? "127.0.0.1";
const port = Number.parseInt(process.env.PORT ?? "3100", 10);

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error("PORT phải là một số nguyên từ 1 đến 65535.");
}

const server = createChangeLabServer();

server.listen(port, host, () => {
  // Đây là dấu hiệu quan sát được rằng composition root đã khởi động thành công.
  console.log(`ChangeLab đang chạy tại http://${host}:${port}`);
});
