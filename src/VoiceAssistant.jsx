
import { useState } from "react";
import "./VoiceAssistant.css";

function VoiceAssistant() {
  const [language, setLanguage] = useState("en-IN");
  const [question, setQuestion] = useState("");
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState([]);

  const suggestions = [
    "How can I improve my crop yield?",
    "What fertilizer is suitable for rice?",
    "How can I identify crop diseases?",
    "Tell me about today's farming tips."
  ];

  // Voice Recognition
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice recognition is not supported in this browser. Please try Chrome."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
      alert("Unable to recognize your voice. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  // Send Question
  const handleSend = (text = question) => {
    const userQuestion = text.trim();

    if (!userQuestion) return;

    const botReply =
      "Your question has been received. Actual AI farming responses will be available after backend integration.";

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: userQuestion
      },
      {
        type: "bot",
        text: botReply
      }
    ]);

    setQuestion("");
  };

  // Speak AI Response
  const speak = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;

    window.speechSynthesis.speak(utterance);
  };

  // Latest Question and Answer
  const latestMessages = messages.slice(-2);

  // Previous Conversation
  const conversationHistory = messages.slice(0, -2);

  return (
    <section className="voice-page">

      {/* Header */}
      <div className="voice-header">
        <div className="voice-header-icon">🎙️</div>

        <h1>AgriSathi Voice Assistant</h1>

        <p>
          Talk to your smart farming companion in your
          preferred language.
        </p>
      </div>

      {/* Main Voice Card */}
      <div className="voice-main-card">

        <label className="voice-label">
          Select Your Language
        </label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="voice-language"
        >
          <option value="en-IN">English</option>
          <option value="hi-IN">हिन्दी</option>
          <option value="kn-IN">ಕನ್ನಡ</option>
          <option value="mr-IN">मराठी</option>
          <option value="ta-IN">தமிழ்</option>
          <option value="te-IN">తెలుగు</option>
          <option value="ml-IN">മലയാളം</option>
          <option value="bn-IN">বাংলা</option>
          <option value="gu-IN">ગુજરાતી</option>
          <option value="pa-IN">ਪੰਜਾਬੀ</option>
        </select>

        {/* Microphone */}
        <div className="voice-mic-area">

          <div
            className={`voice-mic-ring ${
              listening ? "active" : ""
            }`}
          >
            <button
              className="voice-mic-button"
              onClick={startListening}
              disabled={listening}
              aria-label="Start voice recognition"
            >
              {listening ? "🔴" : "🎤"}
            </button>
          </div>

          <h2>
            {listening ? "Listening..." : "Ask AgriSathi"}
          </h2>

          <p>
            {listening
              ? "Speak your farming question"
              : "Tap the microphone and start speaking"}
          </p>

        </div>

        {/* Text Input - No Send Button */}
        <div className="voice-input-area">

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            placeholder="Type your farming question here..."
          />

        </div>

      </div>

      {/* Conversation Section */}
      <div className="voice-conversation">

        <h2>Conversation</h2>

        {/* Latest Question and Immediate Reply */}
        {latestMessages.length > 0 && (
          <div className="voice-latest-response">

            {latestMessages.map((message, index) => (
              <div
                key={index}
                className={`voice-message ${message.type}`}
              >
                <p>{message.text}</p>

                {message.type === "bot" && (
                  <button
                    onClick={() => speak(message.text)}
                    aria-label="Read response aloud"
                  >
                    🔊 Listen
                  </button>
                )}

              </div>
            ))}

          </div>
        )}

        {/* Previous Conversation History */}
        {conversationHistory.length > 0 && (
          <div className="voice-history">

            <h3>Conversation History</h3>

            {conversationHistory.map((message, index) => (
              <div
                key={index}
                className={`voice-message ${message.type}`}
              >
                <p>{message.text}</p>

                {message.type === "bot" && (
                  <button
                    onClick={() => speak(message.text)}
                    aria-label="Read response aloud"
                  >
                    🔊 Listen
                  </button>
                )}

              </div>
            ))}

          </div>
        )}

        {/* Suggested Questions - At the Bottom */}
        <div className="voice-suggestions">

          <h3>💡 Suggested Questions</h3>

          <div className="voice-suggestion-grid">

            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSend(item)}
              >
                {item} →
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="voice-footer-note">
        🌱 Your farming companion, always ready to help.
      </div>

    </section>
  );
}

export default VoiceAssistant;
