const express = require("express");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    app: "Kganya Royal Funeral Services Management System",
    version: "1.0.0",
    status: "Running"
  });
});

// Authentication routes
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
