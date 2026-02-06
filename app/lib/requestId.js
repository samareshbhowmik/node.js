const crypto = require("crypto");

function requestIdMiddleware(req, res, next) {
  const rid = req.header("x-request-id") || crypto.randomUUID();
  req.requestId = rid;
  res.setHeader("x-request-id", rid);
  next();
}

module.exports = { requestIdMiddleware };
