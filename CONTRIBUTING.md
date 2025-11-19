# Contributing to AI Voice Cloning Studio

Thank you for your interest in contributing to AI Voice Cloning Studio! This document provides guidelines and information for contributors.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](issues)
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - System information (OS, app version)
   - Error logs if available

### Suggesting Features

1. Check existing feature requests first
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Potential implementation approach
   - Any relevant mockups or examples

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/ai-driven-voice-cloning-app.git
   cd ai-driven-voice-cloning-app
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Write clear, commented code
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   ```bash
   npm run dev        # Test in development
   npm run build:win  # Test production build
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Use conventional commit format:
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes
   - `refactor:` Code refactoring
   - `test:` Test additions/changes
   - `chore:` Build process or auxiliary tool changes

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create a Pull Request on GitHub

## Development Setup

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Git
- Windows 11 (for testing Windows builds)

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/ai-driven-voice-cloning-app.git
cd ai-driven-voice-cloning-app

# Install dependencies
npm install

# Run in development mode
npm run dev
```

### Project Structure

```
ai-driven-voice-cloning-app/
├── electron/           # Electron main process
│   ├── main.ts        # Application entry point
│   └── preload.ts     # Preload script
├── src/               # React application
│   ├── components/    # React components
│   ├── App.tsx       # Main app component
│   └── main.tsx      # React entry point
├── build/            # Build resources
├── public/           # Static assets
└── release/          # Build output
```

### Available Scripts

```bash
npm run dev              # Development mode
npm run build           # Build for production
npm run build:electron  # Build Electron app
npm run build:win       # Build Windows installer
npm start              # Start Electron app
npm run lint           # Run ESLint
npm run typecheck      # TypeScript type checking
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Properly type all functions and variables
- Avoid `any` type unless absolutely necessary
- Use interfaces for object shapes

### React

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use meaningful component and variable names

### CSS

- Use CSS variables for theming
- Follow BEM naming convention when appropriate
- Keep styles scoped to components
- Ensure responsive design

### Code Style

- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Add trailing commas in multiline objects/arrays
- Run ESLint before committing

## Testing

### Manual Testing

Before submitting a PR:

1. Test all modified functionality
2. Test on Windows 11
3. Check for console errors
4. Verify UI responsiveness
5. Test in both development and production builds

### Automated Testing

```bash
npm run test        # Run tests (when implemented)
npm run test:watch  # Watch mode
```

## Documentation

- Update README.md for significant changes
- Update USER_GUIDE.md for user-facing features
- Add JSDoc comments for complex functions
- Update CHANGELOG.md (if exists)

## Commit Messages

Use conventional commit format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Examples:**

```
feat(recording): add pause/resume functionality

Add ability to pause and resume audio recordings.
Includes UI controls and state management.

Closes #123
```

```
fix(ui): resolve button alignment issue

Buttons were misaligned on smaller screens.
Updated CSS flexbox properties.
```

## Review Process

1. Automated checks must pass (linting, build)
2. Code review by maintainers
3. Testing verification
4. Documentation review
5. Merge when approved

## Recognition

Contributors will be:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Credited in the application (for significant contributions)

## Questions?

- Open a discussion on GitHub
- Join our Discord server
- Email: dev@voicecloningstudio.com

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making AI Voice Cloning Studio better!
