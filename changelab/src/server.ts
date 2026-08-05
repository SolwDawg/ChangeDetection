import { createServer, type Server } from "node:http";

export interface HealthDocument {
  service: "changelab";
  status: "ok";
  version: 1;
}

export function createHealthDocument(): HealthDocument {
  return {
    service: "changelab",
    status: "ok",
    version: 1,
  };
}

export function createChangeLabServer(): Server {
  return createServer((request, response) => {
    if (request.method === "GET" && request.url === "/health") {
      const body = JSON.stringify(createHealthDocument());

      // Gửi độ dài chính xác để test có thể kiểm tra một HTTP response hoàn chỉnh.
      response.writeHead(200, {
        "content-length": Buffer.byteLength(body).toString(),
        "content-type": "application/json; charset=utf-8",
      });
      response.end(body);
      return;
    }

    response.writeHead(404, {
      "content-type": "application/json; charset=utf-8",
    });
    response.end(JSON.stringify({ error: "not_found" }));
  });
}
