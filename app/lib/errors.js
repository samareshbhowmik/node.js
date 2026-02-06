class AppError extends Error {
  constructor(message, status = 500, code = "INTERNAL_ERROR", details = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const badRequest = (message, details) => new AppError(message, 400, "BAD_REQUEST", details);
const notFound = (message) => new AppError(message, 404, "NOT_FOUND");
const conflict = (message) => new AppError(message, 409, "CONFLICT");

module.exports = { AppError, badRequest, notFound, conflict };
