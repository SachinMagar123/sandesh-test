const express = require("express");
const dotenv = require("dotenv").config();
const connectDB = require("./config/db.js");
const cors = require("cors");

const app = express();

// connect to Mongo
connectDB();

app.use(express.json());


app.use(cors());

//endpoints
app.get("/", (req, res) => {
  res.json({ message: "BikesHeaven Backend is running!" });
});

app.use("/api/bikes", require("./routes/bikes"));
app.use("/api/user", require("./routes/user"));

// For local
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// For Vercel
module.exports = app;
