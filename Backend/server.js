const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();

require("dotenv").config();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/images", express.static("public/images"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/menu", require("./routes/menuRoutes"));
app.use("/api/reservations", require("./routes/reservationRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});