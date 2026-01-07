const {Event} = require('../db/schema');


exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find();
        
        if (!events || events.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No events found'
            });
        }
        
        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};


exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        
        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: event
        });
    } catch (error) {
        console.error('Error fetching event:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { name, date, venue, totalSeats } = req.body;

        console.log('req.body:', req.body);
        
        
        // Validation
        if (!name || !date || !venue || !totalSeats) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields: name, date, venue, totalSeats'
            });
        }
        
        
        
        const event = new Event({
            name,
            date,
            venue,
            totalSeats,
            availableSeats: totalSeats // Initially all seats are available
        });
        
        const savedEvent = await event.save();
        
        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: savedEvent
        });
    } catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create event',
            error: error.message
        });
    }
};





// exports.seedEvents = async (req, res) => {
//     try {
//         // Clear existing events
//         await Event.deleteMany({});
        
//         const sampleEvents = [
//             {
//                 name: "Rock Music Festival",
//                 date: new Date('2024-08-20T18:00:00'),
//                 venue: "Central Stadium",
//                 totalSeats: 100,
//                 availableSeats: 100
//             },
//             {
//                 name: "Tech Summit 2024",
//                 date: new Date('2024-09-15T09:00:00'),
//                 venue: "Convention Center",
//                 totalSeats: 80,
//                 availableSeats: 80
//             },
//             {
//                 name: "Comedy Night Live",
//                 date: new Date('2024-10-10T20:00:00'),
//                 venue: "Downtown Theater",
//                 totalSeats: 60,
//                 availableSeats: 60
//             },
//             {
//                 name: "Movie Premiere",
//                 date: new Date('2024-11-05T19:30:00'),
//                 venue: "Cineplex Max",
//                 totalSeats: 120,
//                 availableSeats: 120
//             }
//         ];
        
//         const events = await Event.insertMany(sampleEvents);
        
//         res.status(201).json({
//             success: true,
//             message: `${events.length} sample events created successfully`,
//             data: events
//         });
//     } catch (error) {
//         console.error('Error seeding events:', error);
//         res.status(500).json({
//             success: false,
//             message: 'Failed to seed events',
//             error: error.message
//         });
//     }
// };