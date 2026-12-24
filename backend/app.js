import express from "express";
import path from "path";

const app = express();

app.use(express.static(path.resolve("../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.resolve("../frontend", "index.html"));
});

app.get("/api", (req, res) => {
  //   res.send("api");
  res.sendFile(path.resolve("../frontend", "index.html"));
});

app.listen(3100);
