const eventBus = require("../eventBus");

const EVENT_NAME = "LOG_EVENT";

const createUser = (name) => {
  eventBus.emit(EVENT_NAME, {
    service_name: "UserService",
    log_level: "info",
    message: `User ${name} created`,
  });
};

function failUserAction() {
  eventBus.emit(EVENT_NAME, {
    service_name: "UserService",
    log_level: "error",
    message: "Failed to create user",
  });
}

module.exports = { createUser, failUserAction };
