const router = require('express').Router();

const { createEvent, getAllEvents, getEventById } = require('../controller/event.controller');

router.post('/events/create', createEvent);
router.get('/events', getAllEvents);
router.get('/events/:id', getEventById);


module.exports = router;