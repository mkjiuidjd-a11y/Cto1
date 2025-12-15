# Clevery

A comprehensive mobile learning app built with Expo and React Native, featuring AI-powered study assistance, collaborative study spaces, social features, and community-based learning.

## 🚀 Features

- **Study Mate**: AI-powered study companion using Google Gemini for personalized learning assistance
- **Study Spaces**: Collaborative virtual study rooms for group learning
- **Social**: Social feed for sharing study progress and connecting with peers
- **Community**: Subject-specific communities for organized learning discussions
- **Profile**: User management, preferences, and study statistics

## 🛠 Tech Stack

- **Framework**: Expo + React Native
- **Language**: TypeScript
- **UI Library**: React Native Paper (Material Design 3)
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **AI Integration**: Google Gemini API
- **Database**: Supabase (PostgreSQL)
- **Styling**: Material Design 3 theming with dark/light mode support

## 📁 Project Structure

```
clevery/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components for each tab
│   │   ├── StudyMateScreen.tsx
│   │   ├── StudySpaceScreen.tsx
│   │   ├── SocialScreen.tsx
│   │   ├── CommunityScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── hooks/              # Custom React hooks
│   ├── services/           # External service integrations
│   │   ├── supabase.ts     # Supabase client
│   │   └── gemini.ts       # Gemini AI service
│   ├── store/              # State management (future)
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   │   └── env.ts          # Environment variable management
│   └── theme/              # App theming
│       └── theme.ts        # Material Design 3 themes
├── assets/                 # Static assets (images, fonts, etc.)
├── App.tsx                 # Main app component with navigation setup
└── package.json
```

## 🏗 Architecture Decisions

### Folder Structure
- **Separation of Concerns**: Each folder serves a specific purpose following React Native best practices
- **Scalability**: Structure supports growth with dedicated folders for services, hooks, and types
- **Component Reusability**: Common components go in `/components` for DRY principles

### Theming Strategy
- **Material Design 3**: Using React Native Paper's Material 3 implementation
- **Light/Dark Mode**: Comprehensive theming support built-in
- **Consistent Styling**: Centralized theme definitions ensure UI consistency

### Navigation Architecture
- **Bottom Tabs**: Primary navigation for the 5 main features
- **Stack Navigation**: Ready for future nested navigation patterns
- **Type Safety**: Navigation props are typed for better development experience

## 🛠 Development Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your device (for mobile testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clevery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env with your API keys and credentials
   nano .env
   ```

4. **Required Environment Variables**
   ```env
   # Supabase Configuration
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Gemini AI Configuration  
   GEMINI_API_KEY=your_google_gemini_api_key
   
   # WebRTC TURN Configuration (optional for now)
   TURN_USERNAME=your_turn_username
   TURN_CREDENTIAL=your_turn_credential
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

### Running the App

- **Start Metro bundler**: `npm start`
- **iOS simulator**: `npm run ios`
- **Android emulator**: `npm run android`
- **Web**: `npm run web`

## 🧪 Code Quality

### Linting & Formatting
```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting
npm run format:check

# Type checking
npm run typecheck
```

### Pre-commit Hooks
The project uses Husky and lint-staged for automated code quality checks before commits. Commits will be automatically linted and formatted.

### Configuration Files
- `.eslintrc.js` - ESLint configuration
- `.prettierrc.js` - Prettier formatting rules
- `.lintstagedrc.json` - lint-staged configuration for pre-commit hooks
- `tsconfig.json` - TypeScript configuration

## 🔧 Configuration

### Expo Configuration
The app uses Expo's configuration system for:
- App metadata (name, version, etc.)
- Extra configuration for environment variables
- Platform-specific settings

### Theme Customization
Themes are defined in `src/theme/theme.ts` using Material Design 3 color tokens. Both light and dark themes are implemented following Material Design guidelines.

## 📱 App Features

### Study Mate
- AI-powered study assistance using Gemini
- Personalized learning recommendations
- Interactive study sessions

### Study Spaces
- Virtual study rooms
- Group study coordination
- Real-time collaboration features

### Social
- Study progress sharing
- Peer connections
- Academic social networking

### Community
- Subject-based communities
- Discussion forums
- Knowledge sharing

### Profile
- User preferences
- Study statistics
- Achievement tracking

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time messaging and notifications
- [ ] Advanced AI features (question generation, content summarization)
- [ ] Offline support
- [ ] Push notifications
- [ ] Advanced analytics and progress tracking
- [ ] Integration with learning management systems (LMS)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use ESLint and Prettier for code consistency
- Write meaningful commit messages
- Add appropriate tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, email support@clevery.app or join our community Discord.

## 🙏 Acknowledgments

- Expo team for the excellent mobile development platform
- React Native Paper team for Material Design 3 implementation
- Google for Gemini AI capabilities
- Supabase for the backend infrastructure