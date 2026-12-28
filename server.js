import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, "dist");

const app = express();
const PORT = 3000;
const HOST = "0.0.0.0";

app.use(express.static(distDir, { extensions: ["html"] }));

app.get("/{*splat}", (req, res, next) => {
  if (path.extname(req.path)) {
    return next();
  }
  return res.sendFile(path.join(distDir, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Lerone V4 website running at http://${HOST}:${PORT}`);
});
