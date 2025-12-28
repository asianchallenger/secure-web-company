require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");

const rateLimiter = require("./middleware/rateLimiter");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(rateLimiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);

// DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Securely Connected"))
.catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
