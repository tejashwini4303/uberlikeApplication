// server.js
const express = require('express');
const twilio = require('twilio');
const bodyParser = require('body-parser');
const cors = require('cors');

// Replace with your Twilio credentials
const accountSid = 'your_account_sid';
const authToken = 'your_auth_token';
const twilioClient = twilio(accountSid, authToken);

// Create Express app
const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

const PORT = 3001; // Backend server will run on port 3001

// API to send SMS from User or Driver
app.post('/send-message', (req, res) => {
    const { to, message } = req.body;

    twilioClient.messages
        .create({
            body: message,
            from: 'your_twilio_number', // Replace with your Twilio number
            to: to,
        })
        .then((message) => res.send({ success: true, messageSid: message.sid }))
        .catch((error) => res.status(500).send({ success: false, error: error.message }));
});

// API to handle incoming messages (webhook)
app.post('/incoming-message', (req, res) => {
    const { Body, From } = req.body;
    console.log(`Incoming message from ${From}: ${Body}`);
    // You can implement your logic here, like auto-reply or storing the messages.
    res.send('<Response></Response>'); // Respond to Twilio to acknowledge the message
});

app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});
