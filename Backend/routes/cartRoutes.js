const router = require("express").Router();
const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, async (req,res)=>{

    const { menuId } = req.body;

  // check if item already exists in cart
  const existingItem = await Cart.findOne({
    userId: req.user.id,
    menuId: menuId
  });

  if (existingItem) {

    // increase quantity
    existingItem.quantity += 1;

    await existingItem.save();

    return res.json(existingItem);

  } else {

    // create new cart item
    const cartItem = await Cart.create({
      userId: req.user.id,
      menuId: menuId,
      quantity: 1
    });

    return res.json(cartItem);

  }

});


router.get("/", authMiddleware, async (req,res)=>{

 const items = await Cart.find({ userId:req.user.id }).populate("menuId");

 res.json(items);

});


//Increase Quantity:-

router.put("/increase/:id", authMiddleware, async (req,res)=>{

 const item = await Cart.findById(req.params.id);

 item.quantity += 1;

 await item.save();

 res.json(item);

});

//Decrease Quantity:-

router.put("/decrease/:id", authMiddleware, async (req,res)=>{

 const item = await Cart.findById(req.params.id);

 if(item.quantity > 1){
   item.quantity -= 1;
   await item.save();
 }else{
   await Cart.findByIdAndDelete(req.params.id);
 }

 res.json({message:"updated"});

});

module.exports = router;
