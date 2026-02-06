const { badRequest } = require("./errors");

function validateCreateCaseNote(body) {
  const errors = [];
  if (!body || typeof body !== "object") throw badRequest("Invalid JSON body");

  const { caseId, authorEmail, note, tags } = body;

  if (!caseId || typeof caseId !== "string" || caseId.trim().length < 3) {
    errors.push({ field: "caseId", msg: "Required string (min 3 chars)" });
  }

  if (!authorEmail || typeof authorEmail !== "string") {
    errors.push({ field: "authorEmail", msg: "Required string" });
  } else if (!/^\S+@\S+\.\S+$/.test(authorEmail)) {
    errors.push({ field: "authorEmail", msg: "Must be a valid email" });
  }

  if (!note || typeof note !== "string" || note.trim().length < 5) {
    errors.push({ field: "note", msg: "Required string (min 5 chars)" });
  }

  if (tags !== undefined) {
    if (!Array.isArray(tags)) {
      errors.push({ field: "tags", msg: "Must be an array of strings" });
    } else if (tags.some(t => typeof t !== "string" || t.trim() === "")) {
      errors.push({ field: "tags", msg: "All tags must be non-empty strings" });
    }
  }

  if (errors.length) throw badRequest("Validation failed", errors);

  return {
    caseId: caseId.trim(),
    authorEmail: authorEmail.trim().toLowerCase(),
    note: note.trim(),
    tags: (tags || []).map(t => t.trim().toLowerCase())
  };
}

module.exports = { validateCreateCaseNote };
