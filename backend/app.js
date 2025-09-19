const express = require("express");

const app = express();
const port = 8000;

app.listen(port, () => {
  console.log(`App is listening on port ${port}`);
});

app.get("/", (req, res) => {
  res.send("Crop Recommendation Backend API Running 🚀");
});


const apiUrl = "https://rest.isric.org/soilgrids/v2.0/properties/query?lon=72.41&lat=33.09&property=cfvo&property=clay&property=nitrogen&property=ocd&property=phh2o&property=sand&property=silt&property=soc&depth=0-5cm&depth=0-30cm&value=mean&value=uncertainty"; 
// Example endpoint: Soil data at given longitude/latitude

// Route to call external API
app.get("/soil", async (req, res) => {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    res.json(data); // return API response to client
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch API" });
  }
});

