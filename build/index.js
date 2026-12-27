const http = require("node:http");

const PORT = process.env.PORT || 3000;

let lastSensorData = null;

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  // Fungsi untuk mengirimkan respons JSON
  const sendJSON = (statusCode, data) => {
    res.writeHead(statusCode, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    });

    res.end(JSON.stringify(data, null, 2));
  };

  // Healthcheck utama
  // GET /
  // GET /health
  if (method === "GET" && (url === "/" || url === "/health")) {
    return sendJSON(200, {
      status: "ok",
      service: "ENKRIPSIH x Cypher",
      version: "1.0.0",
      device: {
        name: "Cypher",
        mode: "offline",
        authentication: "physical_security_key",
      },
      timestamp: new Date().toISOString(),
    });
  }

  // Endpoint informasi layanan
  // GET /api/status
  if (method === "GET" && url === "/api/status") {
    return sendJSON(200, {
      status: "running",
      service: "ENKRIPSIH x Cypher",
      architecture: {
        application: "web",
        physical_device: "Cypher",
        device_connection: "offline",
        direct_device_server_connection: false,
      },
      features: [
        "Encrypted messaging",
        "Physical key authentication",
        "Offline device authentication",
      ],
    });
  }

  // Mengambil data sensor terakhir
  // GET /sensor
  if (method === "GET" && url === "/sensor") {
    return sendJSON(200, {
      last: lastSensorData,
    });
  }

  // Menerima data sensor dari simulator Ignition
  // POST /sensor
  if (method === "POST" && url === "/sensor") {
    let body = "";
    let tooLarge = false;

    req.on("data", (chunk) => {
      if (tooLarge) return;

      body += chunk;

      // Maksimal payload 8 KB
      if (Buffer.byteLength(body) > 8192) {
        tooLarge = true;

        sendJSON(413, {
          error: "Payload terlalu besar",
        });
      }
    });

    req.on("end", () => {
      if (tooLarge) return;

      try {
        const data = JSON.parse(body);

        lastSensorData = {
          ...data,
          at: new Date().toISOString(),
        };

        return sendJSON(201, {
          saved: true,
          data: lastSensorData,
        });
      } catch {
        return sendJSON(400, {
          error: "JSON tidak valid",
        });
      }
    });

    return;
  }

  // Endpoint tidak ditemukan
  return sendJSON(404, {
    error: "Route tidak ditemukan",
    path: url,
  });
});

// Menjalankan server
server.listen(PORT, "0.0.0.0", () => {
  console.log("=================================");
  console.log(" ENKRIPSIH x Cypher");
  console.log("=================================");
  console.log("Service berjalan di port " + PORT);
  console.log("Healthcheck : GET /health");
  console.log("Status      : GET /api/status");
  console.log("Sensor      : GET /sensor");
  console.log("Sensor      : POST /sensor");
  console.log("=================================");
});
