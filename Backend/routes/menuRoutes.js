const router = require("express").Router();
const Menu = require("../models/Menu");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/upload");

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  async (req, res) => {

    // const menu = await Menu.create(req.body);

    const menu = await Menu.create({
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
    description: req.body.description,
    image: req.file.filename
  });

    res.json(menu);

});

router.get("/", async (req, res) => {

  const items = await Menu.find();

  res.json(items);

});

router.delete("/:id",authMiddleware,adminMiddleware,async(req,res)=>{

 await Menu.findByIdAndDelete(req.params.id);

 res.json({message:"Product deleted"});

});

module.exports = router;