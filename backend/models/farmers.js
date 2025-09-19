const mongoose = require("mongoose");

const FarmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  location: {
    lat: { type: Number },
    lon: { type: Number },
  },
  landSize: { type: Number },
  soilType: { type: String },
  pastCrops: [{ type: String }],
  preferredLanguage: { type: String, default: "en" },
}, { timestamps: true });

const chat= mongoose.model("Farmer", FarmerSchema);
module.exports=chat;
