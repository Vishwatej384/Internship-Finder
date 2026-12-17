import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import request from "supertest";
import mongoose from "mongoose";
import db from "./model.js";
import { app } from "./api.js";
test(
  "MongoDB listing lifecycle",
  { skip: !process.env.TEST_MONGO_URI },
  async (t) => {
    await mongoose.connect(process.env.TEST_MONGO_URI, {
      dbName: "finder_test_" + randomUUID(),
    });
    t.after(async () => {
      try {
        await mongoose.connection.dropDatabase();
      } finally {
        await mongoose.disconnect();
      }
    });
    await db.init();
    const token = "a".repeat(64),
      api = request(app(db, token)),
      url = "/api/internships",
      auth = { Authorization: "Bearer " + token };
    const data = {
      title: "Developer",
      location: "Remote",
      company: "Example",
      description: "Build APIs",
    };
    await api.get("/ready").expect(200);
    const { headers, body } = await api
      .post(url)
      .set(auth)
      .send({ ...data, extra: true })
      .expect(201);
    assert.equal(body.extra, undefined);
    await api.get(headers.location).expect(200, body);
    const updated = await api
      .put(headers.location)
      .set(auth)
      .send({ ...data, title: "Designer" })
      .expect(200);
    assert.equal(updated.body.title, "Designer");
    await api.delete(headers.location).set(auth).expect(200);
    await api.get(headers.location).expect(404);
  },
);
