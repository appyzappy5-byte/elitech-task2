# SummitPass - Premium Adventure Trekking Platform

A premium login authentication website for a fictional adventure trekking platform called "SummitPass". This is a static HTML/CSS/JavaScript project designed to run perfectly on GitHub Pages.

## Features

- **Premium Design**: Forest green, warm beige, charcoal, off-white, and muted orange color palette
- **Authentication System**: Complete registration and login functionality using localStorage
- **Protected Dashboard**: User dashboard with membership info, upcoming treks, and activity tracking
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Elegant transitions and micro-interactions
- **Form Validation**: Client-side validation with real-time feedback
- **Password Toggle**: Show/hide password functionality
- **Notifications**: Success and error toast notifications

## Demo Credentials

For testing purposes, a demo account is pre-configured:

- **Email**: demo@summitpass.com
- **Password**: demo123

Or register a new account using the registration form.

## Project Structure

```
summitpass/
├── index.html      # Main HTML file with all sections
├── style.css       # Premium styling with custom color palette
├── script.js       # Authentication logic and interactions
├── README.md       # This file
└── .nojekyll       # GitHub Pages configuration
```

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. No build process or dependencies required

### GitHub Pages Deployment

1. Create a new repository on GitHub
2. Upload all files to the repository root
3. Go to repository Settings > Pages
4. Select the main branch as source
5. Your site will be live at `https://yourusername.github.io/repository-name`

## Design Specifications

### Color Palette

- **Forest Green**: `#2D5A3D` (Primary)
- **Warm Beige**: `#F5EDE0` (Secondary)
- **Charcoal**: `#2C2C2C` (Text)
- **Off-White**: `#FAFAF8` (Background)
- **Muted Orange**: `#D4A574` (Accent)

### Typography

- **Headings**: Playfair Display (Google Fonts)
- **Body**: Inter (Google Fonts)

### Sections

1. **Hero Section**: Introduction with call-to-action
2. **Features Section**: Platform benefits and features
3. **Auth Section**: Login and registration forms
4. **Dashboard**: Protected user area with:
   - Welcome message
   - Membership level and progress
   - Upcoming trek details
   - Trek points
   - Recent activity
5. **Footer**: Brand info and links

## Technical Details

- **No Frameworks**: Pure HTML, CSS, and vanilla JavaScript
- **No Dependencies**: Self-contained with CDN fonts only
- **localStorage**: Used for demo authentication (not production-ready)
- **Client-Side Validation**: Email format, password strength, matching passwords
- **Responsive**: Mobile-first approach with breakpoints at 1024px, 768px, and 480px

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This is a demo project for educational purposes
- localStorage authentication is not secure for production use
- All data is stored locally in the browser
- Clearing browser data will reset all user accounts

## License

This is a demo project. Feel free to use it for learning and experimentation.

---

Built with ❤️ for adventure enthusiasts
