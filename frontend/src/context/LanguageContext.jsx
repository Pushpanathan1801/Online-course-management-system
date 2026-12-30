import React, { createContext, useContext, useState, useEffect } from 'react';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', speechLang: 'en-US' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', speechLang: 'ta-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', speechLang: 'hi-IN' },
];

const TRANSLATIONS = {
  en: {
    home: 'Home',
    courses: 'Courses',
    instructors: 'Instructors',
    dashboard: 'Dashboard',
    myCourses: 'My Courses',
    login: 'Login',
    register: 'Sign Up',
    logout: 'Logout',
    studyLanguage: 'Select Explanation Language',
    explanationTitle: 'Lesson Explanation in Your Language',
    listenNarration: 'Listen to Explanation',
    stopNarration: 'Stop Audio',
    curriculum: 'Course Curriculum',
    modulesCount: 'Modules',
    lessonsCount: 'Lessons',
    markComplete: 'Mark as Complete',
    completed: 'Completed ✓',
    prevLesson: 'Previous Lesson',
    nextLesson: 'Next Lesson',
    notesOverview: 'Lesson Notes & Overview',
    howToFinish: 'How to Finish Course & Get Certificate',
    courseAssessments: 'Course Assessments & Final Quiz',
    startQuiz: 'Start Quiz',
    viewAssignments: 'View / Submit',
    passed: 'Passed',
    needScore: 'Score at least 70% to pass',
    congratulations: 'Congratulations! 🎉',
    certEarnedDesc: 'You completed every lesson and passed the final requirements. Your official Certificate of Completion is ready!',
    viewCert: 'View My Certificate',
    filterByLanguage: 'Filter by Course Language',
    allLanguages: 'All Languages',
    studyNow: 'Start Learning'
  },
  ta: {
    home: 'முகப்பு',
    courses: 'படிப்புகள்',
    instructors: 'பயிற்றுநர்கள்',
    dashboard: 'டாஷ்போர்டு',
    myCourses: 'எனது படிப்புகள்',
    login: 'உள்நுழைக',
    register: 'பதிவுசெய்க',
    logout: 'வெளியேறு',
    studyLanguage: 'விளக்க மொழியைத் தேர்ந்தெடுக்கவும்',
    explanationTitle: 'உங்கள் தாய்மொழியில் பாட விளக்கம்',
    listenNarration: 'தமிழில் கேட்கவும் (Listen)',
    stopNarration: 'ஆடியோவை நிறுத்துக',
    curriculum: 'பாடத்திட்டம் (Curriculum)',
    modulesCount: 'தொகுதிகள்',
    lessonsCount: 'பாடங்கள்',
    markComplete: 'முடிந்தது என குறிக்கவும்',
    completed: 'முழுமையடைந்தது ✓',
    prevLesson: 'முந்தைய பாடம்',
    nextLesson: 'அடுத்த பாடம்',
    notesOverview: 'பாட குறிப்புகள் மற்றும் விளக்கம்',
    howToFinish: 'படிப்பை முடித்து சான்றிதழ் பெறுவது எப்படி?',
    courseAssessments: 'இறுதி தேர்வுகள் & வினாடி வினா',
    startQuiz: 'வினாடி வினாவைத் தொடங்கவும்',
    viewAssignments: 'பயிற்சியைச் சமர்ப்பிக்கவும்',
    passed: 'வெற்றி பெற்றது',
    needScore: 'தேர்ச்சி பெற குறைந்தது 70% மதிப்பெண் தேவை',
    congratulations: 'வாழ்த்துகள்! 🎉',
    certEarnedDesc: 'நீங்கள் அனைத்து பாடங்களையும் வெற்றிகரமாக முடித்து இறுதித் தேர்வில் தேர்ச்சி பெற்றுள்ளீர்கள். உங்கள் அதிகாரப்பூர்வ சான்றிதழ் தயாராக உள்ளது!',
    viewCert: 'எனது சான்றிதழைப் பார்க்கவும்',
    filterByLanguage: 'மொழி வாரியாக வடிகட்டவும்',
    allLanguages: 'அனைத்து மொழிகள்',
    studyNow: 'படிக்கத் தொடங்குங்கள்'
  },
  hi: {
    home: 'होम',
    courses: 'पाठ्यक्रम',
    instructors: 'प्रशिक्षक',
    dashboard: 'डैशबोर्ड',
    myCourses: 'मेरे पाठ्यक्रम',
    login: 'लॉग इन',
    register: 'साइन अप करें',
    logout: 'लॉग आउट',
    studyLanguage: 'व्याख्या भाषा चुनें',
    explanationTitle: 'अपनी भाषा में पाठ की सरल व्याख्या',
    listenNarration: 'हिन्दी में सुनें (Listen)',
    stopNarration: 'ऑडियो रोकें',
    curriculum: 'पाठ्यक्रम (Curriculum)',
    modulesCount: 'मॉड्यूल',
    lessonsCount: 'पाठ',
    markComplete: 'पूर्ण के रूप में चिह्नित करें',
    completed: 'पूर्ण हुआ ✓',
    prevLesson: 'पिछला पाठ',
    nextLesson: 'अगला पाठ',
    notesOverview: 'पाठ नोट्स एवं व्याख्या',
    howToFinish: 'कोर्स पूरा करके प्रमाणपत्र कैसे प्राप्त करें?',
    courseAssessments: 'अंतिम मूल्यांकन एवं प्रश्नोत्तरी',
    startQuiz: 'क्विज़ शुरू करें',
    viewAssignments: 'असाइनमेंट देखें / जमा करें',
    passed: 'उत्तीर्ण',
    needScore: 'उत्तीर्ण होने के लिए कम से कम 70% आवश्यक है',
    congratulations: 'बधाई हो! 🎉',
    certEarnedDesc: 'आपने सभी पाठ सफलतापूर्वक पूरे कर लिए हैं और अंतिम परीक्षा उत्तीर्ण कर ली है। आपका प्रमाणपत्र तैयार है!',
    viewCert: 'मेरा प्रमाणपत्र देखें',
    filterByLanguage: 'भाषा अनुसार फ़िल्टर करें',
    allLanguages: 'सभी भाषाएँ',
    studyNow: 'सीखना शुरू करें'
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('app_learning_lang');
    return ['en', 'ta', 'hi'].includes(savedLanguage) ? savedLanguage : 'en';
  });

  useEffect(() => {
    localStorage.setItem('app_learning_lang', selectedLanguage);
  }, [selectedLanguage]);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === selectedLanguage) || SUPPORTED_LANGUAGES[0];

  const t = (key, fallback = '') => {
    if (TRANSLATIONS.en && TRANSLATIONS.en[key]) {
      return TRANSLATIONS.en[key];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        selectedLanguage,
        setSelectedLanguage,
        currentLangObj,
        supportedLanguages: SUPPORTED_LANGUAGES,
        t,
        translations: TRANSLATIONS.en
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
