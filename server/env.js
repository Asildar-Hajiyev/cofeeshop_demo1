import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const parseEnvFile = (text) => {
  const env = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z0-9_.-]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[match[1]] = value;
  }
  return env;
};

const loadEnv = async () => {
  try {
    return parseEnvFile(await readFile(path.join(root, ".env"), "utf8"));
  } catch {
    return {};
  }
};

export const getConfig = async () => {
  const fileEnv = await loadEnv();
  return {
    uri: process.env.MONGODB_URI || fileEnv.MONGODB_URI || "",
    dbName: process.env.MONGODB_DB || fileEnv.MONGODB_DB || "coffee_shop",
  };
};
