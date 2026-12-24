import express from "express";
import path from "path";

const app = express();

app.use(express.static(path.resolve("../frontend")));

app.get("/", (req, res) => {
  res.json({ api: "hello", status: "ok" });
  //   res.send("Home page");
  //   res.sendFile(path.resolve("../frontend", "index.html"));
});

app.get("/api", (req, res) => {
  res.send("Api Page");
  //   res.sendFile(path.resolve("../frontend", "index.html"));
});

app.listen(3100);
