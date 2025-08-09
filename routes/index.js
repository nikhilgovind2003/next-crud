import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

async function loadRoutes(dirPath, baseRoute = "") {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Recursively load routes in subdirectories
      const newBaseRoute = `${baseRoute}/${file}`;
      await loadRoutes(fullPath, newBaseRoute);
    } else if (file !== "index.js" && file.endsWith(".js")) {
      const routeName = path.basename(file, ".js");
      const routePath = `${baseRoute}/${routeName}`
        .replace(/\\/g, "/") // Windows fix
        .replace(/([A-Z])/g, "-$1")
        .toLowerCase();

      const routeModule = await import(pathToFileURL(fullPath).href);
      router.use(routePath, routeModule.default);
    }
  }
}

// Load routes from current directory (where index.js is)
await loadRoutes(__dirname);

export default router;
