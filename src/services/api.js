// Mock API service - In a real application, you would connect to actual language detection and QA APIs

export const detectLanguage = async (text) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock language detection logic
  const mockDetections = [
    { code: 'en', name: 'English', confidence: 0.98 },
    { code: 'es', name: 'Spanish', confidence: 0.95 },
    { code: 'fr', name: 'French', confidence: 0.96 },
    { code: 'de', name: 'German', confidence: 0.94 },
    { code: 'zh', name: 'Chinese', confidence: 0.97 },
    { code: 'ja', name: 'Japanese', confidence: 0.95 },
    { code: 'ko', name: 'Korean', confidence: 0.93 },
    { code: 'ar', name: 'Arabic', confidence: 0.92 },
    { code: 'ru', name: 'Russian', confidence: 0.94 },
    { code: 'it', name: 'Italian', confidence: 0.95 },
  ];

  // Simple detection logic based on common phrases
  const textLower = text.toLowerCase();
  let detectedLang = mockDetections[0];

  if (textLower.includes('bonjour') || textLower.includes('comment')) {
    detectedLang = mockDetections[2];
  } else if (textLower.includes('hola') || textLower.includes('cómo')) {
    detectedLang = mockDetections[1];
  } else if (textLower.includes('今日') || textLower.includes('天気')) {
    detectedLang = mockDetections[5];
  } else if (textLower.includes('今天') || textLower.includes('天气')) {
    detectedLang = mockDetections[4];
  }

  // Add some randomness to confidence
  const confidence = detectedLang.confidence + (Math.random() * 0.05 - 0.025);
  
  return {
    language: {
      code: detectedLang.code,
      name: detectedLang.name
    },
    confidence: Math.min(confidence, 0.99),
    alternativeLanguages: mockDetections
      .filter(lang => lang.code !== detectedLang.code)
      .slice(0, 3)
      .map(lang => ({
        code: lang.code,
        name: lang.name,
        confidence: lang.confidence - 0.2 + Math.random() * 0.1
      }))
  };
};

export const askQuestion = async (question, context) => {
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock QA responses
  const mockAnswers = [
    { answer: "This appears to be a text about daily conversation or greetings.", confidence: 0.88 },
    { answer: "The text is discussing weather conditions and outdoor activities.", confidence: 0.92 },
    { answer: "This is a greeting in French language.", confidence: 0.95 },
    { answer: "The content mentions going for a walk due to good weather.", confidence: 0.87 },
    { answer: "This text is written in Spanish and translates to 'Hello, how are you today?'", confidence: 0.96 }
  ];

  const randomAnswer = mockAnswers[Math.floor(Math.random() * mockAnswers.length)];
  
  return {
    ...randomAnswer,
    source: context ? "Provided context" : "General knowledge"
  };
};

export const getSupportedLanguages = () => {
  return [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  ];
};

export const getLanguageInfo = (code) => {
  const languageInfo = {
    en: {
      name: 'English',
      nativeName: 'English',
      code: 'en',
      flag: '🇺🇸',
      script: 'Latin',
      family: 'Indo-European',
      speakers: '1.5B',
      region: 'Worldwide'
    },
    es: {
      name: 'Spanish',
      nativeName: 'Español',
      code: 'es',
      flag: '🇪🇸',
      script: 'Latin',
      family: 'Indo-European',
      speakers: '580M',
      region: 'Spain, Latin America'
    },
    fr: {
      name: 'French',
      nativeName: 'Français',
      code: 'fr',
      flag: '🇫🇷',
      script: 'Latin',
      family: 'Indo-European',
      speakers: '300M',
      region: 'France, Worldwide'
    },
    // Add more languages as needed
  };

  return languageInfo[code] || languageInfo.en;
};