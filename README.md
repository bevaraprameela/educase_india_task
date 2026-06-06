# PopX - Mobile-First React Application

A responsive React.js application designed with a mobile-first approach (375px width). PopX includes landing, authentication, and profile management screens with a clean, modern UI.

## Features

- ✨ **4 Responsive Screens**: Landing, Login, Signup, and Profile
- 📱 **Mobile-First Design**: Optimized for 375px mobile screens with desktop scaling
- ⚡ **React Router Integration**: Smooth navigation between pages
- 🎨 **Clean UI**: Modern design with 8px border radius and proper spacing
- ♿ **Reusable Components**: Button and Input components for consistent styling
- 🎯 **Production-Ready**: Fully functional with proper state management

## Tech Stack

- **React 18.2.0** - UI library
- **React Router DOM 6.14.0** - Client-side routing
- **Vite** - Build tool for fast development
- **CSS** - Styling with mobile-first responsive design

## Project Structure

```
PopX/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Input.jsx
│   │   └── Input.css
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Landing.css
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Signup.jsx
│   │   ├── Signup.css
│   │   ├── Profile.jsx
│   │   └── Profile.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Navigate to the project directory:
```bash
cd PopX
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`.

## Build

Create an optimized production build:
```bash
npm run build
```

## Preview

Preview the production build:
```bash
npm run preview
```

## Screens Overview

### 1. Landing Screen
- Welcome message with call-to-action buttons
- Light gray background (#F7F8F9)
- Primary button for account creation
- Secondary button for login

### 2. Login Screen
- Email and password input fields
- Signin form with gray button (#CBCBCB)
- Navigation to profile on successful login

### 3. Signup Screen
- Multi-field form: Full Name, Phone, Email, Password, Company
- Agency radio button selection
- Purple primary button (#6C25FF)
- Navigation to profile on account creation

### 4. Profile Screen
- User profile display with circular avatar
- Edit icon overlay on profile image
- User information (name, email)
- Description text section

## Responsive Design

The application is fully responsive and adapts to different screen sizes:

- **Mobile (≤375px)**: Optimized for small phones
- **Tablet (376px - 768px)**: Mid-size scaling
- **Desktop (≥769px)**: Full-width optimized layout

## Color Palette

- **Primary Purple**: #6C25FF
- **Secondary Light Purple**: #CEBAFB
- **Background Gray**: #F7F8F9
- **Button Gray**: #CBCBCB
- **Text Dark**: #333
- **Text Light**: #666

## Component Usage

### Button Component
```jsx
<Button
  label="Click Me"
  variant="primary" // or "secondary", "login"
  fullWidth={true}
  onClick={handleClick}
/>
```

### Input Component
```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  name="email"
  value={email}
  onChange={handleChange}
  required={true}
/>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Author

Created as a responsive mobile-first React application.
