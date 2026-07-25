require('dotenv').config();
const express = require('express');
const path = require('path');
const connectToDb = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/images', express.static(path.join(__dirname, 'images')));

const authRoutes = require('./routes/authRoutes');
const campaignRoutes = require('./routes/campaignRoutes');
const donationRoutes = require('./routes/donationRoutes');
const volunteerRoutes = require('./routes/volunteerRoutes');
const contactRoutes = require('./routes/contactRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

app.use('/api/auth', authRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/contacts', contactRoutes);

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'home.html')));
app.get('/campaigns', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'campaigns.html')));
app.get('/category/:category', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'category.html')));
app.get('/campaign/:id', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'campaign-details.html')));
app.get('/donate', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'donate.html')));
app.get('/volunteer', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'volunteer.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'contact.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'register.html')));
app.get('/profile', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'profile.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'dashboard.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'admin.html')));
app.get('/faq', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'faq.html')));
app.get('/blog', (req, res) => res.redirect('/about'));
app.get('/events', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'events.html')));
app.get('/privacy', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'privacy.html')));
app.get('/terms', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'terms.html')));
app.get('/404', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', '404.html')));
app.get('*', (req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'pages', '404.html')));

app.use(errorHandler);

connectToDb().then(() => {
  app.listen(port, () => {
    console.log(`HopeConnect server running on http://localhost:${port}`);
  });
}).catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
