const router = require("express").Router();
const Reservation = require("../models/Reservation");

router.post("/", async (req, res) => {

  const reservation = await Reservation.create(req.body);

  res.json(reservation);

});

router.get("/", async (req, res) => {

  const reservations = await Reservation.find();

  res.json(reservations);

});

module.exports = router;