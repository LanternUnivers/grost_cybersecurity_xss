const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const dataPath = path.join(__dirname, "data", "posts.json");

app.use((_req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'"
  );
  // HttpOnly の意義を説明するためのダミー Cookie。
  // XSS 自体は防げないが、JavaScript から cookie を読み出しにくくする被害軽減策になる。
  res.cookie("demo_session", "teacher-note", { httpOnly: true, sameSite: "lax" });
  next();
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));

function readPosts() {
  return JSON.parse(fs.readFileSync(dataPath, "utf8"));
}

function writePosts(posts) {
  fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2));
}

app.get("/", (_req, res) => {
  res.render("index", { posts: readPosts() });
});

app.post("/posts", (req, res) => {
  const posts = readPosts();
  posts.unshift({
    author: req.body.author || "匿名",
    message: req.body.message || "",
  });
  writePosts(posts);
  res.redirect("/");
});

app.listen(3000, () => {
  console.log("stored fixed app listening on port 3000");
});
