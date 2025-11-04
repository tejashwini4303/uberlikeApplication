const express = require('express');
const cors = require('cors');
const app = express();
const port = 8000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

let chatHistory = []; // Array to store chat messages

// Webhook endpoint (for ride requests)
app.post('/webhook', (req, res) => {
    const { event, data } = req.body;
    if (event === 'ride_request') {
        // Handle ride request logic here
        res.json({ success: true, message: 'Ride request received' });
    } else {
        res.status(400).json({ success: false, message: 'Invalid event' });
    }
});

// Chat endpoint for handling communication between rider and driver
app.post('/chat', (req, res) => {
    const { message } = req.body;
    chatHistory.push(`Rider: ${message}`); // Add rider message to history

    let driverResponse = "Hello, this is the driver."; // Default response

    // Simple response logic based on rider's message
    if (message.toLowerCase().includes('hi') || message.toLowerCase().includes('hello')) {
        driverResponse = "Hi! This is driver how can I help you!?";
    } else if (message.toLowerCase().includes('need a ride')) {
        driverResponse = "Your ride is on the way!";
    } else if (message.toLowerCase().includes('ok')) {
        driverResponse = "Great! Looking forward to seeing you.";
    } else if (message.toLowerCase().includes('see you soon')) {
        driverResponse = "See you soon! Drive safe.";
    } else if (message.toLowerCase().includes('thanks')) {
        driverResponse = "You're welcome! Let me know if you need anything else.";
    }

    chatHistory.push(`Driver: ${driverResponse}`); // Add driver response to history
    res.json({ chat: chatHistory }); // Send back the full chat history
});

// Start server on port 8000
app.listen(port, () => {
    console.log(`Server is listening on port ${port}...`);
});
