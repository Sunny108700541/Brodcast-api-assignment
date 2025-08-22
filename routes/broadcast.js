const express = require("express");
const router = express.Router();
const axios = require("axios");
const Customer = require("../models/Customer");
const { getDetails, findNearbyPincodes } = require("indian-pincode-validator");

// Create a new customer route
router.post("/customers", async (req, res) => {
  try {
    const { name, phoneNumber, zipCodes } = req.body;

    if (!name || !phoneNumber || !zipCodes) {
      return res.status(400).json({ error: "name, phoneNumber, and zipCodes are required" });
    }

    const customer = new Customer({
      name,
      phoneNumber,
      zipCodes
    });

    await customer.save();

    res.status(201).json({ message: "Customer created successfully", customer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

// Broadcast API
router.post("/broadcast", async (req, res) => {
  try {
    const { orderPincode } = req.body;
    if (!orderPincode) {
      return res.status(400).json({ error: "orderPincode is required" });
    }

    //we validate correct pin code
    const details = getDetails(orderPincode);
    if (!details.valid) {
      return res.status(400).json({ error: "Invalid Pincode" });
    }

    //  find nearby pincodes 50 as option radius
    let nearbyPincodes = findNearbyPincodes(orderPincode, 50);

    
    if (!nearbyPincodes || nearbyPincodes.length === 0) {
      console.log(" No nearby pincodes found, using fallback.");
      nearbyPincodes = [{ pincode: String(orderPincode) }];
    }

    //  Extract pincodes for database query
    const pinList = nearbyPincodes.map(p => Number(p.pincode));

    // find users in DB whose zipCodes overlap
    const users = await Customer.find({
      zipCodes: { $in: pinList }
    });

    if (users.length === 0) {
      return res.json({
        orderPincode,
        nearbyPincodes: pinList,
        message: "No users found for this pincode"
      });
    }

    // Step 6: Notify users (dummy SMS sending)
    const notifiedUsers = [];
    for (let user of users) {
      try {
        // Dummy SMS API call 
        /*
        await axios.post("https://api.interakt.ai/v1/public/message/", {
          countryCode: "+91",
          phoneNumber: user.phoneNumber,
          callbackData: "Order Broadcast",
          type: "Template",
          template: {
            name: "template_name_here",
            languageCode: "en",
            bodyValues: [`Hello ${user.name}, New order in your area`]
          }
        });
        */

        notifiedUsers.push({
          name: user.name,
          phoneNumber: user.phoneNumber,
          status: "SMS Sent (dummy)"
        });
      } catch (err) {
        console.error("SMS sending failed:", err.message);
      }
    }

   
    res.json({
      orderPincode,
      nearbyPincodes: pinList,
      usersNotified: notifiedUsers
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
