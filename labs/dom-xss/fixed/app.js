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

app.use(express.static(path.join(__dirname, "public")));

app.listen(3000, () => {
  console.log("dom fixed app listening on port 3000");
});
