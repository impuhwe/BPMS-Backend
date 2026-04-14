require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Connect database
connectDB();

// Middleware
app.use(express.json());

// Routes here...
app.use('/api', require('./routes/api'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});