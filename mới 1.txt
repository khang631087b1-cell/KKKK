const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

app.post("/api/location", (req, res) => {
  const { id, latitude, longitude, accuracy } = req.body;
  console.log(`[${id}] ${latitude}, ${longitude} (±${accuracy}m)`);
  console.log(`Bản đồ: https://maps.google.com/?q=${latitude},${longitude}`);
  res.sendStatus(200);
});

app.listen(process.env.PORT || 3000);