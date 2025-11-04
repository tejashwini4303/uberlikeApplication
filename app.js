// Existing code...

// Handle chat form submission
document.getElementById('chatForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const message = document.getElementById('chatInput').value;

    // Send message to /chat endpoint
    fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
    })
    .then(response => response.json())
    .then(data => {
        // Display the response in the chat box
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML += `<p>Driver: ${data.message}</p>`;
        document.getElementById('chatInput').value = ''; // Clear input field
    })
    .catch(error => {
        console.error('Error sending chat message:', error);
    });
});
