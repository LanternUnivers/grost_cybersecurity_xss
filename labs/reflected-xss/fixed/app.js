const express = require("express");
const path = require("path");

const app = express();

app.use((_req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'"
  );
  next();
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (_req, res) => {
  res.render("index");
});

app.get("/search", (req, res) => {
  const keyword = req.query.keyword || "";

  res.render("result", {
    keyword,
    products: ["ノートPC", "キーボード", "Web カメラ"],
  });
});

app.listen(3000, () => {
  console.log("reflected fixed app listening on port 3000");
});
