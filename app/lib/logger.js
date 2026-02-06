function log(level, message, meta = {}) {
  const entry = {
    ts: new Date().toISOString(),
    level,
    message,
    ...meta
  };
  console.log(JSON.stringify(entry));
}

module.exports = {
  info: (m, meta) => log("INFO", m, meta),
  warn: (m, meta) => log("WARN", m, meta),
  error: (m, meta) => log("ERROR", m, meta)
};
