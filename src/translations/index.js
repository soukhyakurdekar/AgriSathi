import common from "./common";
import dashboard from "./dashboard";
import aiAssistant from "./aiAssistant";
import cropGuidance from "./cropGuidance";
import diseaseDetection from "./diseaseDetection";
import voiceAssistant from "./voiceAssistant";
import profile from "./profile";
import marketplace from "./marketplace";
import tutorials from "./tutorials";

const languages = [
  "en", "as", "bn", "brx", "doi", "gu", "hi", "kn",
  "ks", "kok", "mai", "ml", "mni", "mr", "ne", "or",
  "pa", "sa", "sat", "sd", "ta", "te", "ur"
];

const translationFiles = [
  common,
  dashboard,
  aiAssistant,
  cropGuidance,
  diseaseDetection,
  voiceAssistant,
  profile,
  marketplace,
  tutorials
];

const translations = {};

languages.forEach((language) => {
  translations[language] = {};

  translationFiles.forEach((file) => {
    Object.assign(
      translations[language],
      file[language] || file.en
    );
  });
});

export default translations;