const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.render('index', { joke: null, userName: null, error: null });
});

app.post('/get-joke', async (req, res) => {
    const name = req.body.name;
    const API_URL = 'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit';

    try {
        const response = await axios.get(API_URL);
        let jokeData = response.data;
        let jokeText = "";

        // JokeAPI returns two types: 'single' or 'twopart'
        if (jokeData.type === 'single') {
            jokeText = jokeData.joke;
        } else {
            jokeText = `${jokeData.setup} ... ${jokeData.delivery}`;
        }

        // Professional logic: Personalizing the joke by prepending/injecting the name
        const personalizedJoke = `Hey ${name}! Here's a joke for you: ${jokeText}`;

        res.render('index', { 
            joke: personalizedJoke, 
            userName: name, 
            error: null 
        });
    } catch (error) {
        console.error("Error fetching data from JokeAPI:", error.message);
        res.render('index', { 
            joke: null, 
            userName: null, 
            error: "Failed to fetch a joke. Please try again later." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});