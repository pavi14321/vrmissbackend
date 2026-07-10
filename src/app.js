const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Only User Route for now
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/products", require("./routes/product.routes"));
app.use("/api/orders", require("./routes/order.routes"));

// app.use("/api/products", require("./routes/product.routes"));
// app.use("/api/orders", require("./routes/order.routes"));

module.exports = app;