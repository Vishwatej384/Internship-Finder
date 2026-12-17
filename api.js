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
  api.get(path, async (req, res) => {
    const { q = "", page = "1" } = req.query;
    if (
      typeof q !== "string" ||
      q.length > 100 ||
      typeof page !== "string" ||
      !/^[1-9]\d{0,3}$/.test(page)
    )
      return res.status(400).json({ error: "Invalid search or page" });
    const rows = await db
      .find(q.trim() ? { $text: { $search: q.trim() } } : {})
      .sort({ createdAt: -1, _id: -1 })
      .skip((Number(page) - 1) * 20)
      .limit(21)
      .maxTimeMS(3000)
      .lean();
    res.json({
      items: rows.slice(0, 20),
      more: rows.length > 20 && Number(page) < 9999,
    });
  });

  return api;
}
