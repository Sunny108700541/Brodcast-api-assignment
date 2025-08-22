const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const broadcastRoute = require("./routes/broadcast");
// const customerRoute=require("./routes/customer");

const app = express();
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/broadcastOrder", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("MongoDB Error:", err));

// Routes
app.use("/api", broadcastRoute);
// app.use("/api",customerRoute);

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
