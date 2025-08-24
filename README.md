# Caps Lock Password Alert Chrome Extension

A Chrome extension that turns password fields red with a Caps Lock icon when Caps Lock is enabled, helping users avoid entering passwords with unintended capitalization.

## Features

- **Instant Detection**: Detects Caps Lock state immediately on mouse movement
- **Visual Warnings**: Red background on password fields when Caps Lock is on
- **Caps Lock Icon**: Shows ⇪ symbol inside password fields as a clear indicator
- **Universal Compatibility**: Works on all websites
- **Dynamic Support**: Handles password fields added after page load
- **Lightweight**: No permissions required, privacy-friendly
- **Professional Design**: Clean, unobtrusive interface that looks native

## Installation

### From Source

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension directory
5. The extension will be loaded and active immediately

## How It Works

The extension monitors mouse movements and keyboard events to detect when Caps Lock is enabled. When detected, it immediately applies visual warnings to all password fields on the page:

- **Red background** on password fields
- **⇪ icon** positioned inside the password field
- **Real-time updates** when Caps Lock is toggled

## Installation

### From Source

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension directory
5. The extension will be loaded and active immediately

### Usage

1. Visit any website with password fields
2. Move your mouse to activate Caps Lock detection
3. If Caps Lock is on, password fields will turn red with a ⇪ icon
4. Turn off Caps Lock to clear the warning

## Files

- `manifest.json` - Extension configuration with Caps Lock icons
- `content.js` - Main logic for detecting Caps Lock and styling password fields
- `styles.css` - CSS styles for warning appearance and icon
- `icon16.png`, `icon48.png`, `icon128.png` - Caps Lock themed extension icons
- `README.md` - This documentation

## Browser Compatibility

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

## Privacy & Security

This extension:
- ✅ Does not collect or transmit any data
- ✅ Only operates on the current page
- ✅ Does not access password values
- ✅ Requires no special permissions
- ✅ Open source code for full transparency

## Technical Details

- **Detection Method**: Uses `getModifierState('CapsLock')` API
- **Activation Trigger**: Mouse movement, keyboard events, input focus
- **Icon Positioning**: Fixed positioning with dynamic updates
- **Performance**: Minimal CPU usage, event-driven architecture

## Development

To modify the extension:

1. Edit the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon for this extension
4. Test your changes

## License

Open source - feel free to modify and distribute.
