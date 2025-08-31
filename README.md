# 🔗 Simple Link Shortener

A lightweight React application for shortening URLs with a clean, user-friendly interface.

## Features

- **URL Shortening**: Convert long URLs into short, shareable links
- **Copy to Clipboard**: One-click copying of shortened URLs
- **Link History**: View all previously shortened links in the current session
- **Responsive Design**: Clean, mobile-friendly interface
- **Client-Side Only**: No backend required - runs entirely in the browser

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd simple-link-shortener
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

1. Enter a URL in the input field
2. Click the "Shorten" button to generate a shortened link
3. Use the "Copy" button to copy the shortened URL to your clipboard
4. Click on any shortened link to visit the original URL

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production

## Technology Stack

- **React 18** - Frontend framework
- **React Scripts** - Build tooling and development server
- **HTML5** - Markup
- **CSS-in-JS** - Inline styling

## Project Structure

```
simple-link-shortener/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js             # Main application component
│   └── index.js           # Application entry point
├── package.json           # Project dependencies and scripts
└── README.md             # Project documentation
```

## How It Works

This is a client-side URL shortener that generates random short codes for your URLs. The shortened links are stored locally in the browser session and will redirect to the original URLs when clicked.

**Note**: Since this is a client-side application, the shortened links are only valid within the current session and domain. For production use, you would need to implement a backend service to store and resolve the URL mappings.

## Browser Support

This application supports all modern browsers that are compatible with React 18:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).