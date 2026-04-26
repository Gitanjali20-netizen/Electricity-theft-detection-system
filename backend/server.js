const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let data = { main: 0, meter: 0 };

app.get("/data", (req, res) => {
  res.json(data);
});

app.post("/data", (req, res) => {
  data = req.body;
  console.log("Received:", data);
  res.send("OK");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});