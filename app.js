const express = require("express");
const path = require("path");
const app = express();
 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
 
// Static files (serves public/images etc.)
app.use(express.static(path.join(__dirname, "public")));
 
// Home route
app.get("/", (req, res) => {
  res.render("index");
});
 
// Server
app.listen(3000, () => {
  console.log("🎉 Birthday Server Started → http://localhost:3000");
});