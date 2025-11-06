import express from "express";
import dotenv from "dotenv";
import sequelize from "./models/index.js";
import authRoutes from "./routes/authRoutes.js";
import cveRoutes from "./routes/cveRoutes.js";


dotenv.config();
const app = express();
app.use(express.json()); // To read JSON data from requests

app.use("/api", authRoutes); // Add routes for /api/register
app.use("/api", cveRoutes);


// Start server and connect DB
sequelize.sync().then(() => {
  console.log("✅ Database ready");
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Running on port ${PORT}`));
});
