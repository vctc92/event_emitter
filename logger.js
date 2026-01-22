const fs = require("fs");
const path = require("path");
const eventBus = require("./eventBus");

const LOG_FILE = path.join(__dirname, "logs.json");
if (!fs.existsSync(LOG_FILE)) {
  fs.writeFileSync(LOG_FILE, JSON.stringify([]));
}

eventBus.on("LOG_EVENT", (log) => {
  const logs = JSON.parse(fs.readFileSync(LOG_FILE, { encoding: "utf8" }));
  console.log("old logs", logs);
  console.log("new logs", log);
  const newLogs = {
    timestamp: Date.now(),
    service_name: log.service_name,
    log_level: log.log_level,
    message: log.message,
  };
  const mergedLogs = [...logs, newLogs];
  fs.writeFileSync(LOG_FILE, JSON.stringify(mergedLogs));
});
