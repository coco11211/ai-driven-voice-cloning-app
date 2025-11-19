# Build Instructions

This document provides detailed instructions for building the AI Voice Cloning Studio application for Windows 11.

## Prerequisites

Before building, ensure you have the following installed:

### Required Software

1. **Node.js** (v18.0.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (v9.0.0 or higher)
   - Comes with Node.js
   - Verify installation: `npm --version`

3. **Git**
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

4. **Windows 11** (64-bit)
   - Required for building Windows applications
   - Recommended: Latest version with all updates

### Optional Tools

- **Visual Studio Code**: Recommended IDE
- **Windows SDK**: For advanced Windows integration
- **Code Signing Certificate**: For production releases

## Initial Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-driven-voice-cloning-app.git
cd ai-driven-voice-cloning-app
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Electron 28
- React 18
- TypeScript
- Vite
- electron-builder
- All other project dependencies

**Note**: First installation may take 5-10 minutes depending on your internet connection.

## Development Build

### Run in Development Mode

```bash
# Terminal 1: Start Vite dev server
npm run dev

# Terminal 2: Start Electron
npm start
```

The application will:
- Start a development server at http://localhost:5173
- Open the Electron application window
- Enable hot module replacement (HMR)
- Open DevTools automatically

### Development Features

- **Hot Reload**: Changes to React components reload automatically
- **DevTools**: Chrome DevTools available for debugging
- **Source Maps**: Full source mapping for debugging
- **Fast Refresh**: Preserve component state during updates

## Production Build

### Build for Windows

```bash
npm run build:win
```

This command will:
1. Compile TypeScript to JavaScript
2. Bundle React application with Vite
3. Bundle Electron main process
4. Create Windows installer (NSIS)
5. Create portable executable
6. Output files to `release/` directory

### Build Output

After successful build, you'll find in the `release/` directory:

```
release/
├── AI Voice Cloning Studio-1.0.0-Windows-x64.exe    # NSIS Installer
└── AI Voice Cloning Studio-1.0.0-Portable.exe       # Portable Version
```

### Build Options

**NSIS Installer (Default)**
- Full installation wizard
- Desktop and Start Menu shortcuts
- Uninstaller included
- File associations
- Auto-update support
- Size: ~150-200 MB

**Portable Version**
- No installation required
- Runs from any location
- Portable settings
- USB-friendly
- Size: ~150-200 MB

### Advanced Build Commands

```bash
# Build only (no packaging)
npm run build:electron

# Build NSIS installer only
npm run build:win -- --win nsis

# Build portable only
npm run build:win -- --win portable

# Build with specific architecture
npm run build:win -- --x64
npm run build:win -- --ia32
npm run build:win -- --x64 --ia32  # Both
```

## Build Configuration

### Electron Builder Configuration

The build is configured in `electron-builder.json`:

```json
{
  "appId": "com.voicecloning.studio",
  "productName": "AI Voice Cloning Studio",
  "win": {
    "target": ["nsis", "portable"],
    "icon": "build/icon.ico"
  }
}
```

### Custom Icon

To use a custom application icon:

1. Create an ICO file with multiple resolutions (16x16 to 256x256)
2. Place it at `build/icon.ico`
3. Rebuild the application

**Icon Requirements:**
- Format: Windows ICO
- Resolutions: 16, 32, 48, 64, 128, 256 pixels
- Color depth: 32-bit with alpha channel

### Code Signing (Optional)

For production releases, sign your application:

1. Obtain a code signing certificate
2. Configure in `electron-builder.json`:

```json
{
  "win": {
    "certificateFile": "path/to/cert.pfx",
    "certificatePassword": "password",
    "signingHashAlgorithms": ["sha256"]
  }
}
```

3. Set environment variables:
```bash
set CSC_LINK=path\to\cert.pfx
set CSC_KEY_PASSWORD=your_password
```

## Troubleshooting

### Common Build Issues

**Issue: `npm install` fails**

Solutions:
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, reinstall
- Check internet connection
- Try with administrator privileges

**Issue: Build fails with "Out of memory"**

Solutions:
- Increase Node.js memory: `set NODE_OPTIONS=--max-old-space-size=4096`
- Close other applications
- Ensure at least 8GB RAM available

**Issue: Electron binary download fails**

Solutions:
- Check firewall/antivirus settings
- Use a VPN if in a restricted network
- Set npm proxy if behind corporate firewall:
  ```bash
  npm config set proxy http://proxy.company.com:8080
  npm config set https-proxy http://proxy.company.com:8080
  ```

**Issue: electron-builder fails**

Solutions:
- Ensure Windows SDK is installed
- Run as Administrator
- Check `release/` directory permissions
- Delete `node_modules` and reinstall

**Issue: Application won't start after build**

Solutions:
- Check Windows Event Viewer for errors
- Verify all dependencies in `package.json`
- Test in development mode first
- Check antivirus isn't blocking the executable

### Build Performance

To speed up builds:

1. **Use SSD**: Build on SSD rather than HDD
2. **Exclude from Antivirus**: Add project folder to exclusions
3. **Close Background Apps**: Free up system resources
4. **Incremental Builds**: Use `npm run build` instead of clean builds

### Debugging Build Issues

Enable verbose logging:

```bash
# Detailed npm logging
npm run build:win --verbose

# Debug electron-builder
set DEBUG=electron-builder
npm run build:win
```

Check build logs:
- Console output during build
- `release/builder-debug.yml` (if exists)
- Windows Event Viewer

## Distribution

### Testing the Build

Before distribution:

1. **Test Installation**
   - Run the installer on a clean Windows 11 system
   - Verify all features work
   - Test uninstallation

2. **Test Portable Version**
   - Run from different locations
   - Verify settings persistence
   - Test on USB drive

3. **Compatibility Testing**
   - Test on different Windows 11 builds
   - Test with different user permissions
   - Test with antivirus software

### Distribution Checklist

- [ ] Application signed with valid certificate
- [ ] Version number updated in `package.json`
- [ ] CHANGELOG updated with changes
- [ ] README updated if needed
- [ ] All tests passing
- [ ] No console errors in production build
- [ ] Installer tested on clean system
- [ ] Auto-update mechanism tested
- [ ] File associations working
- [ ] Shortcuts created properly

### Release Process

1. **Version Bump**
   ```bash
   npm version patch  # 1.0.0 -> 1.0.1
   npm version minor  # 1.0.0 -> 1.1.0
   npm version major  # 1.0.0 -> 2.0.0
   ```

2. **Build Release**
   ```bash
   npm run build:win
   ```

3. **Test Build**
   - Install on clean system
   - Verify all features
   - Check for errors

4. **Create Release**
   - Tag version in Git: `git tag v1.0.0`
   - Push tag: `git push --tags`
   - Create GitHub release
   - Upload installers
   - Write release notes

5. **Publish**
   - Upload to distribution channels
   - Update website download links
   - Announce on social media
   - Notify users of update

## CI/CD (GitHub Actions)

Automated builds are configured in `.github/workflows/build.yml`:

### Automatic Builds

Builds trigger on:
- Push to `main` or `develop` branches
- Pull requests
- Version tags (v*)

### Manual Trigger

```bash
# Push to trigger build
git push origin main

# Create tag for release
git tag v1.0.0
git push origin v1.0.0
```

### Build Artifacts

After CI build completes:
- Artifacts available in GitHub Actions tab
- Installers attached to GitHub Release (for tags)
- Download from Actions workflow runs

## Performance Optimization

### Reducing Build Size

1. **Remove Development Dependencies**
   - Only production deps in final build
   - electron-builder handles this automatically

2. **Optimize Images**
   - Compress images in `public/`
   - Use appropriate formats (WebP, optimized PNG)

3. **Tree Shaking**
   - Vite automatically removes unused code
   - Ensure proper ES6 module imports

4. **Code Splitting**
   - Already configured in `vite.config.ts`
   - Separate vendor bundles

### Build Speed Optimization

```json
// In electron-builder.json, add:
{
  "compression": "normal",  // Instead of "maximum"
  "asar": true,            // Enable asar for faster loading
}
```

## Environment Variables

Optional environment variables for build:

```bash
# Skip electron binary download (for CI)
set ELECTRON_SKIP_BINARY_DOWNLOAD=1

# Use custom electron mirror
set ELECTRON_MIRROR=https://npm.taobao.org/mirrors/electron/

# Build for specific architecture
set ELECTRON_ARCH=x64

# Custom build directory
set ELECTRON_BUILDER_CACHE=C:\custom\path
```

## Support

If you encounter issues:

1. Check this documentation
2. Search existing GitHub issues
3. Create new issue with:
   - Build logs
   - System information
   - Steps to reproduce
   - Error messages

## License

Build scripts and configuration are part of the project and follow the MIT License.

---

For more information, see:
- [README.md](README.md) - Project overview
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guidelines
- [USER_GUIDE.md](USER_GUIDE.md) - End-user documentation
