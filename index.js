import express from "express";

const app = express();
const PORT = process.env.port || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello, Kubernetes!",
    service: "kubernetes-demo",
    pod: process.env.HOSTNAME || "unknown",
    time: new Date().toISOString(),
  });
});

app.get("/readyz", (req, res) => res.status(200).send("ready"));

app.get("/healthz", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
export default app;
