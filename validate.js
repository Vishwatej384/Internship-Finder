import { limits } from "./model.js";
export function listing(req, res, next) {
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = req.body?.[key];
    if (typeof value !== "string" || !value.trim() || value.length > max)
      return res.status(400).json({ error: "Invalid " + key });
    data[key] = value.trim();
  }
  req.listing = data;
  next();
}
