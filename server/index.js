import { existsSync } from "node:fs";
import path from "node:path";
import dns from "node:dns";
import cors from "cors";
import express from "express";
import { MongoClient } from "mongodb";
import { getConfig, root } from "./env.js";

// Some Windows DNS servers refuse SRV queries (querySrv ECONNREFUSED).
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Vite proxies /api to this port (see vite.config.js).
const PORT = Number(process.env.API_PORT) || 5000;
const config = await getConfig();

if (!config.uri) {
  console.error("MONGODB_URI is missing in .env");
  process.exit(1);
}

const client = new MongoClient(config.uri);
await client.connect();
const db = client.db(config.dbName);

const app = express();
app.use(cors());
app.use(express.json());

const readCollection = async (name) =>
  db.collection(name).find({}, { projection: { _id: 0 } }).toArray();

app.get("/api/health", async (_req, res) => {
  try {
    await db.command({ ping: 1 });
    res.json({ status: "ok", database: config.dbName });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

app.get("/api/menu", async (_req, res) => {
  try {
    const [categories, products] = await Promise.all([
      readCollection("categories"),
      readCollection("products"),
    ]);
    res.json({ categories, products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/api/news", async (_req, res) => {
  try {
    const [tags, items] = await Promise.all([
      readCollection("newsTags"),
      readCollection("newsItems"),
    ]);
    res.json({ tags, items });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Serve the production build when it exists.
const distDir = path.join(root, "dist");
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(`API on http://127.0.0.1:${PORT} (database: ${config.dbName})`);
});

const shutdown = async () => {
  server.close();
  await client.close();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
