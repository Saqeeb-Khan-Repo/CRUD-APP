const mongoose = require("mongoose");

const UserScheme = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const userModel = mongoose.model("users", UserScheme);

module.exports = userModel;
