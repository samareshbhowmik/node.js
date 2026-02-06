const express = require("express");
const { CaseNotesRepoMemory } = require("./repo/caseNotes.repo.memory");
const { CaseNotesService } = require("./services/caseNotes.service");
const logger = require("./lib/logger");
const { requestIdMiddleware } = require("./lib/requestId");
const { caseNotesRoutes } = require("./routes/caseNotes.routes");
const { healthRoutes } = require("./routes/health.routes");

function createApp() {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  app.use(requestIdMiddleware);

  const repo = new CaseNotesRepoMemory();
  const service = new CaseNotesService(repo, logger);

  app.use(healthRoutes());
  app.use("/case-notes", caseNotesRoutes(service, logger));

  return app;
}

module.exports = { createApp };
