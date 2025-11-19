# Build Assets

This directory contains build-time assets for the Windows application.

## Required Files

### icon.ico
The application icon file. This should be a Windows ICO file with multiple resolutions:
- 16x16
- 32x32
- 48x48
- 64x64
- 128x128
- 256x256

You can create an ICO file from PNG images using online tools like:
- https://www.icoconverter.com/
- https://convertio.co/png-ico/
- https://favicon.io/

## Creating Your Icon

1. Design your icon in a square format (at least 512x512px)
2. Export as PNG
3. Convert to ICO with multiple resolutions
4. Place the icon.ico file in this directory
5. The build process will automatically use it

## Temporary Icon Note

For initial builds without a custom icon, electron-builder will use the default Electron icon.
To add your custom icon later, simply replace the icon.ico file and rebuild.
