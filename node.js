const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// DevOps Metadata - In a real pipeline, these could be injected via Environment Variables
const APP_VERSION = process.env.APP_VERSION || "1.0.0-STABLE";
const ENV = process.env.NODE_ENV || "Development";

// 1. Health Check Endpoint (Essential for DevOps)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "UP",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 2. Build Info Endpoint
app.get('/api/info', (req, res) => {
  res.json({
    version: APP_VERSION,
    environment: ENV,
    deployment_id: "DEPLOY-" + Math.floor(Math.random() * 1000)
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 DevOps Demo Server running on port ${PORT}`);
});