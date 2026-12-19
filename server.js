import "dotenv/config";
import { verifyStartup } from "./preload.js";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import routes from "./src/routes.js";



async function bootup() {
  await verifyStartup();
  console.log("[Preload] Succsess! - Bootup verification healthy.\n");
}

function startServer() {
  console.log("[SERVER] Starting server...");

  const publicPath = fileURLToPath(new URL("./public", import.meta.url));
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(publicPath));

  // Implementation of routes
  app.use(routes);


  
  app.listen(process.env.PORT_server || 3000, () => {
    console.log(`[SERVER] Server is running on port ${process.env.PORT_server || 3000}`);
  });
}

bootup().then(startServer).catch((error) => {
  console.error(`[STARTUP ERROR] ${error.message}`);

  if (error.cause instanceof Error) {
    console.error(`Cause: ${error.cause.message}`);
  }

  process.exitCode = 1;
});