import config from "./api/config/config.js";
import { app } from "./app.js";
import http from "http";

async function startServer() {
  try {
    const PORT = config.port || 3000;
    const HOSTNAME = config.host || "localhost";

    var server = http.createServer(app);

    server.listen(PORT, HOSTNAME, () => {
      console.log(`Server running at: http://${HOSTNAME}:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();