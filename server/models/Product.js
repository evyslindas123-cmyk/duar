const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
  bio: String,
  photoUrl: String
});
module.exports = mongoose.model("Product", ProductSchema);