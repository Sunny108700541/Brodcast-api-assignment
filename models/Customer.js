const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
//   zipCodes: [{ type: Number }]
    zipCodes: [{ type: String }]

});

module.exports = mongoose.model("Customer", CustomerSchema);
