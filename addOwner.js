
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust").then(async () => {
  
  const adminId = "507f1f77bcf86cd799439011"; 
  await Listing.updateMany(
    { owner: { $exists: false } },
    { 
      $set: { 
        owner: adminId,
        "geometry.type": "Point",
        "geometry.coordinates": [0, 0]
      } 
    }
  );
  
  console.log("Owner and Geometry added!");
  mongoose.connection.close();
});