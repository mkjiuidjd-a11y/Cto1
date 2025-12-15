# Contributing to Clevery

Thank you for your interest in contributing to Clevery! This document provides guidelines and instructions for contributing to the project.

## 🚀 Getting Started

### Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/clevery.git
   cd clevery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

4. **Start development server**
   ```bash
   npm start
   ```

## 🛠 Development Workflow

### Branch Naming Convention
- `feature/feature-name` - New features
- `bugfix/bug-description` - Bug fixes
- `hotfix/critical-fix` - Critical production fixes
- `refactor/refactor-description` - Code refactoring
- `docs/documentation-update` - Documentation updates

### Commit Message Format
Follow conventional commits format:
```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(study-mate): add AI-powered question generation
fix(social-screen): resolve navigation state issue
docs(readme): update setup instructions
```

## 📝 Code Standards

### TypeScript Guidelines
- Use strict TypeScript configuration
- Define proper interfaces for all data structures
- Avoid `any` types when possible
- Use meaningful variable and function names

### React Native Best Practices
- Use functional components with hooks
- Follow React Native Paper components when possible
- Implement proper error boundaries
- Use proper state management patterns
- Optimize re-renders with React.memo when necessary

### File Organization
- One component per file
- Use index files for clean imports from folders
- Group related components together
- Keep utilities and helpers in dedicated folders

### Code Formatting
- Use ESLint and Prettier configurations provided
- Run `npm run lint:fix` before committing
- Format code with `npm run format`

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests
- Write tests for all new components and functions
- Use meaningful test descriptions
- Mock external dependencies appropriately
- Test both success and error scenarios

## 🔍 Code Review Process

### Pull Request Guidelines
1. **Ensure all tests pass** before submitting PR
2. **Update documentation** if needed
3. **Add appropriate labels** to your PR
4. **Keep PRs focused** - one feature/fix per PR
5. **Write descriptive PR descriptions** explaining what and why

### PR Template
When creating a PR, please include:
- **Description**: Brief explanation of changes
- **Type of change**: Bug fix, new feature, etc.
- **Testing**: How you tested the changes
- **Screenshots**: For UI changes
- **Checklist**:
  - [ ] Code follows style guidelines
  - [ ] Self-review completed
  - [ ] Tests added/updated
  - [ ] Documentation updated

## 🏗 Architecture Guidelines

### Component Structure
```tsx
// Good component structure
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

interface ComponentNameProps {
  title: string;
  onAction: () => void;
}

const ComponentName: React.FC<ComponentNameProps> = ({ title, onAction }) => {
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ComponentName;
```

### Service Integration
- Keep service clients in `/services` folder
- Use proper error handling
- Implement retry mechanisms where appropriate
- Document API usage with TypeScript interfaces

### Theme Usage
- Use theme colors from the centralized theme
- Implement both light and dark mode support
- Follow Material Design 3 guidelines

## 🐛 Reporting Bugs

### Bug Report Template
When reporting bugs, please include:
- **Environment**: Device, OS version, Expo SDK version
- **Steps to reproduce**: Detailed steps
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots/Logs**: If applicable
- **Code snippet**: If related to specific code

## 💡 Feature Requests

### Feature Request Template
- **Feature description**: Clear description of the feature
- **Use case**: Why this feature would be useful
- **Proposed implementation**: How you think it could be implemented
- **Alternative solutions**: Any alternatives you've considered

## 📚 Resources

### Documentation
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Paper](https://reactnativepaper.com/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tools
- [Expo CLI](https://docs.expo.dev/workflow/expo-cli/)
- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Flipper](https://fbflipper.com/) for debugging

## ❓ Getting Help

- **Discord**: Join our community Discord server
- **GitHub Discussions**: For questions and feature discussions
- **Issues**: For bug reports and specific problems
- **Email**: support@clevery.app

## 🎯 Priorities

Current development priorities:
1. User authentication system
2. Real-time messaging
3. Advanced AI features
4. Offline support
5. Performance optimizations

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing to Clevery! 🙏