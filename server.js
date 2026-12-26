const http = require("node:http");

function sendJson(response, statusCode, body, headers = {}) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  response.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((request, response) => {
    if (request.method !== "GET") {
      sendJson(
        response,
        405,
        { error: "Method not allowed" },
        { Allow: "GET" },
      );
      return;
    }

    const pathname = new URL(request.url, "http://localhost").pathname;

    if (pathname === "/") {
      response.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      });
      response.end(
        "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\">" +
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">" +
          "<title>DevOps Sample Service</title><body>" +
          "<h1>DevOps Sample Service</h1>" +
          "<p>Check <a href=\"/health\">health</a> or view <a href=\"/api/status\">service status</a>.</p>" +
          "</body></html>",
      );
      return;
    }

    if (pathname === "/health") {
      sendJson(response, 200, { status: "ok" });
      return;
    }

    if (pathname === "/api/status") {
      sendJson(response, 200, {
        service: process.env.APP_NAME || "mydevopsrepo",
        status: "ok",
        nodeVersion: process.version,
        uptimeSeconds: Math.floor(process.uptime()),
      });
      return;
    }

    if (pathname === "/about") {
      sendJson(response, 200, {
        name: "DevOps Sample Service",
        purpose: "A demo app deployed automatically with GitHub Actions",
      });
      return;
    }

    sendJson(response, 404, { error: "Not found" });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? "0.0.0.0";

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError("PORT must be an integer between 0 and 65535");
  }

  const server = createServer();
  server.on("error", (error) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    console.log(`DevOps Sample Service listening on http://${host}:${port}`);
  });
}

module.exports = { createServer };
