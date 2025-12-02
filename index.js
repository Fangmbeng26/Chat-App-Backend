import app from "./App.js";

const PORT = process.env.port || 1000;
app.listen(PORT, () =>
  console.log(`server started on http:///localhost:${PORT}`));