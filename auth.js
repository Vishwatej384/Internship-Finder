import { timingSafeEqual } from "node:crypto";
export function editor(token) {
  if (!/^[a-f0-9]{64}$/.test(token || ""))
    throw Error("Set EDITOR_TOKEN to 32 random bytes in lowercase hex");
  const expected = Buffer.from("Bearer " + token);
  return (req, res, next) => {
    const input = Buffer.from(req.get("authorization") || "");
    if (input.length !== expected.length || !timingSafeEqual(input, expected))
      return res.status(401).json({ error: "Editor token required" });
    next();
  };
}
