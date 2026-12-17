import mongoose from "mongoose";
import db from "./model.js";
import { app } from "./api.js";
const api = app(db, process.env.EDITOR_TOKEN);
try {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  });
  await db.init();
} catch {
  console.error("Check MongoDB connection and index permissions");
  process.exit(1);
}
const server = api.listen(Number(process.env.PORT || 5000));
for (const signal of ["SIGTERM", "SIGINT"])
  process.once(signal, () => {
    setTimeout(() => process.exit(1), 15000).unref();
    server.close(async () => {
      await mongoose.disconnect();
    });
  });
