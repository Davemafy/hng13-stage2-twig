# TicketFlow - Ticket Management Application

## Overview
TicketFlow is a frontend-only ticket management web application built with PHP/Twig templating and client-side JavaScript. All data is stored locally in the browser using localStorage, providing a privacy-focused solution without server-side data storage.

## Architecture

### Technology Stack
- **Backend (Template Rendering Only)**: PHP 8.2 with Twig 3.x templating engine
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Data Storage**: Browser localStorage API
- **Server**: PHP built-in development server

### Project Structure
```
.
├── composer.json           # PHP dependencies (Twig)
├── index.php              # Main router handling template rendering
├── templates/             # Twig template files
│   ├── base.twig         # Base layout with header/footer
│   ├── landing.twig      # Landing page with hero section
│   ├── auth.twig         # Login/Signup authentication page
│   ├── dashboard.twig    # Dashboard with ticket statistics
│   └── tickets.twig      # Ticket management CRUD page
├── public/
│   ├── css/
│   │   └── styles.css    # Global styles with responsive design
│   └── js/
│       ├── auth.js       # Authentication logic
│       ├── session.js    # Session management & route protection
│       ├── dashboard.js  # Dashboard statistics
│       └── tickets.js    # Ticket CRUD operations
└── vendor/               # Composer dependencies (auto-generated)
```

## Features

### 1. Landing Page (/)
- Beautiful hero section with gradient background
- Wavy SVG separator
- Decorative circles for visual appeal
- Feature cards highlighting app capabilities
- Call-to-action section
- Fully responsive design

### 2. Authentication (/auth)
- Togglable Login/Signup forms
- Client-side validation (email format, password length, etc.)
- User data stored in localStorage
- Session token generation on successful authentication
- Inline error messages and toast notifications

### 3. Dashboard (/dashboard)
- Protected route (requires active session)
- Real-time statistics:
  - Total Tickets
  - Open Tickets
  - In Progress Tickets
  - Closed Tickets
- Personalized welcome message
- Quick navigation to ticket management
- Logout functionality

### 4. Ticket Management (/tickets)
- Protected route (requires active session)
- Full CRUD operations:
  - **Create**: Modal form to add new tickets
  - **Read**: Display all tickets as cards
  - **Update**: Edit existing tickets
  - **Delete**: Remove tickets with confirmation
- Real-time list updates (no page reload)
- Status-based color coding:
  - Open: Green
  - In Progress: Amber/Yellow
  - Closed: Gray
- Form validation:
  - Title: Required
  - Status: Required (must be: open, in_progress, or closed)
  - Priority: Optional (low, medium, high)

### 5. Session Management
- Client-side route protection
- Automatic redirect to /auth if no session token found
- Session token stored as `ticketapp_session` in localStorage
- Current user info stored for personalization

## Data Storage Schema

### localStorage Keys
- `ticketapp_users`: Array of user objects
- `ticketapp_session`: Session token string
- `ticketapp_current_user`: Current user object
- `ticketapp_tickets`: Array of ticket objects

### User Object
```javascript
{
  name: string,
  email: string,
  password: string,
  createdAt: ISO date string
}
```

### Ticket Object
```javascript
{
  id: string (auto-generated),
  title: string (required),
  description: string (optional),
  status: 'open' | 'in_progress' | 'closed' (required),
  priority: 'low' | 'medium' | 'high' (optional),
  createdAt: ISO date string,
  updatedAt: ISO date string
}
```

## Design Guidelines

### Layout
- Maximum width: 1440px
- Centered container
- Responsive breakpoints:
  - Desktop: > 768px
  - Tablet: 481px - 768px
  - Mobile: ≤ 480px

### Color Palette
- Primary: #6366f1 (Indigo)
- Success/Open: #10b981 (Green)
- Warning/In Progress: #f59e0b (Amber)
- Danger/Closed: #6b7280 (Gray)
- Background: #f8fafc (Light gray)
- Surface: #ffffff (White)

### Accessibility
- Semantic HTML elements
- Keyboard navigation support
- Focus states on interactive elements
- ARIA labels where appropriate
- Proper color contrast ratios

## Running the Application

### Development Server
The application runs on PHP's built-in server:
```bash
php -S 0.0.0.0:5000 -t . index.php
```

### Routes
- `/` - Landing page
- `/auth` - Login/Signup
- `/dashboard` - Dashboard (protected)
- `/tickets` - Ticket management (protected)

## Security Considerations

### Client-Side Storage
- All data stored in browser localStorage
- No server-side database
- Data persists only in the user's browser
- Passwords stored in plain text (client-side only - acceptable for demo/learning purposes)

### Production Recommendations
For production use, consider:
- Server-side authentication with proper password hashing
- Database storage for persistent data
- HTTPS for secure communication
- Token-based authentication (JWT)
- CSRF protection
- Input sanitization on server-side

## Recent Changes
- **2025-10-26**: Initial project setup with complete ticket management system
- Created Twig templates for all pages
- Implemented client-side authentication with localStorage
- Built CRUD operations for tickets
- Added responsive CSS with status color coding
- Configured PHP router for template rendering

## User Preferences
- Clean, modern design with gradient accents
- Minimal dependencies (vanilla JavaScript preferred)
- Privacy-focused (client-side storage)
- Responsive and accessible UI
