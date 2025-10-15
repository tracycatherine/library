const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');
const { initDb } = require('./data/database'); // Make sure path is correct
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Routes
app.use('/', require('./routes/index.js'));

// Initialize DB and start server (using callback)
initDb((err, db) => {
  if (err) {
    console.error('❌ Failed to connect to database:', err);
    process.exit(1); // Exit if DB connection fails
  }

  app.listen(port, () => {
    console.log(`✅ Database connected. Server running on port ${port}`);
    console.log(`📝 API Docs: http://localhost:${port}/api-docs`);
  });
});
