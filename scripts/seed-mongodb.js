// Loads all static site data into MongoDB.
// Menu: scripts/data/coffees.json — News: src/data/newsData.js
// Usage: npm run seed:db
// Env: MONGODB_URI, MONGODB_DB (default: coffee_shop)

import { readFile } from "node:fs/promises";
import path from "node:path";
import dns from "node:dns";
import { MongoClient } from "mongodb";
import { getConfig, root } from "../server/env.js";
import { NEWS_ITEMS, NEWS_TAGS } from "../src/data/newsData.js";

// Some Windows DNS servers refuse SRV queries (querySrv ECONNREFUSED).
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const main = async () => {
  const { uri, dbName } = await getConfig();
  if (!uri) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  const menu = JSON.parse(
    await readFile(path.join(root, "scripts/data/coffees.json"), "utf8"),
  );

  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);

  const upload = async (name, docs, key) => {
    const collection = db.collection(name);
    if (!docs.length) return 0;
    await collection.createIndex({ [key]: 1 }, { unique: true });
    const result = await collection.bulkWrite(
      docs.map((doc) => ({
        updateOne: {
          filter: { [key]: doc[key] },
          update: { $set: doc },
          upsert: true,
        },
      })),
    );
    return result.upsertedCount + result.modifiedCount + result.matchedCount;
  };

  const counts = {
    categories: await upload("categories", menu.categories || [], "id"),
    products: await upload("products", menu.products || [], "id"),
    newsTags: await upload("newsTags", NEWS_TAGS, "id"),
    newsItems: await upload("newsItems", NEWS_ITEMS, "id"),
  };

  const totals = {};
  for (const name of Object.keys(counts)) {
    totals[name] = await db.collection(name).countDocuments();
  }

  await client.close();

  console.log(`Database: ${dbName}`);
  for (const [name, total] of Object.entries(totals)) {
    console.log(`${name}: ${total} documents (written: ${counts[name]})`);
  }
};

main().catch((error) => {
  console.error("Seed failed:", error.message);
  process.exit(1);
});
