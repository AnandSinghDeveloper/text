

const {Event} = require('../db/schema');
const {Booking} = require('../db/schema');



exports.createBookingSimple = async (req, res) => {
    try {
        const { eventId, customerName, seats } = req.body;
        
    
        if (!eventId || !customerName || !seats) {
            return res.status(400).json({
                success: false,
                message: 'Please provide eventId, customerName, and seats'
            });
        }
        
        
     
        // Find and lock event
        const event = await Event.findById(eventId)
        
        if (!event) {
            
            return res.status(404).json({ 
                success: false,
                message: 'Event not found' 
            });
        }
        
        
        if (event.availableSeats < seats) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({
                success: false,
                message: `Only ${event.availableSeats} seats available`,
                availableSeats: event.availableSeats
            });
        }
        
        
        event.availableSeats -= seats;
        await event.save({ session });
        
        
        const booking = new Booking({
            eventId,
            customerName,
            customerEmail: "guest@example.com",
            seats
        });
        
        await booking.save({ session });
        
        
        await session.commitTransaction();
        session.endSession();
        
        res.status(201).json({
            success: true,
            message: '✅ Ticket Booked Successfully!',
            data: {
                bookingId: booking._id,
                eventName: event.name,
                seatsBooked: seats,
                remainingSeats: event.availableSeats,
                bookingTime: booking.bookingTime
            }
        });
        
    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({
            success: false,
            message: 'Booking failed. Please try again.'
        });
    }
};
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('eventId', 'name date venue')
            .sort({ bookingTime: -1 });
        
        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('eventId', 'name date venue');
        
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        console.error('Error fetching booking:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// Get bookings by event
exports.getBookingsByEvent = async (req, res) => {
    try {
        const bookings = await Booking.find({ eventId: req.params.eventId })
            .populate('eventId', 'name date venue')
            .sort({ bookingTime: -1 });
        
        if (!bookings || bookings.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No bookings found for this event'
            });
        }
        
        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        console.error('Error fetching event bookings:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};