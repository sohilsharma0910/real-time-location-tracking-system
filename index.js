const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");

// Serve static assets from the public directory
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  res.render("index");
});

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
