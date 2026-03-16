const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  menuId: { type: mongoose.Schema.Types.ObjectId, ref: "Menu" },
  quantity: Number
});

module.exports = mongoose.model("Cart", cartSchema);