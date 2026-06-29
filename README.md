# Personal Finance Helper

A modern web-based voice assistant that helps users understand basic personal finance concepts, manage spending habits, analyze simple budgets, and receive beginner-friendly financial guidance through text and voice interaction.

> This project is built as a beginner-friendly Flask web application with a clean glassmorphism interface, animated background, chatbot-style responses, voice input, voice output, voice presets, speech speed control, and improved speech recognition settings.

---

## Preview

Add your project screenshots here after uploading them to GitHub.

```md
![Personal Finance Helper Screenshot](screenshots/home.png)
```

---

## About the Project

**Personal Finance Helper** is a rule-based finance assistant designed to support users with simple financial questions such as budgeting, saving, emergency funds, student spending, debt management, and investment basics.

The application allows users to either type or speak their finance-related questions. The Flask backend processes the message using keyword-based rules and returns a helpful response. The frontend then displays the response and can also read it aloud using browser text-to-speech.

This project is mainly created for learning how a web-based VUI system works using Python, Flask, HTML, CSS, and JavaScript.

---

## Key Features

- Text-based finance chatbot
- Voice input using browser speech recognition
- Voice output using browser speech synthesis
- 3 male and 3 female voice presets
- Adjustable voice speed
- Microphone language/accent selector
- Live transcript preview while speaking
- Simple budget analyzer
- Rule-based response logic
- Modern glassmorphism UI
- Animated background
- Responsive layout for desktop and smaller screens
- Beginner-friendly Flask structure

---

## Tech Stack

| Area | Technology |
|---|---|
| Backend | Python, Flask |
| Frontend | HTML, CSS, JavaScript |
| Voice Input | Web Speech API |
| Voice Output | Speech Synthesis API |
| Styling | CSS Glassmorphism, Animations |
| Data Logic | Rule-based keyword matching |

---

## Project Structure

```txt
personal-finance-helper/
│
├── app.py
├── finance_rules.py
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── script.js
```

---

## How the App Works

```txt
User types or speaks a finance question
        ↓
Frontend JavaScript captures the input
        ↓
Message is sent to the Flask backend
        ↓
app.py receives the request
        ↓
finance_rules.py checks matching finance keywords
        ↓
Backend returns a response
        ↓
Frontend displays the answer
        ↓
Browser reads the answer aloud if voice output is enabled
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/personal-finance-helper.git
```

```bash
cd personal-finance-helper
```

---

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

---

### 3. Activate the Virtual Environment

For Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

For Command Prompt:

```cmd
.venv\Scripts\activate
```

For macOS/Linux:

```bash
source .venv/bin/activate
```

After activation, your terminal should show something like this:

```txt
(.venv)
```

---

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 5. Run the Application

```bash
python app.py
```

The app will run locally at:

```txt
http://127.0.0.1:5000
```

Open this link in Chrome or Edge for the best microphone and voice support.

---

## Example Questions to Try

```txt
How can I save money?
Help me create a monthly budget
What is an emergency fund?
I have credit card debt
How can I control my food expenses?
Should I invest my money?
I am a student and I spend too much
```

---

## Voice Features

The app supports voice-based interaction using browser APIs.

### Voice Input

Users can click the microphone button and speak their question. The app captures the speech, converts it into text, and sends it to the backend.

### Voice Output

The assistant can read responses aloud using the selected voice preset.

### Voice Settings

Users can adjust:

- Voice gender/style preset
- Speaking speed
- Microphone language/accent
- Voice output behavior

---

## Important Note About Speech Recognition

Speech recognition quality depends on the browser, microphone quality, accent, internet connection, background noise, and device settings.

For best results:

- Use Google Chrome or Microsoft Edge
- Speak clearly
- Use a quiet environment
- Select the closest microphone language/accent
- Allow microphone permission in the browser

The app uses browser-based speech recognition, so accuracy may vary between devices.

---

## Educational Purpose

This project is created for learning and demonstration purposes. It explains basic financial habits and concepts in a simple way.

It does not provide professional financial, investment, legal, or banking advice. Users should always consult a qualified financial advisor before making major financial decisions.

---

## Future Improvements

Possible future upgrades include:

- User login system
- Expense tracking dashboard
- Monthly spending charts
- Database storage
- AI-powered finance responses
- Real-time currency conversion
- Savings goal tracker
- Exportable budget reports
- Mobile PWA version
- More accurate speech-to-text using external APIs

---

## Author

Created as a beginner-friendly web-based personal finance voice assistant project.

```txt
Developed using Python Flask, HTML, CSS, and JavaScript.
```

---

## License

This project is open for educational use.
