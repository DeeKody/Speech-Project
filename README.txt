Personal Finance Helper - Improved Speech Version

This is a Flask web app for personal finance support.

New in this version:
- Better microphone recognition settings
- Microphone language/accent selector
- Live transcript preview while speaking
- Uses interim speech results instead of waiting only for one final guess
- Checks up to 5 recognition alternatives instead of only 1
- Better microphone error messages
- Same voice presets, voice speed control, animated background, and glassmorphism UI

How to run:
1. Open this folder in VS Code.
2. Open Terminal.
3. Run: python -m venv .venv
4. Run: .\.venv\Scripts\Activate.ps1
5. Run: pip install -r requirements.txt
6. Run: python app.py
7. Open Chrome/Edge: http://127.0.0.1:5000

If your speech is not clear:
- Use Chrome or Edge, not VS Code preview.
- Set microphone language to English - South Asian / India if you have a Sri Lankan/South Asian accent.
- Speak one sentence at a time.
- Reduce background noise.
- Check Windows microphone input settings.
