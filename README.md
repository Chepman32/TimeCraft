# TimeCraft Calendar App

**Craft Your Perfect Day**

TimeCraft is a powerful, offline-first iOS calendar application built with React Native. It features a beautiful design with smooth animations, gesture-driven interactions, and comprehensive event and task management capabilities.

## Features

### Core Functionality
- **Multiple Calendar Views**: Month, Week, Day, Agenda, and Year views
- **Event Management**: Create, edit, and delete events with rich details
- **Task Management**: Organize tasks with priorities, due dates, and subtasks
- **Recurring Events**: Support for complex recurrence patterns
- **Reminders**: Multiple reminders per event/task with notifications
- **Offline-First**: Full functionality without internet connection
- **Search**: Powerful search across events and tasks

### User Experience
- **Gesture-Based Navigation**: Intuitive swipe, pinch, and long-press gestures
- **Smooth Animations**: Physics-based animations using Reanimated and Skia
- **Custom Animations**: Confetti effects, ripples, shimmer effects
- **Haptic Feedback**: Tactile feedback for interactions
- **Dark Mode**: Automatic light/dark theme switching
- **Customizable**: Multiple calendar colors, app icons, and settings

### Premium Features
- Advanced recurrence patterns
- Voice search
- Weather integration
- Custom app icons and themes
- Unlimited calendars
- Cloud sync (coming soon)

## Technology Stack

- **Framework**: React Native 0.73
- **State Management**: Redux Toolkit with Redux Persist
- **Database**: SQLite (react-native-sqlite-storage)
- **Animations**: React Native Reanimated 3 & React Native Skia
- **Navigation**: React Navigation 6
- **Date Handling**: date-fns
- **Local Storage**: React Native MMKV
- **Gestures**: React Native Gesture Handler
- **Icons**: React Native Vector Icons

## Project Structure

```
TimeCraft/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Common components (Button, Card, Input, Modal)
│   │   ├── calendar/       # Calendar-specific components
│   │   ├── tasks/          # Task-specific components
│   │   └── animations/     # Custom animations
│   ├── screens/            # Screen components
│   │   ├── splash/         # Splash screen
│   │   ├── onboarding/     # Onboarding flow
│   │   ├── calendar/       # Calendar views
│   │   ├── tasks/          # Task management
│   │   ├── search/         # Search functionality
│   │   └── settings/       # App settings
│   ├── navigation/         # Navigation configuration
│   ├── store/              # Redux store and slices
│   ├── database/           # SQLite operations
│   ├── utils/              # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── services/           # External services
│   ├── types/              # TypeScript types
│   ├── theme/              # Theme configuration
│   └── App.tsx             # Root component
├── android/                # Android native code
├── ios/                    # iOS native code
└── package.json            # Dependencies
```

## Installation

### Prerequisites
- Node.js >= 18
- React Native development environment set up
- iOS: Xcode and CocoaPods
- Android: Android Studio and SDK

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd TimeCraft
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies:
```bash
cd ios && pod install && cd ..
```

4. Run the app:

iOS:
```bash
npm run ios
```

Android:
```bash
npm run android
```

## Development

### Running in Development Mode
```bash
npm start
```

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

## Architecture

### State Management
The app uses Redux Toolkit for state management with the following slices:
- **Calendar Slice**: Events, calendars, tasks, filters
- **UI Slice**: Theme, preferences, settings
- **IAP Slice**: Premium features and subscriptions
- **Sync Slice**: Sync status and pending changes

### Database Schema
SQLite database with three main tables:
- **Events**: Event data with recurrence support
- **Calendars**: Calendar definitions
- **Tasks**: Task data with subtasks

### Navigation Flow
```
Splash Screen → Onboarding (Welcome → Permissions → Setup) → Main App
Main App:
  ├── Calendar Views (Month/Week/Day/Agenda/Year)
  ├── Tasks
  ├── Search
  └── Settings
```

## Key Components

### Month View
- Calendar grid with event indicators
- Swipe to navigate months
- Tap dates to view events
- Long press to create events

### Event Editor
- Full-featured event creation/editing
- Recurrence patterns
- Multiple reminders
- Location with map preview
- Attachments (Premium)

### Task Management
- Task lists with filtering
- Checkbox completion
- Priority indicators
- Subtask support

### Animations
- Splash screen physics simulation
- Gesture-driven view transitions
- Confetti effects on completion
- Smooth list animations

## Customization

### Themes
The app supports light and dark themes that adapt to system preferences. Theme colors and styles are defined in `src/theme/`.

### Calendar Colors
12 pre-defined calendar colors available, customizable per calendar.

### Settings
Users can customize:
- First day of week
- Time format (12h/24h)
- Default event duration
- Notification preferences
- Gesture sensitivity

## Contributing

We welcome contributions! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## License

[License information here]

## Credits

Created by [Your Name/Team]

Icons by React Native Vector Icons
Design inspired by iOS Human Interface Guidelines

## Support

For issues, questions, or feature requests, please:
- Open an issue on GitHub
- Email: support@timecraft.app
- Visit: https://timecraft.app

---

**TimeCraft** - Craft Your Perfect Day
