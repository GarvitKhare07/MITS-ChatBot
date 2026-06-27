import { createServer } from "http";
import { getApp } from "./app.js";
import { setupVite, serveStatic } from "./vite.js";
import { log } from "./log.js";

(async () => {
  const app = await getApp();
  const server = createServer(app);

  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true,
    },
    () => {
      log(`serving on port ${port}`);
    },
  );
})();
