const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");
const voiceBtn = document.getElementById("voiceBtn");
const clearChatBtn = document.getElementById("clearChatBtn");
const speakIntroBtn = document.getElementById("speakIntroBtn");
const statusBadge = document.getElementById("statusBadge");
const budgetForm = document.getElementById("budgetForm");
const budgetResult = document.getElementById("budgetResult");
const voiceSelect = document.getElementById("voiceSelect");
const voiceSpeed = document.getElementById("voiceSpeed");
const speedValue = document.getElementById("speedValue");
const testVoiceBtn = document.getElementById("testVoiceBtn");
const voiceHint = document.getElementById("voiceHint");
const speechLanguage = document.getElementById("speechLanguage");
const speechPreview = document.getElementById("speechPreview");

let availableVoices = [];
let currentRecognition = null;
let isListening = false;

const voicePresets = {
    "female-soft": {
        label: "Female 1 — Soft Guide",
        pitch: 1.14,
        preferredNames: ["samantha", "zira", "hazel", "susan", "karen", "female"]
    },
    "female-clear": {
        label: "Female 2 — Clear Coach",
        pitch: 1.04,
        preferredNames: ["google us english", "google uk english female", "zira", "female", "samantha"]
    },
    "female-bright": {
        label: "Female 3 — Bright Helper",
        pitch: 1.24,
        preferredNames: ["zira", "samantha", "hazel", "female", "victoria"]
    },
    "male-calm": {
        label: "Male 1 — Calm Advisor",
        pitch: 0.88,
        preferredNames: ["david", "daniel", "mark", "george", "google uk english male", "male"]
    },
    "male-deep": {
        label: "Male 2 — Deep Mentor",
        pitch: 0.72,
        preferredNames: ["david", "mark", "daniel", "george", "male"]
    },
    "male-clear": {
        label: "Male 3 — Clear Planner",
        pitch: 0.96,
        preferredNames: ["google uk english male", "david", "mark", "daniel", "alex", "male"]
    }
};

function setStatus(text) {
    statusBadge.textContent = text;
}

function addMessage(type, text, emoji = "💡", title = "Finance Helper") {
    const message = document.createElement("div");
    message.className = `message ${type === "user" ? "user-message" : "bot-message"}`;

    if (type === "user") {
        message.innerHTML = `
            <div class="bubble">
                <strong>You</strong>
                <p>${escapeHtml(text)}</p>
            </div>
        `;
    } else {
        message.innerHTML = `
            <div class="avatar">${emoji}</div>
            <div class="bubble">
                <strong>${escapeHtml(title)}</strong>
                <p>${escapeHtml(text)}</p>
            </div>
        `;
    }

    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function loadVoices() {
    if (!("speechSynthesis" in window)) {
        voiceHint.textContent = "Speech output is not supported in this browser.";
        return;
    }

    availableVoices = window.speechSynthesis.getVoices();

    if (availableVoices.length === 0) {
        voiceHint.textContent = "Waiting for browser voices...";
        return;
    }

    const selectedVoice = getVoiceForPreset(voiceSelect.value);
    if (selectedVoice) {
        voiceHint.textContent = `Using browser voice: ${selectedVoice.name}`;
    } else {
        voiceHint.textContent = "Using default browser voice.";
    }
}

function getVoiceForPreset(presetKey) {
    if (!availableVoices.length) return null;

    const preset = voicePresets[presetKey] || voicePresets["female-soft"];
    const englishVoices = availableVoices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("en"));
    const searchPool = englishVoices.length ? englishVoices : availableVoices;

    for (const keyword of preset.preferredNames) {
        const match = searchPool.find((voice) => voice.name.toLowerCase().includes(keyword));
        if (match) return match;
    }

    const fallbackIndex = {
        "female-soft": 0,
        "female-clear": 1,
        "female-bright": 2,
        "male-calm": 3,
        "male-deep": 4,
        "male-clear": 5
    }[presetKey] || 0;

    return searchPool[fallbackIndex % searchPool.length];
}

function getSelectedSpeed() {
    return Number(voiceSpeed.value || 0.95);
}

function updateSpeedLabel() {
    speedValue.textContent = `${getSelectedSpeed().toFixed(2)}x`;
}

function speak(text) {
    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const preset = voicePresets[voiceSelect.value] || voicePresets["female-soft"];
    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = getVoiceForPreset(voiceSelect.value);

    if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || "en-US";
    } else {
        utterance.lang = "en-US";
    }

    utterance.rate = getSelectedSpeed();
    utterance.pitch = preset.pitch;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
}

async function sendMessage(messageText) {
    const cleanText = messageText.trim();
    if (!cleanText) return;

    addMessage("user", cleanText);
    messageInput.value = "";
    setStatus("Thinking");

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: cleanText })
        });

        const data = await response.json();
        addMessage("bot", data.response, data.emoji, data.title);
        speak(data.response);
        setStatus("Ready");
    } catch (error) {
        addMessage("bot", "Something went wrong. Please check if the Flask server is running.", "⚠️", "Server Error");
        setStatus("Error");
    }
}

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(messageInput.value);
});

clearChatBtn.addEventListener("click", () => {
    chatMessages.innerHTML = "";
    addMessage("bot", "Chat cleared. Ask me anything about budgeting, saving, debt, or expenses.", "🧾", "Finance Helper");
});

speakIntroBtn.addEventListener("click", () => {
    speak("Welcome to Personal Finance Helper. You can ask questions about budgeting, saving, debt, expenses, and emergency funds.");
});

testVoiceBtn.addEventListener("click", () => {
    const presetName = voicePresets[voiceSelect.value]?.label || "Selected voice";
    speak(`${presetName} is ready. You can also adjust my speaking speed using the slider.`);
});

voiceSelect.addEventListener("change", () => {
    loadVoices();
});

voiceSpeed.addEventListener("input", () => {
    updateSpeedLabel();
});

function setSpeechPreview(text, type = "idle") {
    if (!speechPreview) return;
    speechPreview.textContent = text;
    speechPreview.dataset.type = type;
}

function normalizeTranscript(text) {
    return String(text)
        .replace(/\s+/g, " ")
        .replace(/rupees/gi, "Rupees")
        .replace(/saving school/gi, "savings goal")
        .replace(/dept/gi, "debt")
        .replace(/date/gi, "debt")
        .trim();
}

function scoreFinanceWords(text) {
    const keywords = [
        "budget", "saving", "savings", "money", "income", "expense", "expenses",
        "rent", "food", "transport", "debt", "loan", "credit", "emergency", "fund",
        "student", "subscription", "spend", "spending", "invest", "investment"
    ];
    const lower = text.toLowerCase();
    return keywords.reduce((score, word) => score + (lower.includes(word) ? 1 : 0), 0);
}

function getBestAlternative(result) {
    let best = result[0];
    let bestScore = -1;

    for (let i = 0; i < result.length; i += 1) {
        const option = result[i];
        const confidence = typeof option.confidence === "number" ? option.confidence : 0;
        const financeScore = scoreFinanceWords(option.transcript);
        const totalScore = confidence + financeScore * 0.2;

        if (totalScore > bestScore) {
            best = option;
            bestScore = totalScore;
        }
    }

    return best;
}

function getVoiceErrorMessage(errorCode) {
    const messages = {
        "no-speech": "I could not hear clear speech. Try speaking closer to the mic and reduce background noise.",
        "audio-capture": "The microphone was not detected. Check your Windows/Chrome microphone input.",
        "not-allowed": "Microphone permission is blocked. Allow microphone access in Chrome settings.",
        "network": "Speech recognition needs internet in Chrome. Check your connection and try again.",
        "language-not-supported": "That speech language is not supported by this browser. Try English — US or English — UK.",
        "service-not-allowed": "The browser blocked the speech recognition service. Try Chrome or Edge."
    };

    return messages[errorCode] || "Voice recognition had an issue. Try again, speak slower, or type the message.";
}

voiceBtn.addEventListener("click", () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        addMessage("bot", "Voice input is not supported in this browser. Please use Chrome or Edge, or type your question.", "🎙️", "Voice Input");
        return;
    }

    if (isListening && currentRecognition) {
        currentRecognition.stop();
        setSpeechPreview("Voice stopped. You can press the microphone again to retry.", "idle");
        return;
    }

    const recognition = new SpeechRecognition();
    currentRecognition = recognition;

    recognition.lang = speechLanguage?.value || "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;

    recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add("listening");
        voiceBtn.textContent = "⏹️";
        setStatus("Listening");
        setSpeechPreview("Listening... speak clearly, one sentence at a time.", "listening");
    };

    recognition.onspeechstart = () => {
        setStatus("Speech detected");
        setSpeechPreview("Speech detected. Keep speaking...", "listening");
    };

    recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";
        let bestConfidence = 0;

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const result = event.results[i];
            const bestAlternative = getBestAlternative(result);
            const transcript = bestAlternative.transcript.trim();
            bestConfidence = Math.max(bestConfidence, bestAlternative.confidence || 0);

            if (result.isFinal) {
                finalTranscript += ` ${transcript}`;
            } else {
                interimTranscript += ` ${transcript}`;
            }
        }

        if (interimTranscript.trim()) {
            const cleanInterim = normalizeTranscript(interimTranscript);
            messageInput.value = cleanInterim;
            setSpeechPreview(`Hearing: ${cleanInterim}`, "listening");
        }

        if (finalTranscript.trim()) {
            const cleanFinal = normalizeTranscript(finalTranscript);
            messageInput.value = cleanFinal;
            const confidenceText = bestConfidence ? ` Confidence: ${Math.round(bestConfidence * 100)}%.` : "";
            setSpeechPreview(`Final transcript: ${cleanFinal}.${confidenceText}`, "final");
            sendMessage(cleanFinal);
        }
    };

    recognition.onerror = (event) => {
        const message = getVoiceErrorMessage(event.error);
        setSpeechPreview(message, "error");
        setStatus("Voice error");
    };

    recognition.onnomatch = () => {
        setSpeechPreview("The browser heard audio, but could not confidently match it to words. Try again slower.", "error");
        setStatus("No match");
    };

    recognition.onend = () => {
        isListening = false;
        currentRecognition = null;
        voiceBtn.classList.remove("listening");
        voiceBtn.textContent = "🎙️";
        if (statusBadge.textContent !== "Thinking") {
            setStatus("Ready");
        }
    };

    recognition.start();
});

budgetForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = {
        income: document.getElementById("income").value,
        rent: document.getElementById("rent").value,
        food: document.getElementById("food").value,
        transport: document.getElementById("transport").value,
        subscriptions: document.getElementById("subscriptions").value,
        other: document.getElementById("other").value,
        savings_goal: document.getElementById("savings_goal").value
    };

    const response = await fetch("/analyze-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await response.json();
    showBudgetResult(result);
});

function showBudgetResult(result) {
    const tipsHtml = result.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("");

    budgetResult.classList.remove("hidden");
    budgetResult.innerHTML = `
        <div class="result-grid">
            <div class="result-card">
                <span>Total expenses</span>
                <strong>${formatMoney(result.total_expenses)}</strong>
            </div>
            <div class="result-card">
                <span>Balance left</span>
                <strong>${formatMoney(result.balance)}</strong>
            </div>
            <div class="result-card">
                <span>Savings rate</span>
                <strong>${result.savings_rate}%</strong>
            </div>
            <div class="result-card">
                <span>Monthly income</span>
                <strong>${formatMoney(result.income)}</strong>
            </div>
        </div>
        <ul class="tips">${tipsHtml}</ul>
    `;

    const spokenSummary = `Your total expenses are ${result.total_expenses}. Your balance left is ${result.balance}. Your savings rate is ${result.savings_rate} percent.`;
    speak(spokenSummary);
}

function formatMoney(value) {
    return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

updateSpeedLabel();
loadVoices();

if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
}
