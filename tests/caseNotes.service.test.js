const { CaseNotesService } = require("../app/services/caseNotes.service");

function makeLogger() {
  return { info: jest.fn(), error: jest.fn(), warn: jest.fn() };
}

describe("CaseNotesService (unit)", () => {
  test("creates a note for valid payload", async () => {
    const repo = {
      create: jest.fn(async (x) => x),
      findById: jest.fn(),
      findByCaseId: jest.fn()
    };
    const logger = makeLogger();
    const svc = new CaseNotesService(repo, logger);

    const created = await svc.createCaseNote(
      { caseId: "ABC123", authorEmail: "TEST@EXAMPLE.COM", note: "Hello world", tags: ["Urgent"] },
      "rid-1"
    );

    expect(created.caseId).toBe("ABC123");
    expect(created.authorEmail).toBe("test@example.com");
    expect(created.tags).toEqual(["urgent"]);
    expect(repo.create).toHaveBeenCalledTimes(1);
    expect(logger.info).toHaveBeenCalled();
  });

  test("rejects invalid payload", async () => {
    const repo = { create: jest.fn() };
    const logger = makeLogger();
    const svc = new CaseNotesService(repo, logger);

    await expect(
      svc.createCaseNote({ caseId: "A", authorEmail: "bad", note: "no" }, "rid-2")
    ).rejects.toMatchObject({ status: 400, code: "BAD_REQUEST" });
  });
});
