# HopeConnect – Smart NGO Donation & Volunteer Management Platform

A premium, production-quality donation and volunteer management platform built for modern NGOs and social impact organizations.

## 🌟 Features

### Public Experience
- **Premium Hero Section** with animated statistics and call-to-action
- **Campaign Discovery** with advanced filtering and search
- **Real-Time Donation System** with instant progress updates
- **Volunteer Registration** with skills and availability matching
- **Responsive Design** – Mobile-first, tablet, desktop, and 4K support

### Campaigns
- 15 pre-seeded campaigns across 8 categories
- Live fundraising progress tracking
- Campaign detail pages with donor lists and impact metrics
- Campaign filtering by category and urgency

### Donations
- Quick amount buttons (₹100, ₹500, ₹1000, ₹5000)
- Custom amount support
- Monthly recurring or one-time options
- Anonymous donation option
- Real-time campaign progress updates
- Donation summary and thank you page

### Volunteering
- Skill-based volunteer registration
- Availability and language preferences
- Event registration and coordination
- Volunteer dashboard with hours tracking
- Certificate and achievement system

### Pages
- **Home** – Hero, featured campaigns, success stories, testimonials
- **Campaigns** – Browse all campaigns with filters
- **Campaign Details** – Full campaign info, donor list, impact metrics
- **Donate** – Donation form with multiple payment options
- **Volunteer** – Registration form and volunteer opportunities
- **About** – Mission, values, and vision
- **Blog** – Insights on fundraising, volunteering, and social impact
- **Events** – Upcoming volunteer events and gatherings
- **Contact** – Contact form and office details
- **Profile** – User donation history and statistics
- **Dashboard** – Admin dashboard with charts and analytics
- **FAQ** – Frequently asked questions
- **Privacy & Terms** – Legal pages
- **404** – Error page

### Design
- **Glassmorphism UI** with soft shadows and rounded cards
- **Premium Gradients** (teal, purple, amber, green)
- **Dark Mode** by default with professional spacing
- **Smooth Animations** using GSAP and AOS
- **Micro Interactions** on buttons and cards
- **Sticky Navbar** with dropdown menus
- **Scroll Progress Indicator**
- **Floating Donate Button**
- **Back-to-Top Button**
- **Animated Counters** and Loading States
- **Parallax Effects**

### Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript ES6+
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Libraries:** Chart.js, GSAP, AOS, Font Awesome, Google Fonts
- **API:** REST API with real-time updates

## 📁 Project Structure

```
HopeConnect/
├── public/
│   ├── css/                 # Stylesheets
│   │   ├── style.css        # Main styles
│   │   ├── navbar.css       # Navigation
│   │   ├── footer.css       # Footer
│   │   ├── animations.css   # Animation classes
│   │   ├── dashboard.css    # Dashboard styles
│   │   └── responsive.css   # Mobile/responsive
│   ├── js/                  # JavaScript modules
│   │   ├── app.js           # Core app functionality
│   │   ├── animations.js    # Animation logic
│   │   ├── campaign.js      # Campaign loading
│   │   ├── donation.js      # Donation form
│   │   ├── volunteer.js     # Volunteer form
│   │   ├── dashboard.js     # Dashboard charts
│   │   └── auth.js          # Authentication
│   ├── pages/               # HTML pages (15 total)
│   ├── images/              # Image assets
│   ├── videos/              # Video assets
│   └── icons/               # Icon assets
├── models/                  # Mongoose schemas
│   ├── User.js
│   ├── Campaign.js
│   ├── Donation.js
│   ├── Volunteer.js
│   └── Contact.js
├── routes/                  # API routes
│   ├── authRoutes.js
│   ├── campaignRoutes.js
│   ├── donationRoutes.js
│   ├── volunteerRoutes.js
│   └── contactRoutes.js
├── controllers/             # Route handlers
│   ├── authController.js
│   ├── campaignController.js
│   ├── donationController.js
│   ├── volunteerController.js
│   └── contactController.js
├── middleware/              # Express middleware
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── config/
│   └── db.js                # Database connection
├── server.js                # Express server entry point
├── seedDatabase.js          # Database seeder with dummy data
├── package.json
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 14.x or higher
- npm or yarn
- MongoDB (local or Atlas)

### Local Setup

1. **Clone or extract the project:**
   ```bash
   cd HopeConnect
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and port
   ```

4. **Seed the database with dummy data:**
   ```bash
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

6. **Access the platform:**
   - Open http://localhost:3000 in your browser
   - Home page will load with all features active

## 🔧 Available Scripts

```bash
npm start                # Start the server
npm run seed            # Seed database with campaigns, donations, volunteers
npm run dev             # Run in development mode
```

## 📊 API Routes

### Authentication
- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – User login

### Campaigns
- `GET /api/campaigns` – Get all campaigns
- `GET /api/campaigns/:id` – Get campaign details
- `POST /api/campaigns` – Create campaign

### Donations
- `GET /api/donations` – Get recent donations
- `POST /api/donations` – Create donation

### Volunteers
- `GET /api/volunteers` – Get all volunteers
- `POST /api/volunteers` – Register volunteer

### Contact
- `POST /api/contacts` – Submit contact form

## 🎨 Dummy Data

The platform ships with pre-seeded data:
- **15 Campaigns** across 8 categories
- **30 Recent Donations** with realistic amounts
- **8 Volunteers** with verified profiles
- **Sample Blog Posts** and events

Run `npm run seed` to populate the database.

## 🌐 Deployment

### Heroku
1. Add Procfile:
   ```
   web: node server.js
   ```
2. Set environment variables on Heroku
3. Push to Heroku

### Vercel / Netlify (Frontend)
- Static files in `/public` can be deployed separately

### MongoDB Atlas
- Replace local MongoDB URI in `.env` with your Atlas connection string

## 🔐 Security Notes

- Passwords are currently plain text (use bcrypt in production)
- Implement JWT authentication for secure sessions
- Add rate limiting for API endpoints
- Validate and sanitize all user inputs
- Use HTTPS in production

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Contrast-compliant color scheme
- Alt text on images

## 🚧 Future Enhancements

- JWT authentication with hashed passwords
- Admin CRUD operations with full dashboard
- Payment gateway integration (Razorpay, Stripe)
- Email notifications and receipts
- Real-time volunteer activity tracking
- Advanced analytics and reporting
- Multi-language support
- Blog post management system
- Event calendar with RSVP
- Donation impact certificates
- Mobile app (React Native)
- Live chat support
- Social media sharing
- Referral program

## 🤝 Contributing

Contributions are welcome! Please fork, create a feature branch, and submit a pull request.

## 📄 License

This project is open-source and available under the MIT License.

## 📞 Support

For issues or questions, contact hello@hopeconnect.org

---

**HopeConnect** – Making social impact measurable, transparent, and accessible. ❤️
