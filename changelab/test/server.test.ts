import type { Server } from "node:http";

import { afterEach, describe, expect, it } from "vitest";

import { createChangeLabServer } from "../src/server.js";

const openServers = new Set<Server>();

async function listenOnRandomPort(server: Server): Promise<number> {
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const address = server.address();
  if (address === null || typeof address === "string") {
    throw new Error("Test server không trả về một TCP port.");
  }

  return address.port;
}

async function closeServer(server: Server): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

afterEach(async () => {
  await Promise.all(
    [...openServers].map(async (server) => {
      if (server.listening) {
        await closeServer(server);
      }
      openServers.delete(server);
    }),
  );
});

describe("ChangeLab walking skeleton", () => {
  it("trả health document qua HTTP thật", async () => {
    const server = createChangeLabServer();
    openServers.add(server);
    const port = await listenOnRandomPort(server);

    // Dùng fetch tích hợp của Node để kiểm tra qua network boundary thật.
    const response = await fetch(`http://127.0.0.1:${port}/health`);

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(
      "application/json; charset=utf-8",
    );
    await expect(response.json()).resolves.toEqual({
      service: "changelab",
      status: "ok",
      version: 1,
    });
  });

  it("trả 404 cho route chưa tồn tại", async () => {
    const server = createChangeLabServer();
    openServers.add(server);
    const port = await listenOnRandomPort(server);

    const response = await fetch(`http://127.0.0.1:${port}/missing`);

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: "not_found",
    });
  });
});
