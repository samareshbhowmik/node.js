const { createApp } = require("./createApp");
const logger = require("./lib/logger");

const app = createApp();
const port = process.env.PORT || 3000;

app.listen(port, () => logger.info("Server started", { port }));
