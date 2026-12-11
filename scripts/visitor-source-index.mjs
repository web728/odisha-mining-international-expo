import { existsSync } from "node:fs";
import { MongoClient } from "mongodb";
for (const file of [".env.local", ".env"]) if (existsSync(file)) process.loadEnvFile(file);
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not configured.");
const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
try {
  await client.connect();
  const collection = client.db("futurex").collection("visitors");
  await collection.createIndex({ warpbayUserId: 1 });
  console.log("Website visitor identifier index ready. No registrations changed.");
} finally { await client.close(); }
