import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { editor } from "./auth.js";
import { listing } from "./validate.js";
export function app(db, token) {
  const write = editor(token);
  const api = express();
  api.use(helmet(), express.json({ limit: "32kb" }));
  const path = "/api/internships",
    item = path + "/:id";
  api.use(
    path,
    rateLimit({
      limit: 120,
      windowMs: 60000,
      message: { error: "Retry in a minute" },
    }),
  );
  return api;
}
