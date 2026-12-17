import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "./api.js";
const token = "a".repeat(64),
  url = "/api/internships",
  api = request(app({}, token));
test("missing or malformed editor credentials prevent startup", () => {
  for (const key of [undefined, "short"])
    assert.throws(() => app({}, key), /EDITOR_TOKEN/);
});
test("all writes require authorization", async () => {
  for (const method of ["post", "put", "delete"])
    await api[method](method === "post" ? url : url + "/" + "a".repeat(24))
      .set("Authorization", "Bearer " + "b".repeat(64))
      .expect(401);
});
test("rejects malformed identifiers and ambiguous queries", async () => {
  for (const suffix of ["/bad", "?page=0", "?page=10000", "?q=a&q=b"])
    await api.get(url + suffix).expect(400);
});
test("rejects invalid data before database access", async () => {
  for (const title of [" ", "x".repeat(121), { $ne: null }])
    await api
      .post(url)
      .set("Authorization", "Bearer " + token)
      .send({ title, company: "A", location: "Berlin", description: "Test" })
      .expect(400);
});
test("does not expose persistence errors", async () => {
  const broken = request(
    app(
      {
        find() {
          throw Error("private details");
        },
      },
      token,
    ),
  );
  await broken.get(url).expect(500, { error: "Service error" });
});
