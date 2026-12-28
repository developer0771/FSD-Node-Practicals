const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const file = path.join(__dirname, "index.html");

app.get("/", (req, res) => {
  fs.readFile(file, "utf8", (err, html) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Could not load the page.");
    }
    res.type("html").send(html);
  });
});

app.listen(3000, "localhost", () => {
  console.log("Server running at http://localhost:3000");
});
