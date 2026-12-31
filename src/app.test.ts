import request from "supertest";
import { describe, expect, test } from "vitest";

import app from "./app.js";

describe("app", () => {
  test("serves overview and docs", async () => {
    const overview = await request(app).get("/");
    expect(overview.status).toBe(200);
    expect(overview.text).toContain("Conditional Access policy drift");

    const docs = await request(app).get("/docs");
    expect(docs.status).toBe(200);
    expect(docs.text).toContain("Offline Conditional Access analysis");
  });

  test("serves summary and sample apis", async () => {
    const summary = await request(app).get("/api/dashboard/summary");
    expect(summary.status).toBe(200);
    expect(summary.body.bundles).toBe(2);

    const sample = await request(app).get("/api/sample");
    expect(sample.status).toBe(200);
    expect(sample.body.sample.snapshots).toHaveLength(2);
  });
  test("serves every documented JSON path", async () => {
    for (const path of ["dashboard/summary", "policy-lane", "control-gaps", "exception-posture", "verification", "sample"]) {
      const docs = await request(app).get("/docs");
      expect(docs.text).toContain(`href="/api/${path}.json"`);
      expect((await request(app).get(`/api/${path}.json`)).status).toBe(200);
      expect((await request(app).get(`/api/${path}`)).status).toBe(200);
    }
  });
});
