const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  items: [
    {
      menuId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu"
      },
      quantity: Number
    }
  ],

  totalPrice: Number,

  status: {
    type: String,
    default: "Pending"
  },

   paymentMethod:String,

 paymentStatus:{
  type:String,
  default:"Pending"
 },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Order", orderSchema);