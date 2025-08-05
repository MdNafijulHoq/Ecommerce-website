const {
  PORT,
  WEB_CACHE,
  MAX_JSON_SIZE,
  URL_ENCODE,
  REQUEST_TIME,
  REQUEST_NUMBER,
  DATABASE,
} = require("./src/config/config.js");

// Basic Lib Import
const express = require("express");
const router = require("./src/route/api.js");
const app = express();
const path = require("path");

// Security Middleware Lib Import
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const cors = require("cors");
//const mongoSanitize = require('express-mongo-sanitize')
const hpp = require("hpp");
const mongoose = require("mongoose");
const { xss } = require("express-xss-sanitizer");
const cookieParser = require("cookie-parser");

const corsOptions = {
  origin: [
    "https://ecommerce-client-xi-five.vercel.app",
    "http://localhost:5173",
  ],
  credentials: true, // lowercase 'c' is crucial
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'DELETE']
};
// Security Middleware Implement
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(cookieParser());
app.use(hpp());
app.use(helmet());
app.use(xss());
//app.use(mongoSanitize());
app.use(express.json({ limit: MAX_JSON_SIZE }));
app.use(express.urlencoded({ extended: URL_ENCODE }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.header(
    'Access-Control-Allow-Headers',
    'X-Requested-With, X-HTTP-Method-Override, Content-Type, Accept'
  );
  next();
});

// Rate Limit
const limiter = rateLimit({
  windowMS: REQUEST_TIME,
  max: REQUEST_NUMBER,
});
app.use(limiter);

// Web Cahce
app.set("eTag", WEB_CACHE);

// mongoose Connection

const connectDB = async () => {
  try {
    await mongoose.connect(DATABASE, {
      autoIndex: true,
    });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error(`❌ Database connection error: ${error.message}`);
  }
};
// mongoose.connect(DATABASE, {
//     autoIndex: true
// }).then(() => {
//     console.log("Database connected successfully")
// }).catch((error) => {
//     console.log(`Database connection error for ${error}`)
// })

// Route
app.use("/ecommerce/api", router);

app.use(express.static("client/dist"));

// Add React  Frontend Routing
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "client", "dist", "index.html"));
});

const startServer = async () => {
  await connectDB(); // Now it should work
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
// app.listen(PORT, () => {
//      console.log(`Eccomerce server is running on port ${PORT}`)
// })
