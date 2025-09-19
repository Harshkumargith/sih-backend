// models/Crop.js
const mongoose = require("mongoose");

const CropSchema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: "Farmer", required: true },
  features: { type: Object }, // raw features sent to ML (soil, weather, market)
  prediction: { type: Object }, // model output (recommendedCrops, yield, profit, scores)
  source: { type: String, default: "ml-model" },
  createdAt: { type: Date, default: Date.now }
});

const chat1 = mongoose.model("CropRecommendation", CropSchema);
module.exports=chat1;
