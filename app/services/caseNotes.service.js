const crypto = require("crypto");
const { validateCreateCaseNote } = require("../lib/validate");
const { notFound } = require("../lib/errors");

class CaseNotesService {
  constructor(repo, logger) {
    this.repo = repo;
    this.logger = logger;
  }

  async createCaseNote(payload, requestId) {
    const clean = validateCreateCaseNote(payload);

    const record = {
      id: crypto.randomUUID(),
      caseId: clean.caseId,
      authorEmail: clean.authorEmail,
      note: clean.note,
      tags: clean.tags,
      createdAt: new Date().toISOString()
    };

    const created = await this.repo.create(record);

    this.logger.info("Case note created", {
      requestId,
      noteId: created.id,
      caseId: created.caseId
    });

    return created;
  }

  async getCaseNote(id) {
    const found = await this.repo.findById(id);
    if (!found) throw notFound("Case note not found");
    return found;
  }

  async listCaseNotes(caseId) {
    return this.repo.findByCaseId(caseId);
  }
}

module.exports = { CaseNotesService };
