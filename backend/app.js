import express from "express";
import path from "path";

// const express = require("express");
// const path = require("path");

const app = express();

const frontendPath = path.resolve(__dirname, "../frontend");

app.use(express.static(frontendPath));
// app.use(express.static(path.resolve("../frontend")));

// app.get("/", (req, res) => {
//   //   res.json({ api: "hello", status: "ok" });
//   //   res.send("Home page");
//   res.sendFile(path.resolve("../frontend", "index.html"));
// });

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.get("/api", (req, res) => {
  res.send("Api Page");
  //   res.sendFile(path.resolve("../frontend", "index.html"));
});

app.listen(3100);
