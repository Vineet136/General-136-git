# DriveLux — Car Selling Landing Page with World Clock

A modern, responsive car selling landing page built with React. Features a premium dark/gold design with a real-time world clock showing multiple time zones.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm (v7+)

### Installation & Running

```bash
cd car-selling-app
npm install
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

---

## ✨ Features

### 🚗 Car Selling Landing Page
- **Hero Section** — Eye-catching banner with "Find Your Dream Car" headline, stats, and call-to-action buttons
- **Search/Filter Bar** — Filter cars by make (Toyota, BMW, Mercedes, Audi, Honda, Ford, Tesla, Porsche, Chevrolet) and price range
- **Featured Cars Grid** — 8 car listings with emoji illustrations, mileage, fuel type, transmission, and price; supports load-more
- **Why Choose Us** — 4 feature cards: Certified Pre-Owned, Best Price Guarantee, Easy Financing, 24/7 Support
- **Testimonials** — 4 customer reviews with star ratings
- **Contact Form** — Name, email, phone, and message fields with success feedback
- **Footer** — Company info, quick links, services, contact details, social media, copyright

### 🕐 World Clock
- Toggle via the **World Clock** button in the navbar
- Displays time in **6 default cities**: New York, London, Tokyo, Sydney, Dubai, Los Angeles
- Real-time updates **every second**
- Shows **HH:MM:SS** (12-hour with AM/PM) + current date
- **Add up to 8 more cities** from a dropdown (Paris, Singapore, Mumbai, Chicago, Toronto, Berlin, Hong Kong, São Paulo)
- **Remove any clock** with the × button
- Uses `Intl.DateTimeFormat` for accurate timezone handling

### 🎨 Design
- Dark/premium theme with gold (`#d4af37`) accent color
- Fully responsive: mobile, tablet, desktop
- Smooth hover animations on cards and buttons
- CSS Grid & Flexbox layouts
- Monospace font for the clock display

---

## 📁 Project Structure

```
car-selling-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── SearchBar.jsx / SearchBar.css
│   │   ├── FeaturedCars.jsx / FeaturedCars.css
│   │   ├── CarCard.jsx / CarCard.css
│   │   ├── WhyChooseUs.jsx / WhyChooseUs.css
│   │   ├── Testimonials.jsx / Testimonials.css
│   │   ├── ContactForm.jsx / ContactForm.css
│   │   ├── Footer.jsx / Footer.css
│   │   ├── WorldClock.jsx / WorldClock.css
│   │   └── ClockCard.jsx / ClockCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

---

## 📸 Screenshots

- **Landing Page** — Full-height hero with gradient background and animated scroll indicator
- **Car Grid** — Responsive 3-column grid of car cards with hover lift effects
- **World Clock** — Dark card grid showing live time with a digital monospace display
- **Contact Form** — Two-column layout with contact info and submission form

---

## 🛠️ Tech Stack

- **React 19** (Create React App)
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Intl.DateTimeFormat API** — For timezone-accurate clock rendering

---

## Original Create React App Documentation

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
