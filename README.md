# F1 Enhanced Dashboard 2025

A comprehensive Formula 1 dashboard built with React, featuring enhanced sector timing analysis, track layout visualization, and interactive lap charts.

## Features

🏁 **Enhanced F1 Data Visualization**
- Real-time race and qualifying results
- Sector timing analysis with fastest sector indicators
- Interactive track layout with sector highlighting
- Lap time charts with team color coding
- Weather conditions and session data
- Podium visualization with driver standings

🎨 **Official F1 Design System**
- Authentic F1 color scheme and typography
- Responsive design for all screen sizes
- Smooth animations and transitions
- Professional racing aesthetics

📊 **Interactive Components**
- Race/Qualifying session switching
- Multiple race selection
- Hover effects and interactive elements
- Real-time data updates

## Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd "/Users/austinwallace/Formula 1/f1_react"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
f1_react/
├── public/
│   ├── index.html          # Main HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/
│   │   └── F1Dashboard.js  # Main dashboard component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Data Structure

The dashboard includes comprehensive 2025 F1 season data:

- **Race Results**: Position, driver info, lap times, sector times
- **Qualifying Results**: Grid positions and sector analysis
- **Weather Data**: Air/track temperature, humidity, wind speed
- **Lap Times**: Detailed lap-by-lap performance data
- **Team Information**: Colors, abbreviations, and branding

## Technologies Used

- **React 18** - Modern React with hooks
- **Recharts** - Interactive charts and data visualization
- **CSS3** - Custom styling with F1 design tokens
- **Google Fonts** - Oswald and Inter typography
- **SVG** - Custom track layout illustrations

## Customization

### Adding New Races
Edit the `complete2025F1Data` object in `F1Dashboard.js` to add new race data.

### Styling
Modify the `F1_DESIGN_TOKENS` object to customize colors, typography, and spacing.

### Team Colors
Update the `teamData` object to modify team colors and abbreviations.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Optimized with React.memo and useMemo
- Lazy loading for large datasets
- Responsive images and SVG graphics
- Efficient re-rendering strategies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

---

**Built with ❤️ for Formula 1 fans**

For questions or support, please open an issue in the repository.
