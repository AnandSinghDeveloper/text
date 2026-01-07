const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const eventRoutes = require('./route/event.route');
const bookingRoutes = require('./route/booking.route');

const app = express();
const PORT = process.env.PORT || 3000;




app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use('/api', eventRoutes);
app.use('/api', bookingRoutes);


const MONGO_URI =  'mongodb://localhost:27017/mydatabase';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB successfully!'))
.catch((err) => console.error('❌ MongoDB connection error:', err));




app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
