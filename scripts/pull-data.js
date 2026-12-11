// Pulls all site data from MongoDB into src/generated/siteData.json.
// The build imports this file, so the deployed site has no public API URL.
// Usage: npm run data:pull  (runs automatically before npm run build)
// Env: MONGODB_URI, MONGODB_DB (default: coffee_shop)

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import dns from "node:dns";
import { MongoClient } from "mongodb";
import { getConfig, root } from "../server/env.js";

// Some Windows DNS servers refuse SRV queries (querySrv ECONNREFUSED).
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const main = async () => {
  const { uri, dbName } = await getConfig();
  if (!uri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);

  const read = (name) =>
    db.collection(name).find({}, { projection: { _id: 0 } }).toArray();

  const [categories, products, tags, items] = await Promise.all([
    read("categories"),
    read("products"),
    read("newsTags"),
    read("newsItems"),
  ]);

  await client.close();

  if (products.length === 0) {
    throw new Error("products collection is empty. Run npm run seed:db first.");
  }

  const data = {
    menu: { categories, products },
    news: { tags, items },
  };

  const outDir = path.join(root, "src", "generated");
  await mkdir(outDir, { recursive: true });
  await writeFile(
    path.join(outDir, "siteData.json"),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf8",
  );

  console.log(`Database: ${dbName}`);
  console.log(
    `categories: ${categories.length}, products: ${products.length}, newsTags: ${tags.length}, newsItems: ${items.length}`,
  );
  console.log("Written: src/generated/siteData.json");
};

main().catch((error) => {
  console.error("Data pull failed:", error.message);
  process.exit(1);
});
