# Full Stack Developer Portfolio

A professional portfolio website built with React, TypeScript, Tailwind CSS, Node.js, and Socket.io.

## Features

- Modern, responsive design with dark theme
- Real-time contact form with Socket.io
- Email sending via Nodemailer
- Smooth animations and transitions
- Fully responsive across all devices

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, React Router, Socket.io Client
- **Backend:** Node.js, Express, Socket.io, Nodemailer

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Frontend Setup

```bash
cd portfolio-client
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### Backend Setup

```bash
cd portfolio-server
npm install
cp .env.example .env
# Edit .env with your email credentials
npm run dev
```

The backend will run on `http://localhost:5000`

### Email Configuration

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password at https://myaccount.google.com/apppasswords
4. Add credentials to `portfolio-server/.env`:
   - `EMAIL_USER` = your Gmail address
   - `EMAIL_PASS` = your App Password

## Project Structure

```
myPortfolio/
├── portfolio-client/       # React frontend
│   ├── src/
│   │   ├── components/     # Navbar, Footer
│   │   ├── pages/          # Home, About, Services, Experience, Contact
│   │   ├── App.tsx         # Main app with routing
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Tailwind styles
│   └── package.json
└── portfolio-server/       # Node.js backend
    ├── server.js           # Express + Socket.io server
    └── package.json
```

## Pages

- **Home** - Hero section, stats, skills showcase
- **About** - Background, tech stack, quick facts
- **Services** - Service offerings with details
- **Experience** - Work history, education, achievements
- **Contact** - Contact form with real-time email sending
