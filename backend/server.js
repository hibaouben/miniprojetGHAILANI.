const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("API fonctionne");
});

app.listen(3000, () => {
  console.log("Serveur lancé");
});