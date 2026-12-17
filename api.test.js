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
