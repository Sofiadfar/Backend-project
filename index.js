const express = require("express");

const app = express();
const PORT = 3000;

// Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
