const express = require('express');
const path = require('path');
const app = express();

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('index', { pageTitle: 'Home' });
});

app.get('/services', (req, res) => {
    res.render('services', { pageTitle: 'Services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { pageTitle: 'Contact' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
