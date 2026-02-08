require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

app.use("/users", require("./routes/userRoutes"));
app.use("/items", require("./routes/itemRoutes"));
app.use("/carts", require("./routes/cartRoutes"));
app.use("/orders", require("./routes/orderRoutes"));

app.listen(5000, () => console.log("Server running"));
