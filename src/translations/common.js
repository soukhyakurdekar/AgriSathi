
const common = {
  en: {
    dashboard: "Dashboard", aiAssistant: "AI Assistant", cropGuidance: "Crop Guidance",
    diseaseDetection: "Disease Detection", voiceAssistant: "Voice Assistant",
    marketplace: "Marketplace", tutorials: "Tutorials", profile: "Profile",
    savedProfile: "Saved Profile", logout: "Logout", close: "Close",
    back: "Back", next: "Next", submit: "Submit", cancel: "Cancel",
    save: "Save", loading: "Loading...", error: "Something went wrong.",
    success: "Successful", chooseLanguage: "Choose Language",
    comingSoon: "This module is coming soon.", platform: "SMART FARMING PLATFORM"
  },
  hi: {
    dashboard: "डैशबोर्ड", aiAssistant: "एआई सहायक", cropGuidance: "फसल मार्गदर्शन",
    diseaseDetection: "रोग पहचान", voiceAssistant: "आवाज़ सहायक",
    marketplace: "बाज़ार", tutorials: "ट्यूटोरियल", profile: "प्रोफ़ाइल",
    savedProfile: "सहेजी गई प्रोफ़ाइल", logout: "लॉग आउट", close: "बंद करें",
    back: "वापस", next: "आगे", submit: "जमा करें", cancel: "रद्द करें",
    save: "सहेजें", loading: "लोड हो रहा है...", error: "कुछ गलत हुआ।",
    success: "सफल", chooseLanguage: "भाषा चुनें",
    comingSoon: "यह मॉड्यूल जल्द आ रहा है।", platform: "स्मार्ट कृषि मंच"
  },
  kn: {
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", aiAssistant: "AI ಸಹಾಯಕ", cropGuidance: "ಬೆಳೆ ಮಾರ್ಗದರ್ಶನ",
    diseaseDetection: "ರೋಗ ಪತ್ತೆ", voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
    marketplace: "ಮಾರುಕಟ್ಟೆ", tutorials: "ಕಲಿಕಾ ಪಾಠಗಳು", profile: "ಪ್ರೊಫೈಲ್",
    savedProfile: "ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್", logout: "ಲಾಗ್ ಔಟ್", close: "ಮುಚ್ಚಿ",
    back: "ಹಿಂದೆ", next: "ಮುಂದೆ", submit: "ಸಲ್ಲಿಸಿ", cancel: "ರದ್ದುಮಾಡಿ",
    save: "ಉಳಿಸಿ", loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...", error: "ಏನೋ ತಪ್ಪಾಗಿದೆ.",
    success: "ಯಶಸ್ವಿಯಾಗಿದೆ", chooseLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    comingSoon: "ಈ ವಿಭಾಗ ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ.", platform: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ವೇದಿಕೆ"
  },
  bn: {
    dashboard: "ড্যাশবোর্ড", aiAssistant: "এআই সহায়ক", cropGuidance: "ফসলের নির্দেশিকা",
    diseaseDetection: "রোগ শনাক্তকরণ", voiceAssistant: "ভয়েস সহায়ক",
    marketplace: "বাজার", tutorials: "শিক্ষামূলক পাঠ", profile: "প্রোফাইল",
    savedProfile: "সংরক্ষিত প্রোফাইল", logout: "লগ আউট", close: "বন্ধ করুন",
    back: "পিছনে", next: "পরবর্তী", submit: "জমা দিন", cancel: "বাতিল",
    save: "সংরক্ষণ করুন", loading: "লোড হচ্ছে...", error: "কিছু ভুল হয়েছে।",
    success: "সফল", chooseLanguage: "ভাষা নির্বাচন করুন",
    comingSoon: "এই বিভাগটি শীঘ্রই আসছে।", platform: "স্মার্ট কৃষি প্ল্যাটফর্ম"
  },
  mr: {
    dashboard: "डॅशबोर्ड", aiAssistant: "एआय सहाय्यक", cropGuidance: "पीक मार्गदर्शन",
    diseaseDetection: "रोग ओळख", voiceAssistant: "आवाज सहाय्यक",
    marketplace: "बाजारपेठ", tutorials: "शिकवणी", profile: "प्रोफाइल",
    savedProfile: "जतन केलेले प्रोफाइल", logout: "बाहेर पडा", close: "बंद करा",
    back: "मागे", next: "पुढे", submit: "सबमिट करा", cancel: "रद्द करा",
    save: "जतन करा", loading: "लोड होत आहे...", error: "काहीतरी चूक झाली.",
    success: "यशस्वी", chooseLanguage: "भाषा निवडा",
    comingSoon: "हा विभाग लवकरच येत आहे.", platform: "स्मार्ट शेती व्यासपीठ"
  },
  ta: {
    dashboard: "டாஷ்போர்டு", aiAssistant: "AI உதவியாளர்", cropGuidance: "பயிர் வழிகாட்டுதல்",
    diseaseDetection: "நோய் கண்டறிதல்", voiceAssistant: "குரல் உதவியாளர்",
    marketplace: "சந்தை", tutorials: "பயிற்சிகள்", profile: "சுயவிவரம்",
    savedProfile: "சேமித்த சுயவிவரம்", logout: "வெளியேறு", close: "மூடு",
    back: "பின்", next: "அடுத்து", submit: "சமர்ப்பி", cancel: "ரத்து செய்",
    save: "சேமி", loading: "ஏற்றப்படுகிறது...", error: "ஏதோ தவறு ஏற்பட்டது.",
    success: "வெற்றி", chooseLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    comingSoon: "இந்தப் பகுதி விரைவில் வரும்.", platform: "ஸ்மார்ட் விவசாய தளம்"
  },
  te: {
    dashboard: "డాష్‌బోర్డ్", aiAssistant: "AI సహాయకుడు", cropGuidance: "పంట మార్గదర్శకం",
    diseaseDetection: "వ్యాధి గుర్తింపు", voiceAssistant: "వాయిస్ సహాయకుడు",
    marketplace: "మార్కెట్", tutorials: "పాఠాలు", profile: "ప్రొఫైల్",
    savedProfile: "సేవ్ చేసిన ప్రొఫైల్", logout: "లాగ్ అవుట్", close: "మూసివేయి",
    back: "వెనుకకు", next: "తర్వాత", submit: "సమర్పించు", cancel: "రద్దు చేయి",
    save: "సేవ్ చేయి", loading: "లోడ్ అవుతోంది...", error: "ఏదో తప్పు జరిగింది.",
    success: "విజయవంతం", chooseLanguage: "భాషను ఎంచుకోండి",
    comingSoon: "ఈ విభాగం త్వరలో అందుబాటులోకి వస్తుంది.", platform: "స్మార్ట్ వ్యవసాయ వేదిక"
  },
  gu: {
    dashboard: "ડેશબોર્ડ", aiAssistant: "એઆઈ સહાયક", cropGuidance: "પાક માર્ગદર્શન",
    diseaseDetection: "રોગ ઓળખ", voiceAssistant: "વૉઇસ સહાયક",
    marketplace: "બજાર", tutorials: "શિક્ષણ", profile: "પ્રોફાઇલ",
    savedProfile: "સાચવેલી પ્રોફાઇલ", logout: "લૉગ આઉટ", close: "બંધ કરો",
    back: "પાછળ", next: "આગળ", submit: "સબમિટ કરો", cancel: "રદ કરો",
    save: "સાચવો", loading: "લોડ થઈ રહ્યું છે...", error: "કંઈક ખોટું થયું.",
    success: "સફળ", chooseLanguage: "ભાષા પસંદ કરો",
    comingSoon: "આ વિભાગ ટૂંક સમયમાં આવશે.", platform: "સ્માર્ટ ખેતી પ્લેટફોર્મ"
  },
  or: {
    dashboard: "ଡ୍ୟାସବୋର୍ଡ", aiAssistant: "ଏଆଇ ସହାୟକ", cropGuidance: "ଫସଲ ମାର୍ଗଦର୍ଶନ",
    diseaseDetection: "ରୋଗ ଚିହ୍ନଟ", voiceAssistant: "ଭଏସ୍ ସହାୟକ",
    marketplace: "ବଜାର", tutorials: "ଶିକ୍ଷା", profile: "ପ୍ରୋଫାଇଲ୍",
    savedProfile: "ସଂରକ୍ଷିତ ପ୍ରୋଫାଇଲ୍", logout: "ଲଗ୍ ଆଉଟ୍", close: "ବନ୍ଦ କରନ୍ତୁ",
    back: "ପଛକୁ", next: "ପରବର୍ତ୍ତୀ", submit: "ଦାଖଲ କରନ୍ତୁ", cancel: "ବାତିଲ୍",
    save: "ସଂରକ୍ଷଣ କରନ୍ତୁ", loading: "ଲୋଡ୍ ହେଉଛି...", error: "କିଛି ଭୁଲ୍ ହୋଇଛି।",
    success: "ସଫଳ", chooseLanguage: "ଭାଷା ବାଛନ୍ତୁ",
    comingSoon: "ଏହି ବିଭାଗ ଶୀଘ୍ର ଆସିବ।", platform: "ସ୍ମାର୍ଟ କୃଷି ପ୍ଲାଟଫର୍ମ"
  },
  pa: {
    dashboard: "ਡੈਸ਼ਬੋਰਡ", aiAssistant: "ਏਆਈ ਸਹਾਇਕ", cropGuidance: "ਫਸਲ ਮਾਰਗਦਰਸ਼ਨ",
    diseaseDetection: "ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ", voiceAssistant: "ਆਵਾਜ਼ ਸਹਾਇਕ",
    marketplace: "ਬਾਜ਼ਾਰ", tutorials: "ਸਿੱਖਿਆ", profile: "ਪ੍ਰੋਫ਼ਾਈਲ",
    savedProfile: "ਸੁਰੱਖਿਅਤ ਪ੍ਰੋਫ਼ਾਈਲ", logout: "ਲੌਗ ਆਉਟ", close: "ਬੰਦ ਕਰੋ",
    back: "ਪਿੱਛੇ", next: "ਅੱਗੇ", submit: "ਜਮ੍ਹਾਂ ਕਰੋ", cancel: "ਰੱਦ ਕਰੋ",
    save: "ਸੰਭਾਲੋ", loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...", error: "ਕੁਝ ਗਲਤ ਹੋਇਆ।",
    success: "ਸਫਲ", chooseLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    comingSoon: "ਇਹ ਭਾਗ ਜਲਦੀ ਆਵੇਗਾ।", platform: "ਸਮਾਰਟ ਖੇਤੀ ਪਲੇਟਫਾਰਮ"
  },
  ne: {
    dashboard: "ड्यासबोर्ड", aiAssistant: "एआई सहायक", cropGuidance: "बाली मार्गदर्शन",
    diseaseDetection: "रोग पहिचान", voiceAssistant: "आवाज सहायक",
    marketplace: "बजार", tutorials: "पाठहरू", profile: "प्रोफाइल",
    savedProfile: "सुरक्षित प्रोफाइल", logout: "लगआउट", close: "बन्द गर्नुहोस्",
    back: "पछाडि", next: "अर्को", submit: "बुझाउनुहोस्", cancel: "रद्द गर्नुहोस्",
    save: "सुरक्षित गर्नुहोस्", loading: "लोड हुँदैछ...", error: "केही समस्या भयो।",
    success: "सफल", chooseLanguage: "भाषा छान्नुहोस्",
    comingSoon: "यो खण्ड चाँडै आउँदैछ।", platform: "स्मार्ट कृषि प्लेटफर्म"
  },
  as: {
    dashboard: "ডেশ্বব'ৰ্ড", aiAssistant: "এআই সহায়ক", cropGuidance: "শস্যৰ পৰামৰ্শ",
    diseaseDetection: "ৰোগ চিনাক্তকৰণ", voiceAssistant: "কণ্ঠ সহায়ক",
    marketplace: "বজাৰ", tutorials: "শিক্ষামূলক পাঠ", profile: "প্ৰ'ফাইল",
    savedProfile: "সংৰক্ষিত প্ৰ'ফাইল", logout: "লগ আউট", close: "বন্ধ কৰক",
    back: "পিছলৈ", next: "পৰৱৰ্তী", submit: "দাখিল কৰক", cancel: "বাতিল কৰক",
    save: "সংৰক্ষণ কৰক", loading: "লোড হৈ আছে...", error: "কিবা ভুল হৈছে।",
    success: "সফল", chooseLanguage: "ভাষা বাছনি কৰক",
    comingSoon: "এই বিভাগটো সোনকালে আহিব।", platform: "স্মাৰ্ট কৃষি মঞ্চ"
  },
  brx: {
    dashboard: "ड्यासबर्ड", aiAssistant: "एआई हेफाजाब", cropGuidance: "मुवा सोलोंथि",
    diseaseDetection: "बिमारि सिनायथि", voiceAssistant: "राव हेफाजाब",
    marketplace: "बजार", tutorials: "सोलोंनाय", profile: "प्र'फाइल",
    savedProfile: "थिना दोननाय प्र'फाइल", logout: "लग आउट", close: "बन्द खालाम",
    back: "उनथिं", next: "उनाव", submit: "जमा खालाम", cancel: "नेवसि",
    save: "थिना दो", loading: "लोड खालाम गासिनो...", error: "गोरोन्थि जादों।",
    success: "जाफुंसार", chooseLanguage: "राव सायख",
    comingSoon: "बे मोडुलआ दावबायनो गोनां।", platform: "स्मार्ट फारिलाइ प्लेटफर्म"
  },
  doi: {
    dashboard: "डैशबोर्ड", aiAssistant: "एआई सहायक", cropGuidance: "फसल मार्गदर्शन",
    diseaseDetection: "रोग दी पन्छान", voiceAssistant: "आवाज़ सहायक",
    marketplace: "बाज़ार", tutorials: "सिखलाई", profile: "प्रोफाइल",
    savedProfile: "सेव कीती प्रोफाइल", logout: "लॉग आउट", close: "बंद करो",
    back: "पिच्छें", next: "अग्गें", submit: "जमा करो", cancel: "रद्द करो",
    save: "सेव करो", loading: "लोड होआ करदा ऐ...", error: "कुछ गलत होआ।",
    success: "सफल", chooseLanguage: "भाषा चुनो",
    comingSoon: "एह् विभाग जल्दी औग।", platform: "स्मार्ट खेती प्लेटफॉर्म"
  },
  ks: {
    dashboard: "ڈیش بورڈ", aiAssistant: "اے آئی مددگار", cropGuidance: "فصل رہنمٲیی",
    diseaseDetection: "بیمٲری شناخت", voiceAssistant: "آواز مددگار",
    marketplace: "بازار", tutorials: "سبق", profile: "پروفٲیل",
    savedProfile: "محفوٗظ پروفٲیل", logout: "لاگ آؤٹ", close: "بٔند کٔریو",
    back: "پتہٕ", next: "اگلے", submit: "جمع کٔریو", cancel: "منسوخ",
    save: "محفوٗظ کٔریو", loading: "لوڈ گژھان...", error: "کانٛہہ غلط گٔیہ۔",
    success: "کامیاب", chooseLanguage: "زبان ژٔرِو",
    comingSoon: "یہِ حصہٕ جلدی یِیہ۔", platform: "سمارٹ زراعتی پلیٹ فارم"
  },
  kok: {
    dashboard: "डॅशबोर्ड", aiAssistant: "एआय सहाय्यक", cropGuidance: "पिक मार्गदर्शन",
    diseaseDetection: "रोग वळख", voiceAssistant: "आवाज सहाय्यक",
    marketplace: "बाजार", tutorials: "शिकप", profile: "प्रोफायल",
    savedProfile: "जतन केल्लो प्रोफायल", logout: "लॉग आउट", close: "बंद करात",
    back: "फाटीं", next: "फुडें", submit: "सादर करात", cancel: "रद्द करात",
    save: "जतन करात", loading: "लोड जाता...", error: "कितें तरी चुकलें.",
    success: "यशस्वी", chooseLanguage: "भास निवडात",
    comingSoon: "हो विभाग लवकरच येतलो.", platform: "स्मार्ट शेती प्लॅटफॉर्म"
  },
  mai: {
    dashboard: "डैशबोर्ड", aiAssistant: "एआई सहायक", cropGuidance: "फसल मार्गदर्शन",
    diseaseDetection: "रोग पहचान", voiceAssistant: "आवाज सहायक",
    marketplace: "बाजार", tutorials: "शिक्षा", profile: "प्रोफाइल",
    savedProfile: "सहेजल प्रोफाइल", logout: "लॉग आउट", close: "बंद करू",
    back: "पीछू", next: "आगाँ", submit: "जमा करू", cancel: "रद्द करू",
    save: "सहेजू", loading: "लोड भ रहल अछि...", error: "किछु गलती भेल।",
    success: "सफल", chooseLanguage: "भाषा चुनू",
    comingSoon: "ई विभाग जल्दिए आओत।", platform: "स्मार्ट कृषि प्लेटफॉर्म"
  },
  ml: {
    dashboard: "ഡാഷ്ബോർഡ്", aiAssistant: "എഐ സഹായി", cropGuidance: "വിള മാർഗ്ഗനിർദ്ദേശം",
    diseaseDetection: "രോഗനിർണയം", voiceAssistant: "വോയ്സ് അസിസ്റ്റന്റ്",
    marketplace: "വിപണി", tutorials: "പാഠങ്ങൾ", profile: "പ്രൊഫൈൽ",
    savedProfile: "സേവ് ചെയ്ത പ്രൊഫൈൽ", logout: "ലോഗ് ഔട്ട്", close: "അടയ്ക്കുക",
    back: "പിന്നോട്ട്", next: "അടുത്തത്", submit: "സമർപ്പിക്കുക", cancel: "റദ്ദാക്കുക",
    save: "സേവ് ചെയ്യുക", loading: "ലോഡ് ചെയ്യുന്നു...", error: "എന്തോ പിശക് സംഭവിച്ചു.",
    success: "വിജയിച്ചു", chooseLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
    comingSoon: "ഈ വിഭാഗം ഉടൻ വരും.", platform: "സ്മാർട്ട് കൃഷി പ്ലാറ്റ്ഫോം"
  },
  mni: {
    dashboard: "ডেশবোর্ড", aiAssistant: "এআই এসিস্টেন্ট", cropGuidance: "লৌমী-লেইঙাকী মতেং",
    diseaseDetection: "নুংঙাইতবা খঙদোকপা", voiceAssistant: "ভইচ এসিস্টেন্ট",
    marketplace: "বাজার", tutorials: "তম্বা", profile: "প্রোফাইল",
    savedProfile: "থম্লবা প্রোফাইল", logout: "লগ আউট", close: "লোথোকউ",
    back: "মতুং", next: "মখা", submit: "থাবিয়ু", cancel: "ক্যানসেল",
    save: "থম্মো", loading: "লোড তৌরিবা...", error: "করিগুম্বা অশোয়বা থোক্লে।",
    success: "ফজরে", chooseLanguage: "লোন খল্লু",
    comingSoon: "মসিগী বিভাগ মখাদা লাক্কনি।", platform: "স্মার্ট লৌমী প্ল্যাটফর্ম"
  },
  sa: {
    dashboard: "नियन्त्रणफलकम्", aiAssistant: "कृत्रिमबुद्धि-सहायकः", cropGuidance: "सस्य-मार्गदर्शनम्",
    diseaseDetection: "रोग-परिचयः", voiceAssistant: "स्वर-सहायकः",
    marketplace: "विपणिः", tutorials: "पाठाः", profile: "परिचयः",
    savedProfile: "सञ्चितः परिचयः", logout: "निर्गच्छतु", close: "पिधत्तु",
    back: "पृष्ठतः", next: "अग्रिमम्", submit: "समर्पयतु", cancel: "निरस्यतु",
    save: "रक्षतु", loading: "लोड् क्रियते...", error: "किञ्चित् दोषः अभवत्।",
    success: "सफलम्", chooseLanguage: "भाषां चिनुत",
    comingSoon: "अयं विभागः शीघ्रम् आगमिष्यति।", platform: "स्मार्ट-कृषि-मञ्चः"
  },
  sat: {
    dashboard: "डैशबोर्ड", aiAssistant: "एआई मददगार", cropGuidance: "फसल सलाह",
    diseaseDetection: "रोग चिन्हा", voiceAssistant: "आवाज मददगार",
    marketplace: "बाजार", tutorials: "सिखनाव", profile: "प्रोफाइल",
    savedProfile: "सांचावाक् प्रोफाइल", logout: "लॉग आउट", close: "बोंदो मे",
    back: "तायोम", next: "इना़", submit: "जमा मे", cancel: "बातिल मे",
    save: "सांचाव मे", loading: "लोडोक् काना...", error: "मित् भुल होयना।",
    success: "साफल", chooseLanguage: "पारसी बाछाव मे",
    comingSoon: "नोवा विभाग खोन काना।", platform: "स्मार्ट चास प्लेटफॉर्म"
  },
  sd: {
    dashboard: "ڊيش بورڊ", aiAssistant: "اي آءِ مددگار", cropGuidance: "فصل جي رهنمائي",
    diseaseDetection: "بيماري جي سڃاڻپ", voiceAssistant: "آواز مددگار",
    marketplace: "بازار", tutorials: "سبق", profile: "پروفائل",
    savedProfile: "محفوظ ڪيل پروفائل", logout: "لاگ آئوٽ", close: "بند ڪريو",
    back: "واپس", next: "اڳيون", submit: "جمع ڪريو", cancel: "رد ڪريو",
    save: "محفوظ ڪريو", loading: "لوڊ ٿي رهيو آهي...", error: "ڪجهه غلطي ٿي.",
    success: "ڪامياب", chooseLanguage: "ٻولي چونڊيو",
    comingSoon: "هي حصو جلد ايندو.", platform: "سمارٽ زراعت پليٽ فارم"
  },
  ur: {
    dashboard: "ڈیش بورڈ", aiAssistant: "اے آئی معاون", cropGuidance: "فصل کی رہنمائی",
    diseaseDetection: "بیماری کی شناخت", voiceAssistant: "وائس اسسٹنٹ",
    marketplace: "بازار", tutorials: "سبق", profile: "پروفائل",
    savedProfile: "محفوظ شدہ پروفائل", logout: "لاگ آؤٹ", close: "بند کریں",
    back: "واپس", next: "اگلا", submit: "جمع کریں", cancel: "منسوخ کریں",
    save: "محفوظ کریں", loading: "لوڈ ہو رہا ہے...", error: "کچھ غلط ہو گیا۔",
    success: "کامیاب", chooseLanguage: "زبان منتخب کریں",
    comingSoon: "یہ حصہ جلد آ رہا ہے۔", platform: "اسمارٹ زرعی پلیٹ فارم"
  }
};

export default common;
