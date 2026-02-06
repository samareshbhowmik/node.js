const request = require("supertest");
const { createApp } = require("../app/createApp");

describe("Case Notes API (integration)", () => {
  test("health endpoint returns ok", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test("create + fetch note", async () => {
    const app = createApp();

    const createRes = await request(app)
      .post("/case-notes")
      .set("x-request-id", "test-rid")
      .send({ caseId: "CASE9", authorEmail: "a@b.com", note: "My note", tags: ["one"] });

    expect(createRes.status).toBe(201);
    expect(createRes.body.note.id).toBeDefined();
    expect(createRes.headers["x-request-id"]).toBe("test-rid");

    const id = createRes.body.note.id;

    const getRes = await request(app).get(`/case-notes/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.note.caseId).toBe("CASE9");
  });

  test("list notes by caseId", async () => {
    const app = createApp();

    await request(app).post("/case-notes").send({ caseId: "C100", authorEmail: "x@y.com", note: "First note" });
    await request(app).post("/case-notes").send({ caseId: "C100", authorEmail: "x@y.com", note: "Second note" });

    const listRes = await request(app).get("/case-notes?caseId=C100");
    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body.notes)).toBe(true);
    expect(listRes.body.notes.length).toBe(2);
  });
});
