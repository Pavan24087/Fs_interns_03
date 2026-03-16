// const router = require("express").Router();
// const Favorite = require("../models/Favorite");
// const authMiddleware = require("../middleware/authMiddleware");

// router.post("/", authMiddleware, async (req,res)=>{

//  const fav = await Favorite.create({
//   userId:req.user.id,
//   menuId:req.body.menuId
//  });

//  res.json(fav);

// });

// router.get("/", authMiddleware, async (req,res)=>{

//  const items = await Favorite.find({ userId:req.user.id });

//  res.json(items);

// });

// module.exports = router;