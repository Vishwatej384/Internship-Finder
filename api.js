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

  api.param("id", (req, res, next, id) =>
    /^[a-f\d]{24}$/i.test(id)
      ? next()
      : res.status(400).json({ error: "Invalid ID" }),
  );
  function send(res, row) {
    if (!row) return res.status(404).json({ error: "Listing unavailable" });
    res.json(row);
  }
  api.get(item, async (req, res) =>
    send(res, await db.findById(req.params.id)),
  );

  api.post(path, write, listing, async (req, res) => {
    const row = await db.create(req.listing);
    res
      .status(201)
      .location(path + "/" + row._id)
      .json(row);
  });

  api.put(item, write, listing, async (req, res) =>
    send(
      res,
      await db.findByIdAndUpdate(
        req.params.id,
        { $set: req.listing },
        { returnDocument: "after", runValidators: true },
      ),
    ),
  );

  api.delete(item, write, async (req, res) =>
    send(res, await db.findByIdAndDelete(req.params.id)),
  );

  api.get("/ready", (_, res) =>
    res.sendStatus(db.db.readyState === 1 ? 200 : 503),
  );
  api.use(express.static("dist"));

  api.use((_, res) => res.status(404).json({ error: "Unknown route" }));
  api.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error("Request failed", err.name);
    res
      .status(status)
      .json({ error: status === 500 ? "Service error" : "Invalid request" });
  });

  return api;
}
