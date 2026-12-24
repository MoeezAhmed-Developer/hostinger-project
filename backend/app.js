// import express from "express";
// import path from "path";

// const app = express();

// app.use(express.static(path.resolve("../frontend")));

// app.get("/", (req, res) => {
//   //   res.json({ api: "hello", status: "ok" });
//   //   res.send("Home page");
//   res.sendFile(path.resolve("../frontend", "index.html"));
// });

// app.get("/api", (req, res) => {
//   res.send("Api Page");
//   //   res.sendFile(path.resolve("../frontend", "index.html"));
// });

// app.listen(3100);

import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.resolve(__dirname, "../frontend");

// Serve frontend assets
app.use(express.static(frontendPath));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(3100, () => {
  console.log("Server running on port 3100");
});
