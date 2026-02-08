# AI Screenshot Tool - Browser Extension

A powerful browser extension that captures screenshots and analyzes them using AI.

## Features

- 📷 **Screenshot Capture** - Capture visible tab instantly
- 🤖 **AI Analysis** - Analyze images with Claude AI
- 📝 **OCR Text Extraction** - Extract text from screenshots
- 💾 **Download** - Save screenshots locally
- 📋 **Copy Text** - Copy extracted text to clipboard

## File Structure

Create a folder with these files:

```
screenshot-ai-tool/
├── manifest.json
├── popup.html
├── popup.js
├── background.js
├── content.js
├── content.css
├── icon16.png
├── icon48.png
└── icon128.png
```

## Creating Icons

You need three icon files (16x16, 48x48, and 128x128 pixels):

### Option 1: Use Online Tools
- Visit [Canva](https://www.canva.com) or [Figma](https://www.figma.com)
- Create square images with a camera icon
- Export as PNG in three sizes

### Option 2: Use Simple Emoji Icons
Create simple colored squares with emojis:
1. Open any image editor
2. Create 16x16, 48x48, and 128x128 pixel canvases
3. Fill with a gradient background
4. Add a camera emoji or icon
5. Save as icon16.png, icon48.png, icon128.png

### Option 3: Download Free Icons
- Visit [Flaticon](https://www.flaticon.com) - search "camera"
- Visit [Icons8](https://icons8.com) - search "screenshot"
- Download and resize to required dimensions

## Installation Instructions

### Chrome / Edge / Brave
1. Open your browser
2. Go to `chrome://extensions/` (or `edge://extensions/`)
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select your extension folder
6. The extension icon will appear in your toolbar

### Firefox
1. Open Firefox
2. Go to `about:debugging`
3. Click **This Firefox**
4. Click **Load Temporary Add-on**
5. Select the `manifest.json` file from your folder
6. The extension will be active until you restart Firefox

### Opera
1. Open Opera
2. Go to `opera://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select your extension folder

## How to Use

1. **Take Screenshot**
   - Click the extension icon
   - Click "Take Screenshot" button
   - Your current tab will be captured

2. **Analyze with AI**
   - After capturing, click "Analyze with AI"
   - Wait for AI to analyze the image
   - View detailed description

3. **Extract Text**
   - Click "Extract Text (OCR)"
   - All text from the image will be extracted
   - Click "Copy Text" to copy to clipboard

4. **Download**
   - Click "Download" to save the screenshot
   - File will be saved as `screenshot_[timestamp].png`

## AI Configuration

The extension uses Claude AI through Anthropic's API. Since you're using this in claude.ai environment, the API calls will work automatically.

For standalone usage:
1. Get an API key from [Anthropic Console](https://console.anthropic.com)
2. Add your API key in the code (popup.js)
3. Note: API usage may incur costs

## Troubleshooting

### Extension not loading
- Make sure all files are in the same folder
- Check that icon files exist (even placeholder images work)
- Verify manifest.json has no syntax errors

### Screenshot not capturing
- Ensure you're on a regular webpage (not chrome:// or about:// pages)
- Check that "activeTab" permission is granted
- Try refreshing the page

### AI features not working
- Check your internet connection
- Verify API calls are not blocked by firewall
- Check browser console for error messages (F12)

## Browser Compatibility

- ✅ Chrome 88+
- ✅ Edge 88+
- ✅ Firefox 109+
- ✅ Opera 74+
- ✅ Brave 1.34+

## Permissions Explained

- **activeTab** - Needed to capture the current tab
- **scripting** - Needed to inject content scripts
- **storage** - Needed to save screenshots locally
- **host_permissions** - Needed to capture any webpage

## Development

To modify the extension:
1. Edit the source files
2. Go to extensions page
3. Click the refresh icon on your extension
4. Test your changes

## Privacy

- All screenshots are processed locally
- AI analysis requires internet connection
- No data is stored on external servers except during AI processing
- You control all screenshot data

## Future Enhancements

Planned features:
- [ ] Area selection (drag to select specific region)
- [ ] Annotation tools (draw, text, arrows)
- [ ] Screenshot history
- [ ] Cloud sync
- [ ] Multiple AI model options
- [ ] Keyboard shortcuts
- [ ] Full page screenshot (scrolling capture)

## License

MIT License - Feel free to modify and distribute

## Support

For issues or questions:
- Check browser console for errors (F12)
- Ensure all files are present
- Verify icon files exist
- Test on different websites

## Credits

Built with:
- Chrome Extensions API
- Anthropic Claude AI
- Modern JavaScript (ES6+)

---

Enjoy capturing and analyzing screenshots with AI! 📸🤖
