// Import required packages
const express = require('express');
const cors = require('cors');
const fs = require('fs');

// Create app
const app = express();

// Enable CORS
app.use(cors());

// Load JSON data
const data = JSON.parse(
    fs.readFileSync('./data.json', 'utf-8')
);

// API Route
app.get('/recommend/:mood', (req, res) => {

    const mood = req.params.mood.toLowerCase();

    // Check if mood exists
    if (data[mood]) {

        res.json(data[mood]);

    } else {

        res.json({
            songs: [],
            videos: [],
            quotes: ["No data found for this mood"]
        });

    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});