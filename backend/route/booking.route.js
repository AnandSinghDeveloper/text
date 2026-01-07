const router = require('express').Router();

const { createBookingSimple ,getAllBookings, getBookingById, getBookingsByEvent  } = require('../controller/booking.controller');

router.post('/bookings/create', createBookingSimple);
router.get ( '/bookings', getAllBookings);
router.get ( '/bookings/:id', getBookingById);
router.get ( '/bookings/event/:eventId', getBookingsByEvent);

module.exports = router;