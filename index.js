const fs = require("fs");
const path = require("path");
fs.unlinkSync(path.join(__dirname, "logs.json"));
require("./logger");
const userService = require("./services/userService");
const productService = require("./services/productService");

userService.createUser("Alice");
userService.failUserAction();
productService.addProduct("iPhone");
