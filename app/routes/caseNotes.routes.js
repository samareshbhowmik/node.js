const express = require("express");
const { AppError } = require("../lib/errors");

function caseNotesRoutes(service, logger) {
  const router = express.Router();

  router.post("/", async (req, res) => {
    try {
      const created = await service.createCaseNote(req.body, req.requestId);
      res.status(201).json({ note: created });
    } catch (err) {
      handleError(err, res, logger, req.requestId);
    }
  });

  router.get("/:id", async (req, res) => {
    try {
      const note = await service.getCaseNote(req.params.id);
      res.json({ note });
    } catch (err) {
      handleError(err, res, logger, req.requestId);
    }
  });

  router.get("/", async (req, res) => {
    try {
      const caseId = String(req.query.caseId || "").trim();
      if (!caseId) {
        return res.status(400).json({
          error: { code: "BAD_REQUEST", message: "caseId is required" }
        });
      }
      const notes = await service.listCaseNotes(caseId);
      res.json({ notes });
    } catch (err) {
      handleError(err, res, logger, req.requestId);
    }
  });

  return router;
}

function handleError(err, res, logger, requestId) {
  const isApp = err instanceof AppError;
  const status = isApp ? err.status : 500;

  logger.error("Request failed", {
    requestId,
    status,
    code: isApp ? err.code : "INTERNAL_ERROR",
    details: isApp ? err.details : undefined
  });

  res.status(status).json({
    error: {
      code: isApp ? err.code : "INTERNAL_ERROR",
      message: isApp ? err.message : "Something went wrong"
    }
  });
}

module.exports = { caseNotesRoutes };
