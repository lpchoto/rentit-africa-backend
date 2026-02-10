const express = require("express");
const app = express();

app.use(express.json());

// Minimal test route
app.post("/api/test", (req, res) => {
  res.json({ message: "Hello from test route!" });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Test server running at http://localhost:${PORT}`));