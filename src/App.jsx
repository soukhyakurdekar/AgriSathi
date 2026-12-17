
import { useEffect, useRef, useState } from "react";
import "./App.css";
import Auth from "./Auth";
import VoiceAssistant from "./VoiceAssistant";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

const languages = [
  { code: "en", name: "English", values: ["Dashboard", "AI Assistant", "Crop Guidance", "Disease Detection", "Voice Assistant", "Marketplace", "Tutorials", "Smart Farming Dashboard", "Welcome to your farming space", "Application Overview", "Explore Our Services", "Explore AI Assistant", "Back to Dashboard"] },
  { code: "as", name: "অসমীয়া (Assamese)", values: ["ডেশ্বব'ৰ্ড", "AI সহায়ক", "শস্যৰ পৰামৰ্শ", "ৰোগ চিনাক্তকৰণ", "ভইচ সহায়ক", "বজাৰ", "শিক্ষণ", "স্মাৰ্ট কৃষি ডেশ্বব'ৰ্ড", "আপোনাৰ কৃষি স্থানলৈ স্বাগতম", "এপ্লিকেচনৰ আভাস", "আমাৰ সেৱাসমূহ", "AI সহায়ক চাওক", "ডেশ্বব'ৰ্ডলৈ উভতি যাওক"] },
  { code: "bn", name: "বাংলা (Bengali)", values: ["ড্যাশবোর্ড", "এআই সহকারী", "ফসলের পরামর্শ", "রোগ শনাক্তকরণ", "ভয়েস সহকারী", "বাজার", "শিক্ষামূলক পাঠ", "স্মার্ট কৃষি ড্যাশবোর্ড", "আপনার কৃষি জগতে স্বাগতম", "অ্যাপ্লিকেশনের বিবরণ", "আমাদের পরিষেবাগুলি", "এআই সহকারী দেখুন", "ড্যাশবোর্ডে ফিরে যান"] },
  { code: "brx", name: "बर' (Bodo)", values: ["डेशबर्ड", "AI मददगार", "फसल सलाह", "रोग सिनायथि", "आवाज मददगार", "बाजार", "सोलोंनाय", "स्मार्ट आबाद डेशबर्ड", "नोंथांनि आबाद जायगायाव बरायबाय", "एप्लिकेसन गोनांथि", "जोंनि सेवा", "AI मददगार नाय", "डेशबर्डआव थांफिन"] },
  { code: "doi", name: "डोगरी (Dogri)", values: ["डैशबोर्ड", "एआई सहायक", "फसल सलाह", "रोग पहचान", "आवाज़ सहायक", "बाज़ार", "ट्यूटोरियल", "स्मार्ट खेती डैशबोर्ड", "तुंदे खेती संसार च स्वागत ऐ", "ऐप्लिकेशन जानकारी", "साढ़ी सेवाएं", "एआई सहायक देखो", "डैशबोर्ड पर वापस जाओ"] },
  { code: "gu", name: "ગુજરાતી (Gujarati)", values: ["ડેશબોર્ડ", "AI સહાયક", "પાક માર્ગદર્શન", "રોગ શોધ", "વૉઇસ સહાયક", "બજાર", "ટ્યુટોરિયલ્સ", "સ્માર્ટ ખેતી ડેશબોર્ડ", "તમારા ખેતીના વિશ્વમાં સ્વાગત છે", "એપ્લિકેશનની માહિતી", "અમારી સેવાઓ", "AI સહાયક જુઓ", "ડેશબોર્ડ પર પાછા જાઓ"] },
  { code: "hi", name: "हिन्दी (Hindi)", values: ["डैशबोर्ड", "AI सहायक", "फसल मार्गदर्शन", "रोग पहचान", "वॉइस सहायक", "बाज़ार", "ट्यूटोरियल", "स्मार्ट खेती डैशबोर्ड", "आपके कृषि संसार में स्वागत है", "एप्लिकेशन का विवरण", "हमारी सेवाएँ", "AI सहायक देखें", "डैशबोर्ड पर वापस जाएँ"] },
  { code: "kn", name: "ಕನ್ನಡ (Kannada)", values: ["ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "AI ಸಹಾಯಕ", "ಬೆಳೆ ಮಾರ್ಗದರ್ಶನ", "ರೋಗ ಪತ್ತೆ", "ಧ್ವನಿ ಸಹಾಯಕ", "ಮಾರುಕಟ್ಟೆ", "ಕಲಿಕೆ", "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ನಿಮ್ಮ ಕೃಷಿ ಜಗತ್ತಿಗೆ ಸ್ವಾಗತ", "ಅಪ್ಲಿಕೇಶನ್ ಮಾಹಿತಿ", "ನಮ್ಮ ಸೇವೆಗಳು", "AI ಸಹಾಯಕವನ್ನು ನೋಡಿ", "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ"] },
  { code: "ks", name: "कॉशुर (Kashmiri)", values: ["ڈیش بورڈ", "اے آئی مددگار", "فصل مشورہ", "بیماری شناخت", "آواز مددگار", "بازار", "سبق", "سمارٹ کھیتی ڈیش بورڈ", "تُہند کھیتی دنیا منز خوش آمدید", "ایپلی کیشن تفصیل", "ہماری خدمات", "اے آئی مددگار وُچھو", "واپس ڈیش بورڈس منز گژھو"] },
  { code: "kok", name: "कोंकणी (Konkani)", values: ["डॅशबोर्ड", "AI सहाय्यक", "पीक मार्गदर्शन", "रोग ओळख", "आवाज सहाय्यक", "बाजार", "शिकवणी", "स्मार्ट शेती डॅशबोर्ड", "तुमच्या शेती विश्वांत येवकार", "अॅप्लिकेशन माहिती", "आमची सेवा", "AI सहाय्यक पळयात", "डॅशबोर्डाक परत वचात"] },
  { code: "mai", name: "मैथिली (Maithili)", values: ["डैशबोर्ड", "एआई सहायक", "फसल मार्गदर्शन", "रोग पहचान", "आवाज सहायक", "बाजार", "पाठ", "स्मार्ट खेती डैशबोर्ड", "अहाँक खेती संसार मे स्वागत अछि", "एप्लिकेशन विवरण", "हमर सेवा", "एआई सहायक देखू", "डैशबोर्ड पर वापस जाउ"] },
  { code: "ml", name: "മലയാളം (Malayalam)", values: ["ഡാഷ്ബോർഡ്", "AI സഹായി", "വിള മാർഗ്ഗനിർദ്ദേശം", "രോഗനിർണയം", "വോയ്സ് അസിസ്റ്റന്റ്", "വിപണി", "പാഠങ്ങൾ", "സ്മാർട്ട് കൃഷി ഡാഷ്ബോർഡ്", "നിങ്ങളുടെ കാർഷിക ലോകത്തിലേക്ക് സ്വാഗതം", "ആപ്ലിക്കേഷൻ അവലോകനം", "ഞങ്ങളുടെ സേവനങ്ങൾ", "AI സഹായി കാണുക", "ഡാഷ്ബോർഡിലേക്ക് മടങ്ങുക"] },
  { code: "mni", name: "মৈতৈলোন্ (Manipuri)", values: ["ডেশবোর্ড", "AI মতমগী মপু", "মরু ওইবা পরামর্শ", "অহানবা রোগ খঙদোকপা", "ভয়েস মপু", "বাজার", "তুংইনবা", "স্মার্ট লৌমী ডেশবোর্ড", "নহাক্কী লৌমী জগৎতা তরাম্না লৈ", "এপ্লিকেশন ৱারোল", "ঐখোয়গী সার্ভিসশিং", "AI মপু ইয়েংউ", "ডেশবোর্ডতা হন্না চঙউ"] },
  { code: "mr", name: "मराठी (Marathi)", values: ["डॅशबोर्ड", "AI सहाय्यक", "पीक मार्गदर्शन", "रोग ओळख", "व्हॉइस सहाय्यक", "बाजारपेठ", "शिकवण्या", "स्मार्ट शेती डॅशबोर्ड", "तुमच्या शेतीच्या जगात स्वागत आहे", "ॲप्लिकेशनचा आढावा", "आमच्या सेवा", "AI सहाय्यक पहा", "डॅशबोर्डवर परत जा"] },
  { code: "ne", name: "नेपाली (Nepali)", values: ["ड्यासबोर्ड", "एआई सहायक", "बाली मार्गदर्शन", "रोग पहिचान", "आवाज सहायक", "बजार", "पाठहरू", "स्मार्ट कृषि ड्यासबोर्ड", "तपाईंको कृषि संसारमा स्वागत छ", "अनुप्रयोगको विवरण", "हाम्रा सेवाहरू", "एआई सहायक हेर्नुहोस्", "ड्यासबोर्डमा फर्कनुहोस्"] },
  { code: "or", name: "ଓଡ଼ିଆ (Odia)", values: ["ଡ୍ୟାସବୋର୍ଡ", "AI ସହାୟକ", "ଫସଲ ମାର୍ଗଦର୍ଶନ", "ରୋଗ ଚିହ୍ନଟ", "ଭଏସ୍ ସହାୟକ", "ବଜାର", "ଶିକ୍ଷା", "ସ୍ମାର୍ଟ କୃଷି ଡ୍ୟାସବୋର୍ଡ", "ଆପଣଙ୍କ କୃଷି ଜଗତକୁ ସ୍ୱାଗତ", "ଆପ୍ଲିକେସନ୍ ବିବରଣୀ", "ଆମର ସେବା", "AI ସହାୟକ ଦେଖନ୍ତୁ", "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ"] },
  { code: "pa", name: "ਪੰਜਾਬੀ (Punjabi)", values: ["ਡੈਸ਼ਬੋਰਡ", "AI ਸਹਾਇਕ", "ਫ਼ਸਲ ਮਾਰਗਦਰਸ਼ਨ", "ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ", "ਆਵਾਜ਼ ਸਹਾਇਕ", "ਬਾਜ਼ਾਰ", "ਟਿਊਟੋਰਿਅਲ", "ਸਮਾਰਟ ਖੇਤੀ ਡੈਸ਼ਬੋਰਡ", "ਤੁਹਾਡੀ ਖੇਤੀ ਦੀ ਦੁਨੀਆ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ", "ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਜਾਣਕਾਰੀ", "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ", "AI ਸਹਾਇਕ ਵੇਖੋ", "ਡੈਸ਼ਬੋਰਡ ਤੇ ਵਾਪਸ ਜਾਓ"] },
  { code: "sa", name: "संस्कृतम् (Sanskrit)", values: ["मुख्यपृष्ठम्", "कृत्रिमबुद्धिसहायकः", "सस्यनिर्देशः", "रोगपरिचयः", "वाणीसहायकः", "विपणिः", "पाठाः", "आधुनिककृषिपट्टः", "कृषिजगति स्वागतम्", "अनुप्रयोगसारः", "अस्माकं सेवाः", "सहायकं पश्यतु", "मुख्यपृष्ठं प्रत्यागच्छतु"] },
  { code: "sat", name: "ᱥᱟᱱᱛᱟᱲᱤ (Santali)", values: ["ᱰᱮᱥᱵᱳᱨᱰ", "AI ᱜᱚᱲᱚᱣᱟᱜ", "ᱜᱟᱦᱟᱢ ᱥᱟᱞᱟᱦ", "ᱵᱟᱹᱲᱤᱡ ᱪᱤᱱᱦᱟᱹᱯ", "ᱥᱟᱲᱮ ᱜᱚᱲᱚᱣᱟᱜ", "ᱵᱟᱡᱟᱨ", "ᱥᱮᱪᱮᱫ", "ᱥᱢᱟᱨᱴ ᱪᱟᱥ ᱰᱮᱥᱵᱳᱨᱰ", "ᱟᱢᱟᱜ ᱪᱟᱥ ᱡᱟᱭᱜᱟ ᱨᱮ ᱥᱟᱹᱜᱩᱱ", "ᱮᱯᱞᱤᱠᱮᱥᱚᱱ ᱵᱤᱵᱨᱚᱬ", "ᱟᱞᱮᱭᱟᱜ ᱥᱮᱵᱟ", "AI ᱜᱚᱲᱚᱣᱟᱜ ᱧᱮᱞ", "ᱰᱮᱥᱵᱳᱨᱰ ᱨᱮ ᱨᱩᱣᱟᱹᱲ"] },
  { code: "sd", name: "سنڌي (Sindhi)", values: ["ڊيش بورڊ", "AI مددگار", "فصل جي رهنمائي", "بيماري جي سڃاڻپ", "آواز مددگار", "بازار", "سبق", "سمارٽ زراعت ڊيش بورڊ", "توهان جي زرعي دنيا ۾ ڀليڪار", "ايپليڪيشن جو جائزو", "اسان جون خدمتون", "AI مددگار ڏسو", "ڊيش بورڊ ڏانهن واپس وڃو"] },
  { code: "ta", name: "தமிழ் (Tamil)", values: ["முகப்புப் பலகை", "AI உதவியாளர்", "பயிர் வழிகாட்டுதல்", "நோய் கண்டறிதல்", "குரல் உதவியாளர்", "சந்தை", "பயிற்சிகள்", "ஸ்மார்ட் விவசாய முகப்புப் பலகை", "உங்கள் விவசாய உலகிற்கு வரவேற்கிறோம்", "செயலி கண்ணோட்டம்", "எங்கள் சேவைகள்", "AI உதவியாளரைப் பார்க்க", "முகப்புப் பலகைக்குத் திரும்பு"] },
  { code: "te", name: "తెలుగు (Telugu)", values: ["డాష్‌బోర్డ్", "AI సహాయకుడు", "పంట మార్గదర్శకం", "వ్యాధి గుర్తింపు", "వాయిస్ సహాయకుడు", "మార్కెట్", "పాఠాలు", "స్మార్ట్ వ్యవసాయ డాష్‌బోర్డ్", "మీ వ్యవసాయ ప్రపంచానికి స్వాగతం", "అప్లికేషన్ వివరాలు", "మా సేవలు", "AI సహాయకుడిని చూడండి", "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి"] },
  { code: "ur", name: "اردو (Urdu)", values: ["ڈیش بورڈ", "اے آئی معاون", "فصل کی رہنمائی", "بیماری کی شناخت", "آواز کا معاون", "بازار", "سبق", "اسمارٹ زراعت ڈیش بورڈ", "آپ کی زرعی دنیا میں خوش آمدید", "ایپلیکیشن کا جائزہ", "ہماری خدمات", "اے آئی معاون دیکھیں", "ڈیش بورڈ پر واپس جائیں"] }
];

const features = [
  { index: 1, icon: "🤖", desc: "Get smart answers to your farming questions.", page: "AI Assistant" },
  { index: 2, icon: "🌾", desc: "Explore crop information and cultivation tips.", page: "Crop Guidance" },
  { index: 3, icon: "🌿", desc: "Identify plant diseases using images.", page: "Disease Detection" },
  { index: 4, icon: "🎤", desc: "Access farming help through voice features.", page: "Voice Assistant" },
  { index: 5, icon: "🛒", desc: "Explore agricultural products and services.", page: "Marketplace" },
  { index: 6, icon: "📚", desc: "Learn modern farming techniques.", page: "Tutorials" }
];


const crops = [
  {
    name: "Rice",
    icon: "🌾",
    soil: "Clay and loamy soil",
    season: "Rainy Season",
    water: "High",
    tip: "Maintain proper water levels and control weeds."
  },
  {
    name: "Wheat",
    icon: "🌿",
    soil: "Loamy and alluvial soil",
    season: "Winter Season",
    water: "Medium",
    tip: "Provide timely irrigation during important growth stages."
  },
  {
    name: "Maize",
    icon: "🌽",
    soil: "Well-drained loamy soil",
    season: "Rainy and Winter Seasons",
    water: "Medium",
    tip: "Avoid waterlogging and maintain soil nutrients."
  },
  {
    name: "Groundnut",
    icon: "🥜",
    soil: "Sandy loam soil",
    season: "Rainy and Summer Seasons",
    water: "Medium",
    tip: "Use well-drained soil and avoid excess moisture."
  },
  {
    name: "Cotton",
    icon: "☁️",
    soil: "Black cotton soil",
    season: "Rainy Season",
    water: "Medium",
    tip: "Monitor pests and maintain proper spacing."
  },
  {
    name: "Sugarcane",
    icon: "🎋",
    soil: "Deep loamy soil",
    season: "Year-round (regional)",
    water: "High",
    tip: "Ensure adequate irrigation and nutrient management."
  },
  {
    name: "Soybean",
    icon: "🫘",
    soil: "Well-drained loamy soil",
    season: "Rainy Season",
    water: "Medium",
    tip: "Avoid stagnant water and use quality seeds."
  },
  {
    name: "Mustard",
    icon: "🌼",
    soil: "Loamy and sandy loam soil",
    season: "Winter Season",
    water: "Low to Medium",
    tip: "Protect the crop from excessive moisture."
  },
  {
    name: "Chickpea",
    icon: "🫘",
    soil: "Well-drained loamy soil",
    season: "Winter Season",
    water: "Low",
    tip: "Avoid excessive irrigation."
  },
  {
    name: "Millet",
    icon: "🌾",
    soil: "Sandy and light loamy soil",
    season: "Rainy Season",
    water: "Low",
    tip: "Suitable varieties can grow with limited rainfall."
  },
  {
    name: "Potato",
    icon: "🥔",
    soil: "Loose and well-drained soil",
    season: "Winter Season",
    water: "Medium",
    tip: "Maintain even soil moisture during growth."
  },
  {
    name: "Tomato",
    icon: "🍅",
    soil: "Well-drained loamy soil",
    season: "Multiple Seasons (regional)",
    water: "Medium",
    tip: "Use support for plants and monitor diseases."
  }
];


const farmingSuggestions = [
  "Which crop is suitable for my soil?",
  "How can I improve soil fertility?",
  "How often should I water crops?",
  "How can I identify plant diseases?",
  "What is the best season to grow rice?"
];

function App() {
  const [userProfile, setUserProfile] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
const [showSavedProfile, setShowSavedProfile] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const startVoiceInput = () => {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice recognition is not supported. Please use Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = language === "en"
    ? "en-IN"
    : `${language}-IN`;

  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => setIsListening(true);

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setQuestion((prev) => prev ? `${prev} ${transcript}` : transcript);
  };

  recognition.onerror = () => {
    setIsListening(false);
  };

  recognition.onend = () => setIsListening(false);

  recognition.start();
};
  const [activePage, setActivePage] = useState("Dashboard");
  // Disease Detection
const [selectedCrop, setSelectedCrop] = useState("");
const [selectedImage, setSelectedImage] = useState(null);
const [imagePreview, setImagePreview] = useState("");
const [isDetecting, setIsDetecting] = useState(false);
const [detectionMessage, setDetectionMessage] = useState("");
  const handleImageUpload = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be less than 5 MB.");
    e.target.value = "";
    return;
  }

  if (imagePreview) {
    URL.revokeObjectURL(imagePreview);
  }

  setSelectedImage(file);
  setImagePreview(URL.createObjectURL(file));
  setDetectionMessage("");
};

const handleRemoveImage = () => {
  if (imagePreview) {
    URL.revokeObjectURL(imagePreview);
  }

  setSelectedImage(null);
  setImagePreview("");
  setDetectionMessage("");

  const input = document.getElementById("crop-image-input");

  if (input) input.value = "";
};

const handleDiseaseDetection = () => {
  if (!selectedCrop) {
    alert("Please select a crop type.");
    return;
  }

  if (!selectedImage) {
    alert("Please upload a crop image.");
    return;
  }

  setIsDetecting(true);
  setDetectionMessage("Preparing image for AI analysis...");

  setTimeout(() => {
    setIsDetecting(false);
    setDetectionMessage(
      "Image uploaded successfully! AI disease analysis will be available after backend integration."
    );
  }, 2000);
};
  // Crop Guidance form
const [soilType, setSoilType] = useState("");
const [farmingSeason, setFarmingSeason] = useState("");
const [waterAvailability, setWaterAvailability] = useState("");
const [cropLocation, setCropLocation] = useState("");
const [cropMessage, setCropMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [language, setLanguage] = useState("en");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Namaste! I am AgriSathi Assistant. Ask me anything about farming!"
    }
  ]);
  const [sessionId, setSessionId] = useState("");
  const [isSending, setIsSending] = useState(false);
  
  const [apiStatus, setApiStatus] = useState("Connecting to AI assistant...");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const createSession = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) {
          throw new Error(`Session request failed (${response.status})`);
        }

        const data = await response.json();

        if (!data.session_id) {
          throw new Error("The backend did not return a session ID.");
        }

        if (isMounted) {
          setSessionId(data.session_id);
          setApiStatus("AI assistant connected");
        }
      } catch (error) {
        console.error("AgriSathi session error:", error);

        if (isMounted) {
          setApiStatus("AI assistant is unavailable. Check that the backend is running.");
        }
      }
    };

    createSession();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);
  

  const selectedLanguage =
    languages.find((item) => item.code === language) || languages[0];

  const t = (index) => selectedLanguage.values[index];

  const menuItems = [
    { key: "Dashboard", index: 0, icon: "🏠" },
    { key: "AI Assistant", index: 1, icon: "🤖" },
    { key: "Crop Guidance", index: 2, icon: "🌾" },
    { key: "Disease Detection", index: 3, icon: "🌿" },
    { key: "Voice Assistant", index: 4, icon: "🎤" },
    { key: "Marketplace", index: 5, icon: "🛒" },
    { key: "Tutorials", index: 6, icon: "📚" }
  ];

  const handleSend = async () => {
    const userQuestion = question.trim();

    if (!userQuestion || isSending) return;

    setQuestion("");
    setIsSending(true);

    setMessages((prev) => [
      ...prev,
      { type: "user", text: userQuestion }
    ]);

    try {
      let activeSessionId = sessionId;

      if (!activeSessionId) {
        const sessionResponse = await fetch(`${API_BASE_URL}/session`, {
          method: "POST",
          headers: { "Content-Type": "application/json" }
        });

        if (!sessionResponse.ok) {
          throw new Error(
            `Could not create a chat session (${sessionResponse.status}).`
          );
        }

        const sessionData = await sessionResponse.json();
        activeSessionId = sessionData.session_id;

        if (!activeSessionId) {
          throw new Error("The backend did not return a session ID.");
        }

        setSessionId(activeSessionId);
        setApiStatus("AI assistant connected");
      }

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userQuestion,
          session_id: activeSessionId
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.detail || data.message ||
          `Chat request failed (${response.status}).`
        );
      }

      if (!data.answer) {
        throw new Error("The backend returned an empty answer.");
      }

      setMessages((prev) => [
        ...prev,
        { type: "bot", text: data.answer }
      ]);
    } catch (error) {
      console.error("AgriSathi chat error:", error);
      setApiStatus("Connection problem");

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: `I could not reach the AI assistant. ${error.message} Please make sure the FastAPI backend is running at ${API_BASE_URL}.`
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleGoogleSearch = () => {
    const searchText = question.trim();

    if (!searchText) {
      alert("Please enter a question before searching Google.");
      return;
    }

    const googleUrl =
      "https://www.google.com/search?q=" +
      encodeURIComponent(searchText);

    window.open(googleUrl, "_blank", "noopener,noreferrer");
  };

  const handleSuggestion = (suggestion) => {
    setQuestion(suggestion);
  };

  const isChatEmpty = !messages.some(
    (message) => message.type === "user"
  );

  const aiPageStyle = {
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 155px)",
    minHeight: "480px",
    maxHeight: "900px",
    overflow: "hidden",
    background: "#f8fbf7",
    borderRadius: "16px",
    border: "1px solid #e2ebdf",
    boxSizing: "border-box"
  };

  const chatMessagesStyle = {
    flex: "1",
    minHeight: "0",
    overflowY: "auto",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    scrollBehavior: "smooth"
  };

  const bottomDockStyle = {
    flexShrink: "0",
    background: "#ffffff",
    borderTop: "1px solid #e3eadf",
    padding: "12px 14px",
    paddingBottom: "max(12px, env(safe-area-inset-bottom))",
    boxShadow: "0 -4px 14px rgba(30, 70, 30, 0.06)"
  };

  const inputRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    width: "100%",
    background: "#f5f8f3",
    border: "1px solid #d8e5d3",
    borderRadius: "14px",
    padding: "7px",
    boxSizing: "border-box"
  };

  const inputStyle = {
    flex: "1",
    minWidth: "0",
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "11px 8px",
    fontSize: "14px",
    color: "#243526"
  };

  const actionButtonStyle = {
    border: "none",
    borderRadius: "10px",
    padding: "11px 13px",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
if (!isLoggedIn) {
  return (
  <Auth
    onLogin={(profile) => {
      setUserProfile(profile);
      setIsLoggedIn(true);
    }}
  />
);
}
  
  return (
    <div
      className="app"
      dir={["ur", "ks", "sd"].includes(language) ? "rtl" : "ltr"}
    >
      <aside className="sidebar">
        <div className="brand">
  <img src="/logo.png" alt="AgriSathi Logo" className="brand-logo" />
  <h2>AgriSathi</h2>
</div>

        <p className="side-caption">SMART FARMING PLATFORM</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.key}
              className={
                activePage === item.key
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => setActivePage(item.key)}
            >
              <span>{item.icon}</span>
              {t(item.index)}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
        <p>Growing Smarter, Together</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome-small">{t(8)}</p>
            <h3>{t(7)}</h3>
          </div>

          <div className="topbar-actions">
            <label htmlFor="language">🌐</label>

            <select
              id="language"
              className="language-select"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              aria-label="Choose language"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>

            <div className="profile-wrapper">
  <button
    type="button"
    className="profile"
    onClick={() => setIsProfileOpen(!isProfileOpen)}
  >
    👨‍🌾
  </button>

  {isProfileOpen && (
    <div className="profile-dropdown">
      <button
        type="button"
        onClick={() => {
          setShowSavedProfile(!showSavedProfile);
          setIsProfileOpen(false);
        }}
      >
        👤 Saved Profile
      </button>

      <button
        type="button"
        onClick={() => {
          setIsLoggedIn(false);
          setUserProfile(null);
          setIsProfileOpen(false);
          setShowSavedProfile(false);
        }}
      >
        🚪 Logout
      </button>
    </div>
  )}
</div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <section className="dashboard">
            <div className="hero">
              <div className="hero-content">
                <p className="hero-label">
                  🌿 YOUR SMART FARMING COMPANION
                </p>

                <h1>
                  Grow Smarter with
                  <br />
                  <span>AgriSathi</span>
                </h1>

                <p className="hero-description">
                  Empowering farmers with intelligent technology,
                  agricultural knowledge and innovative solutions.
                </p>

                <button onClick={() => setActivePage("AI Assistant")}>
                  {t(11)} →
                </button>
              </div>

              <div className="hero-plant">🌱</div>
            </div>

            <h2 className="section-title">📊 {t(9)}</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <p>Main Modules</p>
                <h3>06</h3>
                <span>Farming services</span>
              </div>

              <div className="stat-card">
                <p>Platform</p>
                <h3>AI Enabled</h3>
                <span>Smart assistance</span>
              </div>

              <div className="stat-card">
                <p>Application</p>
                <h3>Web Based</h3>
                <span>Easy accessibility</span>
              </div>
            </div>

            <h2 className="section-title">🌾 {t(10)}</h2>
            <p className="section-subtitle">
              Everything you need for smarter farming
            </p>

            
<div className="features-grid">
  {features.map((feature) => (
    <div
      className="feature-card"
      key={feature.page}
      onClick={() => setActivePage(feature.page)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActivePage(feature.page);
        }
      }}
    >
      <span className="feature-icon">{feature.icon}</span>
      <h3>{t(feature.index)}</h3>
      <p>{feature.desc}</p>
    </div>
  ))}
</div>


            <div className="farming-strip">
              🌱 Smart Farming | Better Decisions | Better Future
            </div>
          </section>
        ) : activePage === "AI Assistant" ? (
          <section className="ai-page" style={aiPageStyle}>
            <div
              className="ai-heading"
              style={{
                flexShrink: "0",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "15px 18px",
                background: "#ffffff",
                borderBottom: "1px solid #e5eee1"
              }}
            >
              <span className="ai-heading-icon">🤖</span>

              <div>
                <h2 style={{ margin: "0 0 4px", fontSize: "19px" }}>
                  AgriSathi AI Assistant
                </h2>
                <p style={{ margin: "0", fontSize: "12px", color: "#718071" }}>
                  Your smart farming companion
                </p>
              </div>

              <span
                style={{
                  marginLeft: "auto",
                  fontSize: "11px",
                  color: "#278044",
                  background: "#eaf7eb",
                  padding: "6px 9px",
                  borderRadius: "20px"
                }}
              >
                ● AI Chat
              </span>
              
            </div>

            <div className="chat-messages" style={chatMessagesStyle}>
              <div
                style={{
                  background: "#eaf5e8",
                  color: "#365d38",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  alignSelf: "flex-start",
                  maxWidth: "90%"
                }}
              >
                🌱 Hello Farmer! Ask questions about crops, farming
                methods, soil, irrigation and plant care.
              </div>

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`ai-message ${message.type}`}
                  style={{
                    alignSelf:
                      message.type === "user" ? "flex-end" : "flex-start",
                    maxWidth: "85%",
                    padding: "12px 15px",
                    borderRadius: "14px",
                    lineHeight: "1.6",
                    fontSize: "14px",
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                    background:
                      message.type === "user" ? "#267b42" : "#ffffff",
                    color:
                      message.type === "user" ? "#ffffff" : "#263b2a",
                    border:
                      message.type === "bot"
                        ? "1px solid #e3ebdf"
                        : "none",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.04)"
                  }}
                >
                  {message.text}
                </div>
              ))}

              {isSending && (
                <div
                  style={{
                    alignSelf: "flex-start",
                    background: "#ffffff",
                    color: "#67806a",
                    border: "1px solid #e3ebdf",
                    borderRadius: "12px",
                    padding: "11px 14px",
                    fontSize: "13px"
                  }}
                >
                  🌱 AgriSathi is thinking...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div style={bottomDockStyle}>
              <div
                style={{
                  fontSize: "11px",
                  color: "#778477",
                  marginBottom: "8px",
                  paddingLeft: "3px"
                }}
              >
                Ask AgriSathi or search the web
              </div>

              <div style={inputRowStyle}>
                <input
                  className="ai-input"
                  style={inputStyle}
                  type="text"
                  placeholder="Ask your farming question..."
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleSend();
                    }
                  }}
                  aria-label="Enter your farming question"
                />
                    <button
  type="button"
  className="mic-button"
  onClick={startVoiceInput}
  disabled={isListening}
  title="Speak your question"
>
  {isListening ? "🔴" : "🎤"}
</button>
                

                <button
                  type="button"
                  className="ai-send"
                  onClick={handleSend}
                  disabled={isSending || !question.trim()}
                  style={{
                    ...actionButtonStyle,
                    background:
                      isSending || !question.trim() ? "#a9c4ad" : "#267b42",
                    color: "#ffffff",
                    opacity: isSending || !question.trim() ? 0.7 : 1
                  }}
                >
                  {isSending ? "..." : "➤"}
                </button>
              </div>

              {isChatEmpty && (
                <div style={{ marginTop: "12px" }}>
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#526653",
                      margin: "0 0 8px"
                    }}
                  >
                    🌾 Suggested farming questions
                  </p>

                  <div
                    style={{
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "10px",
  width: "100%",
  overflow: "hidden"
}}
                  >
                    {farmingSuggestions.map((item) => (
                      <button
                        type="button"
                        key={item}
                        onClick={() => handleSuggestion(item)}
                        style={{
                          flexShrink: "0",
                          width: "100%",
minWidth: "0",
whiteSpace: "normal",
textAlign: "left",
boxSizing: "border-box",
                          border: "1px solid #dce9d8",
                          background: "#f4f9f1",
                          color: "#426448",
                          borderRadius: "20px",
                          padding: "8px 11px",
                          fontSize: "11px",
                          cursor: "pointer"
                        }}
                      >
                        🌱 {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p
                className="ai-note"
                role="status"
                style={{
                  margin: "8px 2px 0",
                  fontSize: "10px",
                  color: "#849084"
                }}
              >
                {isSending
                  ? "AgriSathi is preparing your answer..."
                  : apiStatus}
              </p>
            </div>
                    </section>
      ) : activePage === "Disease Detection" ? (

  <section className="disease-page">

    <div className="disease-heading">
      <span>🔬</span>
      <div>
        <h2>Plant Disease Detection</h2>
        <p>Upload a crop image to prepare it for AI analysis.</p>
      </div>
    </div>

    <div className="disease-upload-card">

      <h3>🌿 Select Your Crop</h3>

      <select
        className="disease-crop-select"
        value={selectedCrop}
        onChange={(e) => setSelectedCrop(e.target.value)}
      >
        <option value="">Choose Crop</option>
        <option value="Rice">Rice</option>
        <option value="Wheat">Wheat</option>
        <option value="Maize">Maize</option>
        <option value="Tomato">Tomato</option>
        <option value="Cotton">Cotton</option>
        <option value="Groundnut">Groundnut</option>
        <option value="Sugarcane">Sugarcane</option>
        <option value="Soybean">Soybean</option>
        <option value="Potato">Potato</option>
        <option value="Millet">Millet</option>
        <option value="Other">Other</option>
      </select>

      <h3>📸 Upload Crop Image</h3>

      <div className="disease-upload-area">
        <span>🌱</span>

        <h4>Choose an Image</h4>

        <p>Select a crop image from your phone gallery.</p>

        <input
          id="crop-image-input"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />
      </div>

      {imagePreview && (
        <div className="disease-preview">

          <h4>Image Preview</h4>

          <img
            src={imagePreview}
            alt="Selected crop"
          />

          <button
            type="button"
            className="remove-image-btn"
            onClick={handleRemoveImage}
          >
            🗑️ Remove Image
          </button>

        </div>
      )}

      <button
        className="disease-detect-btn"
        onClick={handleDiseaseDetection}
        disabled={isDetecting}
      >
        {isDetecting ? (
          <>
            <span className="disease-spinner"></span>
            Analyzing Image...
          </>
        ) : (
          "🔍 Detect Disease"
        )}
      </button>

      {detectionMessage && (
        <p className="disease-status">
          {detectionMessage}
        </p>
      )}

    </div>

    <div className="disease-info">
      <h3>💡 Image Upload Tips</h3>
      <ul>
        <li>Choose a clear crop image.</li>
        <li>Capture the affected plant area.</li>
        <li>Avoid blurry images.</li>
        <li>Upload images smaller than 5 MB.</li>
      </ul>
    </div>

  </section>
) : activePage === "Crop Guidance" ? (
         
          <section className="crop-page">
            <div className="crop-heading">
              <span>🌾</span>
              <div>
                <h2>Crop Guidance</h2>
                <p>
                  Discover crops and learn basic cultivation practices.
                </p>
              </div>
            </div>

            <div className="crop-intro">
              🌱 Choose suitable crops based on soil, season and local
              growing conditions.
            </div>
            <div className="crop-recommendation">
  <h3>🌱 Find Suitable Crops</h3>
  <p>Enter your farming conditions to get crop suggestions.</p>

  <div className="crop-form-grid">
    <div>
      <label>Soil Type</label>
      <select
        value={soilType}
        onChange={(e) => setSoilType(e.target.value)}
      >
        <option value="">Select soil type</option>
        <option value="Clay">Clay Soil</option>
        <option value="Sandy">Sandy Soil</option>
        <option value="Loamy">Loamy Soil</option>
        <option value="Black">Black Soil</option>
        <option value="Red">Red Soil</option>
      </select>
    </div>

    <div>
  <label>Farming Season</label>
  <select
    value={farmingSeason}
    onChange={(e) => setFarmingSeason(e.target.value)}
  >
    <option value="">Select season</option>
    <option value="Kharif">Rainy Season</option>
    <option value="Rabi">Winter Season</option>
    <option value="Zaid">Summer Season</option>
    <option value="Spring">Spring Season</option>
  </select>
</div>

    <div>
      <label>Water Availability</label>
      <select
        value={waterAvailability}
        onChange={(e) => setWaterAvailability(e.target.value)}
      >
        <option value="">Select water availability</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>

    
<div>
  <label>Location (State / UT)</label>
  <select
    value={cropLocation}
    onChange={(e) => setCropLocation(e.target.value)}
  >
    <option value="">Select your state / UT</option>

    <optgroup label="States">
      <option value="Andhra Pradesh">Andhra Pradesh</option>
      <option value="Arunachal Pradesh">Arunachal Pradesh</option>
      <option value="Assam">Assam</option>
      <option value="Bihar">Bihar</option>
      <option value="Chhattisgarh">Chhattisgarh</option>
      <option value="Goa">Goa</option>
      <option value="Gujarat">Gujarat</option>
      <option value="Haryana">Haryana</option>
      <option value="Himachal Pradesh">Himachal Pradesh</option>
      <option value="Jharkhand">Jharkhand</option>
      <option value="Karnataka">Karnataka</option>
      <option value="Kerala">Kerala</option>
      <option value="Madhya Pradesh">Madhya Pradesh</option>
      <option value="Maharashtra">Maharashtra</option>
      <option value="Manipur">Manipur</option>
      <option value="Meghalaya">Meghalaya</option>
      <option value="Mizoram">Mizoram</option>
      <option value="Nagaland">Nagaland</option>
      <option value="Odisha">Odisha</option>
      <option value="Punjab">Punjab</option>
      <option value="Rajasthan">Rajasthan</option>
      <option value="Sikkim">Sikkim</option>
      <option value="Tamil Nadu">Tamil Nadu</option>
      <option value="Telangana">Telangana</option>
      <option value="Tripura">Tripura</option>
      <option value="Uttar Pradesh">Uttar Pradesh</option>
      <option value="Uttarakhand">Uttarakhand</option>
      <option value="West Bengal">West Bengal</option>
    </optgroup>

    <optgroup label="Union Territories">
      <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
      <option value="Chandigarh">Chandigarh</option>
      <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
      <option value="Delhi">Delhi</option>
      <option value="Jammu and Kashmir">Jammu and Kashmir</option>
      <option value="Ladakh">Ladakh</option>
      <option value="Lakshadweep">Lakshadweep</option>
      <option value="Puducherry">Puducherry</option>
    </optgroup>
  </select>
</div>

  </div>

  <button
    className="crop-recommend-btn"
    onClick={() => {
      if (!soilType || !farmingSeason ||
          !waterAvailability || !cropLocation.trim()) {
        setCropMessage("Please fill in all the fields.");
      } else {
        setCropMessage(
          "Your farming details are ready! Crop recommendations will be connected to the AgriSathi backend."
        );
      }
    }}
  >
    🌾 Get Crop Recommendations
  </button>

  {cropMessage && (
    <p className="crop-result-message">{cropMessage}</p>
  )}
</div>

            <h3 className="crop-section-title">🌿 Popular Crops</h3>

            <div className="crop-grid">
              {crops.map((crop) => (
                <div className="crop-card" key={crop.name}>
                  <span className="crop-icon">{crop.icon}</span>
                  <h3>{crop.name}</h3>
                  <p><b>Soil:</b> {crop.soil}</p>
                  <p><b>Season:</b> {crop.season}</p>
                  <p><b>Water:</b> {crop.water}</p>
                  <p className="crop-tip">Tip: {crop.tip}</p>
                </div>
              ))}
            </div>

            <div className="crop-advice">
              <h3>💡 Smart Farming Tips</h3>
              <ul>
                <li>Check soil conditions before selecting a crop.</li>
                <li>Choose varieties suitable for your local climate.</li>
                <li>Use water efficiently and monitor soil moisture.</li>
                <li>Follow locally recommended cultivation practices.</li>
              </ul>
            </div>

            <p className="crop-note">
              Note: Crop suitability varies by location, soil conditions,
              rainfall and season. Consult local agricultural guidance
              before making cultivation decisions.
            </p>
          </section>
        ) : activePage === "Voice Assistant" ? (
  <VoiceAssistant />
) : (
  <section className="module-page">
    <h2>{activePage}</h2>
    <p>This module is coming soon.</p>

    <button onClick={() => setActivePage("Dashboard")}>
      {t(12)}
    </button>
  </section>
)}

        <footer>
          © 2026 AgriSathi | Your Intelligent Smart Farming Companion 🌱
        </footer>
      </main>
    </div>
  );
}

export default App;
