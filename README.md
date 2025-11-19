# AI Voice Cloning Studio

A professional, production-ready Windows 11 application for AI-driven voice cloning and text-to-speech synthesis.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%2011-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

### 🎙️ Audio Recording
- High-quality audio recording with real-time waveform visualization
- Support for multiple audio formats (WAV, MP3, OGG, M4A, FLAC)
- Pause/resume functionality
- Built-in recording tips and best practices

### 🎭 Voice Cloning
- Train custom voice models from audio samples
- Generate speech with cloned voices
- Manage multiple voice models
- Support for cloud-based voice cloning APIs

### 📁 Project Management
- Organize recordings and models into projects
- Track project statistics
- Easy project creation and management

### ⚙️ Settings & Configuration
- API key configuration for cloud services
- Audio quality settings
- Microphone device selection
- Auto-save functionality
- Dark/Light theme support

### 🔄 Auto-Updates
- Automatic update checking
- Background update downloads
- One-click update installation

### 💾 Data Persistence
- Automatic saving of settings and preferences
- Project and model storage
- Recording history

## System Requirements

- **Operating System**: Windows 11 (64-bit)
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB for application + space for recordings
- **Microphone**: Any compatible audio input device
- **Internet**: Required for cloud-based voice cloning features (optional)

## Installation

### From Release

1. Download the latest installer from the [Releases](releases) page
2. Run `AI-Voice-Cloning-Studio-1.0.0-Windows-x64.exe`
3. Follow the installation wizard
4. Launch the application from the Start Menu or Desktop shortcut

### Portable Version

1. Download the portable version from the [Releases](releases) page
2. Extract the ZIP file to your desired location
3. Run `AI Voice Cloning Studio.exe`

## Building from Source

### Prerequisites

- Node.js 18+ and npm
- Git

### Build Steps

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-driven-voice-cloning-app.git
cd ai-driven-voice-cloning-app

# Install dependencies
npm install

# Build for Windows
npm run build:win

# The installer will be in the 'release' directory
```

### Development Mode

```bash
# Run in development mode
npm run dev

# In a separate terminal, start Electron
npm start
```

## Usage Guide

### Recording Audio

1. Navigate to the **Record** tab
2. Click **Start Recording**
3. Speak clearly into your microphone
4. Click **Stop** when finished
5. Preview your recording with the **Play** button
6. Click **Save** to export the recording

### Creating a Voice Model

1. Go to the **Voice Clone** tab
2. Enter a name for your voice model
3. Click **Select Audio File** and choose a high-quality voice sample
4. Click **Train Voice Model**
5. Wait for the training process to complete

### Generating Speech

1. In the **Voice Clone** tab, select a trained voice model
2. Enter the text you want to convert to speech
3. Click **Generate Speech**
4. Listen to the generated audio

### Managing Projects

1. Navigate to the **Projects** tab
2. Click **New Project** to create a project
3. Enter project details
4. Organize your recordings and models within projects

## Configuration

### API Integration

To use cloud-based voice cloning services:

1. Go to **Settings**
2. Enter your API key from supported providers:
   - ElevenLabs
   - Resemble.ai
   - Custom TTS services
3. Click **Save Settings**

### Audio Settings

Adjust audio quality and input device in the Settings panel:
- **Audio Quality**: Low, Medium, High, Ultra
- **Microphone Device**: Select your preferred input device
- **Auto-save**: Enable/disable automatic recording saves

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Desktop Framework**: Electron 28
- **Build Tool**: Vite 5
- **Audio Processing**: Web Audio API, WaveSurfer.js
- **State Management**: React Hooks
- **Styling**: Custom CSS with CSS Variables
- **Packaging**: electron-builder

## Architecture

```
ai-driven-voice-cloning-app/
├── electron/              # Electron main process
│   ├── main.ts           # App entry point
│   └── preload.ts        # Preload script (IPC bridge)
├── src/                  # React application
│   ├── components/       # UI components
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # React entry point
│   └── index.css        # Global styles
├── build/               # Build resources
│   ├── icon.ico        # Windows icon
│   └── installer.nsh   # NSIS installer script
└── public/             # Static assets
```

## Security & Privacy

- All recordings are stored locally on your device
- API keys are encrypted in local storage
- No data is transmitted without explicit user action
- Voice models are stored locally unless using cloud services

## Troubleshooting

### Microphone Not Working

1. Check Windows microphone permissions
2. Verify the correct device is selected in Settings
3. Ensure no other application is using the microphone

### Installation Issues

1. Run the installer as Administrator
2. Disable antivirus temporarily during installation
3. Check Windows SmartScreen settings

### Application Won't Start

1. Check if Windows 11 is up to date
2. Verify system requirements
3. Check event logs for error details

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Electron team for the amazing framework
- React team for the powerful UI library
- All contributors and testers

## Support

For support, please:
- Open an issue on GitHub
- Check the documentation
- Contact: support@voicecloningstudio.com

## Roadmap

- [ ] Support for multiple languages
- [ ] Real-time voice transformation
- [ ] Batch processing
- [ ] Cloud sync for projects
- [ ] Mobile companion app
- [ ] Plugin system for custom voices
- [ ] Advanced audio editing tools

---

Made with ❤️ for voice enthusiasts and content creators
