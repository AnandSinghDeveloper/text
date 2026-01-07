
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    name: String,
    date: Date,
    venue: String,
    totalSeats: Number,
    availableSeats: Number,
});

const bookingSchema = new mongoose.Schema({
    eventId: mongoose.Schema.Types.ObjectId,
    customerName: String,
    customerEmail: String,
    seats: Number,
    bookingTime: { type: Date, default: Date.now }
});

 const Event = mongoose.model('Event', eventSchema);
 const Booking = mongoose.model('Booking', bookingSchema);

    module.exports = { Event, Booking };