const router = require("express").Router();
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/checkout", authMiddleware, async (req,res)=>{

  const cartItems = await Cart.find({
    userId: req.user.id
  }).populate("menuId");

  if(cartItems.length === 0){
    return res.json({message:"Cart is empty"});
  }

  // calculate total
  let totalPrice = 0;

  cartItems.forEach(item=>{
    totalPrice += item.menuId.price * item.quantity;
  });

  // create order
  const order = await Order.create({
    userId: req.user.id,
    items: cartItems.map(item=>({
      menuId: item.menuId._id,
      quantity: item.quantity
    })),
    totalPrice
  });

  // clear cart
  await Cart.deleteMany({userId:req.user.id});

  res.json({
    message:"Order placed successfully",
    order
  });

});

router.post("/payment/:orderId", authMiddleware, async (req,res)=>{

 const {method} = req.body;

 if(!req.params.orderId){
  return res.status(400).json({message:"Order ID missing"});
 }

 const order = await Order.findByIdAndUpdate(
  req.params.orderId,
  {
   paymentMethod:method,
   paymentStatus:"Paid",
   status:"Confirmed"
  },
  {new:true}
 );

 if(!order){
  return res.status(404).json({message:"Order not found"});
 }

 res.json({
  message:"Payment Successful",
  order
 });

});

router.get("/:id", authMiddleware, async(req,res)=>{

 const order = await Order.findById(req.params.id)
 .populate("items.menuId");

 res.json(order);

});

module.exports = router;