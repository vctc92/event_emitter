const eventBus = require("../eventBus");

const addProduct = (product) => {
  eventBus.emit("LOG_EVENT", {
    service_name: "ProductService",
    log_level: "warn",
    message: `Low stock for product: ${product}`,
  });
};

module.exports = { addProduct };
