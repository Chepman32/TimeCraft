# Software Design Document: TimeCraft Calendar App

## 1. Executive Summary

TimeCraft is a production-ready iOS calendar application built with React Native, designed to provide a powerful offline-first calendar experience with gesture-driven interactions and fluid animations. The app combines sophisticated visual design with intuitive UX patterns, leveraging React Native Reanimated and React Native Skia for performant animations throughout the interface.

## 2. Product Overview

### 2.1 Core Identity
- **Name**: TimeCraft
- **Platform**: iOS (primary), with React Native architecture allowing future expansion
- **Monetization**: In-App Purchases (IAP)
- **Network Dependency**: Fully offline-capable
- **Design Philosophy**: Gesture-first interaction model with physics-based animations

### 2.2 Technology Stack
- **Framework**: React Native (latest stable)
- **Animation Libraries**:
  - React Native Reanimated 3.x for UI animations
  - React Native Skia for custom graphics and complex visual effects
- **State Management**: Redux Toolkit with Redux Persist for offline data
- **Local Storage**:
  - React Native MMKV for key-value storage
  - SQLite (via react-native-sqlite-storage) for event data
- **Calendar Logic**: date-fns for date manipulation
- **Gesture Handling**: React Native Gesture Handler
- **Icons**: React Native Vector Icons (Ionicons, Feather, MaterialCommunityIcons)
- **Navigation**: React Navigation 6.x with custom transitions

## 3. Application Architecture

### 3.1 Data Layer Architecture

#### 3.1.1 Local Database Schema

**Events Table**
```sql
CREATE TABLE events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  is_all_day INTEGER NOT NULL DEFAULT 0,
  location TEXT,
  location_coordinates TEXT,
  color TEXT,
  calendar_id TEXT NOT NULL,
  recurrence_rule TEXT,
  recurrence_id TEXT,
  reminder_timestamps TEXT,
  notification_ids TEXT,
  attachments TEXT,
  url TEXT,
  notes TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  FOREIGN KEY (calendar_id) REFERENCES calendars(id)
);
```

**Calendars Table**
```sql
CREATE TABLE calendars (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  icon TEXT,
  is_visible INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

**Tasks Table**
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  due_date TEXT,
  completed INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  priority INTEGER NOT NULL DEFAULT 0,
  calendar_id TEXT NOT NULL,
  reminder_timestamps TEXT,
  subtasks TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (calendar_id) REFERENCES calendars(id)
);
```

#### 3.1.2 Redux Store Structure
```javascript
{
  calendar: {
    selectedDate: ISO_STRING,
    viewMode: 'month' | 'week' | 'day' | 'agenda' | 'year',
    events: { [eventId]: EventObject },
    calendars: { [calendarId]: CalendarObject },
    tasks: { [taskId]: TaskObject },
    filters: {
      selectedCalendars: [calendarIds],
      showCompleted: boolean
    }
  },
  ui: {
    theme: 'light' | 'dark' | 'auto',
    firstDayOfWeek: 0-6,
    timeFormat: '12h' | '24h',
    dateFormat: string,
    defaultEventDuration: number,
    defaultCalendarId: string,
    notifications: {
      enabled: boolean,
      defaultReminders: [number]
    },
    gestures: {
      swipeSensitivity: number,
      longPressDelay: number
    }
  },
  iap: {
    isPremium: boolean,
    purchasedFeatures: [featureIds],
    subscriptionStatus: object
  },
  sync: {
    lastSyncTimestamp: number,
    pendingChanges: [changeObjects]
  }
}
```

### 3.2 Component Architecture

#### 3.2.1 Navigation Structure
```
Root Navigator (Stack)
├── Splash Screen
├── Onboarding Flow (Stack)
│   ├── Welcome
│   ├── Permissions
│   └── Setup
└── Main App (Custom Tab Navigator)
    ├── Calendar Views (Stack)
    │   ├── Month View
    │   ├── Week View
    │   ├── Day View
    │   ├── Agenda View
    │   ├── Year View
    │   ├── Event Details (Modal)
    │   └── Event Editor (Modal)
    ├── Tasks (Stack)
    │   ├── Task List
    │   ├── Task Details (Modal)
    │   └── Task Editor (Modal)
    ├── Search (Stack)
    │   ├── Search Interface
    │   └── Results
    └── Settings (Stack)
        ├── Main Settings
        ├── Calendar Management
        ├── Appearance
        ├── Notifications
        └── Premium (Modal)
```

## 4. Visual Design System

### 4.1 Color Palette

#### 4.1.1 Light Theme
```javascript
{
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',

  background: {
    primary: '#FFFFFF',
    secondary: '#F2F2F7',
    tertiary: '#E5E5EA',
    elevated: '#FFFFFF'
  },

  text: {
    primary: '#000000',
    secondary: '#3C3C43',
    tertiary: '#8E8E93',
    quaternary: '#C7C7CC',
    inverse: '#FFFFFF'
  },

  separator: {
    opaque: '#C6C6C8',
    transparent: 'rgba(60, 60, 67, 0.29)'
  },

  fill: {
    primary: 'rgba(120, 120, 128, 0.2)',
    secondary: 'rgba(120, 120, 128, 0.16)',
    tertiary: 'rgba(118, 118, 128, 0.12)',
    quaternary: 'rgba(116, 116, 128, 0.08)'
  },

  calendarColors: [
    '#FF3B30', '#FF9500', '#FFCC00', '#34C759',
    '#00C7BE', '#30B0C7', '#32ADE6', '#007AFF',
    '#5856D6', '#AF52DE', '#FF2D55', '#A2845E'
  ]
}
```

#### 4.1.2 Dark Theme
```javascript
{
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',

  background: {
    primary: '#000000',
    secondary: '#1C1C1E',
    tertiary: '#2C2C2E',
    elevated: '#1C1C1E'
  },

  text: {
    primary: '#FFFFFF',
    secondary: '#EBEBF5',
    tertiary: '#EBEBF5',
    quaternary: '#8E8E93',
    inverse: '#000000'
  },

  separator: {
    opaque: '#38383A',
    transparent: 'rgba(84, 84, 88, 0.65)'
  },

  fill: {
    primary: 'rgba(120, 120, 128, 0.36)',
    secondary: 'rgba(120, 120, 128, 0.32)',
    tertiary: 'rgba(118, 118, 128, 0.24)',
    quaternary: 'rgba(116, 116, 128, 0.18)'
  },

  calendarColors: [
    '#FF453A', '#FF9F0A', '#FFD60A', '#30D158',
    '#66D4CF', '#40CBE0', '#64D2FF', '#0A84FF',
    '#5E5CE6', '#BF5AF2', '#FF375F', '#AC8E68'
  ]
}
```

### 4.2 Typography

```javascript
{
  fonts: {
    regular: 'SF Pro Text',
    medium: 'SF Pro Text Medium',
    semibold: 'SF Pro Text Semibold',
    bold: 'SF Pro Text Bold',
    rounded: 'SF Pro Rounded'
  },

  sizes: {
    largeTitle: 34,
    title1: 28,
    title2: 22,
    title3: 20,
    headline: 17,
    body: 17,
    callout: 16,
    subheadline: 15,
    footnote: 13,
    caption1: 12,
    caption2: 11
  },

  lineHeights: {
    largeTitle: 41,
    title1: 34,
    title2: 28,
    title3: 25,
    headline: 22,
    body: 22,
    callout: 21,
    subheadline: 20,
    footnote: 18,
    caption1: 16,
    caption2: 13
  }
}
```

### 4.3 Spacing System

```javascript
{
  spacing: {
    xxxs: 2,
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64
  },

  borderRadius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 20,
    xxl: 28,
    round: 9999
  },

  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8
    }
  }
}
```

## 5. Feature Specifications

### 5.1 Splash Screen
- Animated logo with physics-based particle breakdown
- Database initialization
- State rehydration
- Smooth transition to onboarding or main app

### 5.2 Onboarding Flow
- Welcome screen with feature highlights
- Permission requests (notifications, calendar access)
- Initial setup (first calendar, preferences)
- Animated transitions between screens

### 5.3 Calendar Views

#### Month View
- Calendar grid with 6 weeks maximum
- Event indicators (dots, up to 3 visible)
- Today highlighting
- Swipe navigation between months
- Tap to select date
- Long press to create event

#### Week View
- 7-day timeline view
- Hourly grid from 00:00 to 24:00
- Current time indicator
- Event blocks with overflow handling
- Drag to create/move/resize events

#### Day View
- Single day detailed timeline
- 15-minute interval granularity
- Event blocks with full details
- Zoom in/out capability
- All-day events section

#### Agenda View
- Chronological event list
- Grouped by date sections
- Infinite scroll (90 days default)
- Search integration
- Swipe actions on events

#### Year View
- 12 mini calendar blocks
- Event count badges
- Heat map mode (optional)
- Tap month to navigate

### 5.4 Event Management

#### Event Details
- Full event information display
- Edit, duplicate, share, delete actions
- Location with map preview
- Attendees list
- Recurrence information
- Attachment viewer

#### Event Editor
- Title, description, location fields
- Date and time pickers
- All-day toggle
- Recurrence pattern selector
- Calendar selector
- Reminder configuration
- Attachment upload
- URL field
- Notes section

#### Quick Event Creation
- Simplified modal interface
- Natural language parsing
- Smart date/time suggestions
- Rapid creation workflow

### 5.5 Task Management
- Task list with filtering
- Priority levels (low, medium, high)
- Due date tracking
- Subtasks support
- Completion tracking
- Swipe actions

### 5.6 Search
- Real-time search results
- Filter by type (events, tasks)
- Filter by calendar
- Date range filtering
- Sort options

### 5.7 Settings
- Theme selection
- Calendar management
- Time/date format preferences
- Notification settings
- Gesture configuration
- Data export/import
- Premium features access

## 6. Animation Specifications

### 6.1 Reanimated Configurations
```javascript
const springConfigs = {
  gentle: { damping: 20, stiffness: 150, mass: 0.5 },
  bouncy: { damping: 12, stiffness: 200, mass: 0.8 },
  snappy: { damping: 25, stiffness: 300, mass: 0.3 },
  slow: { damping: 30, stiffness: 100, mass: 1.0 }
}
```

### 6.2 Gesture Animations
- Swipe to navigate: Spring animation with velocity
- Drag to create: Follow finger with snap to grid
- Pull to refresh: Elastic resistance
- Long press: Scale and lift effect

### 6.3 Skia Animations
- Confetti particles on task completion
- Ripple effects on date tap
- Shimmer effects on loading states
- Custom chart animations

## 7. Performance Optimization

### 7.1 Rendering
- Component memoization (React.memo)
- List virtualization (FlatList windowSize)
- Image lazy loading
- Query result caching

### 7.2 Database
- Indexed queries
- Batch operations
- Transaction wrapping
- Pagination

### 7.3 Animations
- Native driver usage
- Worklet functions
- GPU acceleration (Skia)
- Frame rate monitoring

## 8. Accessibility

### 8.1 VoiceOver Support
- Semantic labels on all interactive elements
- Accessibility hints
- Focus management
- State announcements

### 8.2 Dynamic Type
- Text scaling support
- Layout adaptation
- Maximum scale limits

### 8.3 Color Contrast
- WCAG AA compliance
- 4.5:1 minimum for body text
- Alternative indicators beyond color

### 8.4 Haptic Feedback
- Light impact for minor interactions
- Medium impact for important actions
- Heavy impact for significant actions
- User toggle control

## 9. Error Handling

### 9.1 Database Errors
- Transaction rollback
- Retry logic
- User notifications
- Data recovery

### 9.2 Network Errors
- Offline queue
- Exponential backoff
- Conflict resolution

### 9.3 User Feedback
- Toast messages
- Modal alerts
- Inline validation
- Undo options

## 10. Testing Strategy

### 10.1 Unit Tests
- Business logic
- Date utilities
- Validation functions
- State management

### 10.2 Integration Tests
- Database operations
- Redux flows
- Navigation
- IAP flows

### 10.3 UI Tests
- Critical user flows
- Accessibility compliance
- Gesture interactions
- Animation correctness

## 11. Security & Privacy

### 11.1 Data Storage
- Local-only storage
- No external transmission
- Encrypted SQLite option
- User data ownership

### 11.2 Permissions
- Minimal permission requests
- Clear explanations
- Optional features
- Runtime permission handling

### 11.3 Data Export
- User-controlled export
- Standard formats (ICS, JSON, CSV)
- Complete data portability

## 12. Future Enhancements

### 12.1 Cloud Sync
- Cross-device synchronization
- Real-time updates
- Conflict resolution
- Backup and restore

### 12.2 Collaboration
- Shared calendars
- Event invitations
- Comments and reactions

### 12.3 Widgets
- Home screen widgets
- Lock screen widgets
- Interactive widgets

### 12.4 Integrations
- Google Calendar sync
- Outlook sync
- Calendar subscriptions
- Third-party apps

### 12.5 AI Features
- Smart scheduling
- Event categorization
- Travel time estimation
- Conflict detection

---

**Document Version**: 1.0
**Last Updated**: 2025-10-24
**Status**: Implementation Complete
