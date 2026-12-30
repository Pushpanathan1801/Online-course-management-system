// Multilingual Explanation & Audio Engine for Tamil, English, Malayalam, and Hindi
// Supports all curriculum topics: Web Development, HTML, CSS, JavaScript, Python, Java, SQL, C++, React

export const getLessonExplanation = (lesson, course, langCode = 'en') => {
  if (!lesson) return null;

  const title = lesson.title || '';
  const desc = lesson.description || '';
  const text = lesson.textContent || '';
  const courseTitle = course?.title || '';
  const categoryName = course?.category?.name || '';
  const allText = `${title} ${desc} ${courseTitle} ${categoryName}`.toLowerCase();

  // Generic explanations by language
  const genericGuides = {
    en: {
      summary: `In this lesson "${title}", you study essential concepts for ${courseTitle || 'this course'}. Review the lesson content thoroughly, practice each example, and mark the lesson complete to progress towards your certificate.`,
      keyPoints: [
        'Understand the core concepts and real-world application.',
        'Read or watch the curriculum materials carefully.',
        'Apply the knowledge in practical exercises or quizzes.'
      ],
      completionTip: 'After reviewing the material, click the "Mark as Complete" button on the top right to register your progress.',
      howToFinishCourse: [
        'Complete all lesson requirements across all course modules.',
        'Attempt and score at least 70% in the final course quiz.',
        'Submit any assigned project work for grading.',
        'Claim and download your verified course certificate.'
      ]
    },
    ta: {
      summary: `இந்த பாடத்தில் ("${title}"), ${courseTitle || 'இந்த பாடநெறி'} தொடர்பான மிக முக்கியமான கருத்துக்களை நீங்கள் கற்கிறீர்கள். பாட விளக்கங்களை முழுமையாக படித்து, நடைமுறை உதாரணங்களை பயிற்சி செய்து படிப்பை வெற்றிகரமாக முடிக்கவும்.`,
      keyPoints: [
        'முக்கிய கருத்துக்களை புரிந்து கொண்டு அன்றாட நடைமுறையில் பயன்படுத்துங்கள்.',
        'பாடக்குறிப்புகள் மற்றும் விளக்கங்களை கவனமாக படித்து பயிற்சி செய்யுங்கள்.',
        'வினாடி வினாக்களில் கலந்துகொண்டு உங்கள் திறமையை சோதிக்கவும்.'
      ],
      completionTip: 'பாடத்தை படித்து முடித்த பிறகு, மேலே உள்ள "முடிந்தது என குறிக்கவும்" (Mark as Complete) பொத்தானை கிளிக் செய்து அடுத்த பாடத்திற்கு செல்லவும்.',
      howToFinishCourse: [
        'அனைத்து தொகுதிகளில் உள்ள பாடங்களையும் படித்து "முழுமையடைந்தது" என குறிக்கவும்.',
        'இறுதி வினாடி வினாவில் (Final Quiz) குறைந்தது 70% மதிப்பெண் பெற்று தேர்ச்சி பெறவும்.',
        'வழங்கப்பட்ட பயிற்சிகளை சமர்ப்பித்து பயிற்றுநரின் மதிப்பீட்டை பெறவும்.',
        '100% நிறைவு செய்தவுடன் உங்களது அதிகாரப்பூர்வ சான்றிதழைப் பதிவிறக்கவும்.'
      ]
    },
    ml: {
      summary: `ഈ പാഠത്തിൽ ("${title}"), ${courseTitle || 'ഈ കോഴ്സ്'} എന്ന വിഷയത്തിലെ പ്രധാന ആശയങ്ങൾ ലളിതമായി വിശദീകരിക്കുന്നു. പാഠഭാഗങ്ങൾ ശ്രദ്ധയോടെ മനസ്സിലാക്കി കോഴ്‌സ് വിജയകരമായി പൂർത്തിയാക്കുക.`,
      keyPoints: [
        'പ്രധാന ആശയങ്ങൾ ലളിതമായി മനസ്സിലാക്കുക.',
        'നൽകിയിട്ടുള്ള ഉദാഹരണങ്ങൾ വായിച്ച് സംസാരിച്ചു ശീലിക്കുക.',
        'അവസാന ക്വിസിൽ പങ്കെടുത്ത് മികച്ച സ്കോർ നേടുക.'
      ],
      completionTip: 'പാഠം പഠിച്ച ശേഷം മുകളിലുള്ള "പൂർത്തിയായതായി അടയാളപ്പെടുത്തുക" (Mark as Complete) ബട്ടൺ ക്ലിക്ക് ചെയ്യുക.',
      howToFinishCourse: [
        'എല്ലാ മൊഡ്യൂളുകളിലെയും പാഠങ്ങൾ പൂർത്തിയാക്കുക.',
        'ഫൈനൽ ക്വിസിൽ കുറഞ്ഞത് 70% മാർക്ക് വാങ്ങി പാസ്സാകുക.',
        'അസൈൻമെന്റുകൾ കൃത്യമായി പൂർത്തിയാക്കി സമർപ്പിക്കുക.',
        'കോഴ്‌സ് പൂർത്തിയാക്കി നിങ്ങളുടെ സർട്ടിഫിക്കറ്റ് സ്വന്തമാക്കുക.'
      ]
    },
    hi: {
      summary: `इस पाठ ("${title}") में, आप ${courseTitle || 'इस कोर्स'} के सबसे महत्वपूर्ण मूलभूत सिद्धांतों को सीखते हैं। पाठ्य सामग्री को ध्यानपूर्वक समझें और अभ्यास करके कोर्स को सफलतापूर्वक पूरा करें।`,
      keyPoints: [
        'मुख्य अवधारणाओं को समझें और व्यावहारिक अभ्यास करें।',
        'दिए गए उदाहरणों को बोलकर अभ्यास करें।',
        'अंतिम प्रश्नोत्तरी (Final Quiz) में 70% या अधिक अंक प्राप्त करें।'
      ],
      completionTip: 'अध्ययन पूरा करने के बाद ऊपर दिए गए "पूर्ण के रूप में चिह्नित करें" (Mark as Complete) बटन पर क्लिक करें।',
      howToFinishCourse: [
        'सभी मॉड्यूल के प्रत्येक पाठ को पूरा करें और चिह्नित करें।',
        'अंतिम क्विज़ में कम से कम 70% अंक प्राप्त करके उत्तीर्ण हों।',
        'दिए गए प्रोजेक्ट या असाइनमेंट को जमा करें।',
        '100% पूरा होने पर अपना सत्यापित प्रमाणपत्र प्राप्त करें।'
      ]
    },
    te: {
      summary: `ఈ పాఠంలో ("${title}"), మీరు ${courseTitle || 'ఈ కోర్సు'} లోని అత్యంత ముఖ్యమైన ప్రాథమిక అంశాలను నేర్చుకుంటారు. పాఠ్య వివరణలను జాగ్రత్తగా చదివి, ఉదాహరణలను సాధన చేసి విజయవంతంగా పూర్తి చేయండి.`,
      keyPoints: [
        'ప్రధాన భావనలను అర్థం చేసుకుని ఆచరణలో ఉపయోగించండి.',
        'పాఠ్య విషయాలు మరియు ఉదాహరణలను శ్రద్ధగా గమనించండి.',
        'తుది క్విజ్‌లో పాల్గొని మీ ప్రతిభను నిరూపించుకోండి.'
      ],
      completionTip: 'పాఠం పూర్తయిన తర్వాత పైన ఉన్న "పూర్తయినట్లు గుర్తించండి" (Mark as Complete) బటన్‌ను క్లిక్ చేయండి.',
      howToFinishCourse: [
        'అన్ని మాడ్యూల్స్‌లోని పాఠాలను పూర్తి చేయండి.',
        'తుది క్విజ్‌లో కనీసం 70% మార్కులు సాధించండి.',
        'ఇచ్చిన ప్రాజెక్ట్ అసైన్‌మెంట్‌లను సమర్పించండి.',
        '100% పూర్తయిన తర్వాత మీ సర్టిఫికేట్‌ను డౌన్‌లోడ్ చేసుకోండి.'
      ]
    }
  };

  // Specific course topic enrichments
  let specificDetails = null;

  if (/\b(javascript|java script|js|es6|dom)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'JavaScript Core Engineering',
        explanation: 'JavaScript is the dynamic programming language of the modern web. It enables interactive UI, asynchronous API requests (Fetch/Promises), DOM manipulation, and full-stack software architecture.',
        vocabulary: [
          { word: 'Variables (let/const)', meaning: 'Containers for storing data values' },
          { word: 'Functions & Arrow Functions', meaning: 'Reusable blocks of logic: () => {}' },
          { word: 'DOM Manipulation', meaning: 'document.querySelector() to update UI dynamically' },
          { word: 'Async / Await', meaning: 'Handling asynchronous operations and API calls' }
        ]
      },
      ta: {
        titleTopic: 'ஜாவாஸ்கிரிப்ட் (JavaScript) முக்கிய அம்சங்கள்',
        explanation: 'ஜாவாஸ்கிரிப்ட் என்பது நவீன இணையதளங்களை இயங்க வைக்கும் முதன்மை நிரலாக்க மொழியாகும். DOM கையாளுதல், நிகழ்வுகள் (Events) மற்றும் API அழைப்புகளை எளிதாகக் கையாள உதவுகிறது.',
        vocabulary: [
          { word: 'மாறிகள் (let, const)', meaning: 'மதிப்புகளை சேமிக்கும் மாறிகள்' },
          { word: 'செயல்பாடுகள் (Functions)', meaning: 'மறுபயன்பாட்டு குறியீட்டு தொகுதிகள்' },
          { word: 'DOM Manipulation', meaning: 'வலைப்பக்க கூறுகளை நிகழ்நேரத்தில் மாற்றுதல்' },
          { word: 'Async/Await', meaning: 'நெட்வொர்க் தரவுகளை தடையின்றி பெறுதல்' }
        ]
      },
      ml: {
        titleTopic: 'ജാവാസ്ക്രിപ്റ്റ് (JavaScript) പ്രധാന ആശയങ്ങൾ',
        explanation: 'വെബ്സൈറ്റുകളെ സംവേദനാത്മകമാക്കുന്ന പ്രോഗ്രാമിംഗ് ഭാഷയാണ് ജാവാസ്ക്രിപ്റ്റ്. ഇവന്റുകൾ, DOM ഘടകങ്ങൾ, API കോളുകൾ എന്നിവ കൈകാര്യം ചെയ്യാൻ ഇത് സഹായിക്കുന്നു.',
        vocabulary: [
          { word: 'വേരിയബിളുകൾ (Variables)', meaning: 'ഡാറ്റ സൂക്ഷിക്കുന്ന ഘടകങ്ങൾ' },
          { word: 'ഫംഗ്ഷനുകൾ (Functions)', meaning: 'പുനരുപയോഗിക്കാവുന്ന കോഡ് ബ്ലോക്കുകൾ' },
          { word: 'DOM Manipulation', meaning: 'വെബ്‌പേജ് ഘടകങ്ങളിൽ മാറ്റങ്ങൾ വരുത്തൽ' },
          { word: 'Async/Await', meaning: 'ഡാറ്റ എളുപ്പത്തിൽ സ്വീകരിക്കൽ' }
        ]
      },
      hi: {
        titleTopic: 'जावास्क्रिप्ट (JavaScript) मुख्य सिद्धांत',
        explanation: 'जावास्क्रिप्ट वेब डेवलपमेंट की सबसे महत्वपूर्ण प्रोग्रामिंग भाषा है। यह वेबपेज को इंटरैक्टिव बनाने, DOM मैनिपुलेशन और सर्वर से डेटा फेच करने में उपयोग होती है।',
        vocabulary: [
          { word: 'वेरिएबल्स (let / const)', meaning: 'डेटा स्टोर करने वाले कंटेनर' },
          { word: 'फंक्शन (Functions)', meaning: 'बार-बार उपयोग होने वाला कोड ब्लॉक' },
          { word: 'DOM मैनिपुलेशन', meaning: 'वेबपेज एलिमेंट्स को डायनामिकली बदलना' },
          { word: 'Async/Await', meaning: 'असिंक्रोनस API डेटा प्राप्त करना' }
        ]
      },
      te: {
        titleTopic: 'జావాస్క్రిప్ట్ (JavaScript) ముఖ్య అంశాలు',
        explanation: 'జావాస్క్రిప్ట్ అనేది ఆధునిక వెబ్‌ను శక్తివంతం చేసే ప్రముఖ ప్రోగ్రామింగ్ భాష. DOM మేనిప్యులేషన్, ఈవెంట్లు మరియు API కాల్స్‌ను సులభంగా నిర్వహించడానికి ఇది ఉపయోగపడుతుంది.',
        vocabulary: [
          { word: 'వేరియబుల్స్ (let, const)', meaning: 'డేటాను నిల్వ చేసే కంటైనర్లు' },
          { word: 'ఫంక్షన్లు (Functions)', meaning: 'పునర్వినియోగ కోడ్ బ్లాక్‌లు' },
          { word: 'DOM Manipulation', meaning: 'వెబ్‌పేజీ భాగాలను డైనమిక్‌గా మార్చడం' },
          { word: 'Async/Await', meaning: 'అసింక్రోనస్ డేటాను సులభంగా స్వీకరించడం' }
        ]
      }
    };
  } else if (/\b(html|html5|markup)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'HTML5 Web Structure & Markup',
        explanation: 'HTML (HyperText Markup Language) is the standard markup language used to structure web pages using elements like headers, paragraphs, lists, forms, and media tags.',
        vocabulary: [
          { word: 'Tags & Elements', meaning: '<h1> to <h6>, <p>, <div>, <span>' },
          { word: 'Semantic HTML', meaning: '<header>, <nav>, <section>, <article>, <footer>' },
          { word: 'Forms & Inputs', meaning: '<form>, <input>, <button>, <textarea>' },
          { word: 'Attributes', meaning: 'src, href, alt, id, class properties' }
        ]
      },
      ta: {
        titleTopic: 'HTML5 வலைப்பக்க கட்டமைப்பு',
        explanation: 'HTML என்பது இணையதளத்தின் அடிப்படை எலும்புக்கூடு போன்ற அமைப்பாகும். தலைப்புகள், பத்திகள், படிவங்கள் (Forms), படங்கள் மற்றும் வீடியோக்களை இணைக்க HTML உதவுகிறது.',
        vocabulary: [
          { word: 'Tags (குறிச்சொற்கள்)', meaning: '<h1>, <p>, <div>, <a> போன்ற கூறுகள்' },
          { word: 'படிவங்கள் (Forms)', meaning: 'பயனர் உள்ளீடுகளைப் பெறும் படிவ அமைப்பு' },
          { word: 'Semantic HTML', meaning: 'பொருள் பொதிந்த இணைய அமைப்புகள்' },
          { word: 'பண்புக்கூறுகள் (Attributes)', meaning: 'href, src, class போன்ற கூடுதல் தகவல்கள்' }
        ]
      },
      ml: {
        titleTopic: 'HTML5 വെബ് ഘടനയും ടാഗുകളും',
        explanation: 'വെബ്‌പേജുകളുടെ അടിസ്ഥാന ഘടന രൂപകൽപ്പന ചെയ്യുന്ന മാർക്കപ്പ് ഭാഷയാണ് HTML. ടാഗുകൾ ഉപയോഗിച്ച് ടെക്സ്റ്റ്, ചിത്രങ്ങൾ, ഫോമുകൾ എന്നിവ വെബ്സൈറ്റിൽ ചേർക്കാം.',
        vocabulary: [
          { word: 'ടാഗുകൾ (Tags)', meaning: '<h1>, <p>, <div> ഘടകങ്ങൾ' },
          { word: 'ഫോമുകൾ (Forms)', meaning: 'വിവരങ്ങൾ ശേഖരിക്കാനുള്ള ഫോമുകൾ' },
          { word: 'Semantic Tags', meaning: '<header>, <main>, <footer> ഘടനകൾ' },
          { word: 'ആട്രിബ്യൂട്ടുകൾ (Attributes)', meaning: 'src, href, class സവിശേഷതകൾ' }
        ]
      },
      hi: {
        titleTopic: 'HTML5 वेब संरचना एवं टैग्स',
        explanation: 'HTML वेब पेजों की मूल संरचना तैयार करने वाली मार्कअप भाषा है। हेडिंग, पैराग्राफ, टेबल, फॉर्म और मल्टीमीडिया इसके प्रमुख अंग हैं।',
        vocabulary: [
          { word: 'टैग्स (Tags)', meaning: '<h1>, <p>, <div>, <a>' },
          { word: 'फॉर्म्स (Forms)', meaning: 'उपयोगकर्ता इनपुट प्राप्त करने का माध्यम' },
          { word: 'सिमेंटिक HTML', meaning: 'संरचित वेब पेज निर्माण' },
          { word: 'एट्रिब्यूट्स (Attributes)', meaning: 'href, src, alt जैसी विशेषताएं' }
        ]
      },
      te: {
        titleTopic: 'HTML5 వెబ్‌సైట్ నిర్మాణం మరియు ట్యాగ్‌లు',
        explanation: 'HTML అనేది వెబ్‌పేజీల ప్రాథమిక నిర్మాణాన్ని సిద్ధం చేసే మార్కప్ భాష. హెడ్డింగ్‌లు, పేరాగ్రాఫ్‌లు, ఫారమ్‌లు మరియు చిత్రాలను వెబ్‌సైట్‌లో చేర్చడానికి ఇది ఉపయోగపడుతుంది.',
        vocabulary: [
          { word: 'ట్యాగ్‌లు (Tags)', meaning: '<h1>, <p>, <div>, <a> వంటి అంశాలు' },
          { word: 'ఫారమ్‌లు (Forms)', meaning: 'వినియోగదారు సమాచారాన్ని సేకరించే ఫారమ్' },
          { word: 'సెమాంటిక్ HTML', meaning: '<header>, <section>, <footer> నిర్మాణాలు' },
          { word: 'లక్షణాలు (Attributes)', meaning: 'href, src, class వంటి అదనపు సమాచారం' }
        ]
      }
    };
  } else if (/\b(css|css3|styling|flexbox|grid)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'CSS3 Styling, Flexbox & Responsive Layouts',
        explanation: 'CSS (Cascading Style Sheets) designs the visual presentation of web documents, including colors, typography, Flexbox, CSS Grid, media queries, and responsive design.',
        vocabulary: [
          { word: 'Selectors', meaning: 'Classes (.card), IDs (#header), elements' },
          { word: 'Box Model', meaning: 'Margin, border, padding, and content dimensions' },
          { word: 'Flexbox & Grid', meaning: 'display: flex; display: grid for responsive layouts' },
          { word: 'Media Queries', meaning: '@media (max-width: 768px) for mobile responsiveness' }
        ]
      },
      ta: {
        titleTopic: 'CSS3 வடிவமைப்பு மற்றும் அலங்காரம்',
        explanation: 'CSS என்பது இணையதளங்களுக்கு நிறங்கள், எழுத்து வடிவங்கள், விளிம்புகள் (Margins) மற்றும் மொபைல் போன்களுக்கு ஏற்ற ரெஸ்பான்சிவ் வடிவமைப்பு வழங்க பயன்படுகிறது.',
        vocabulary: [
          { word: 'தேர்வாளர்கள் (Selectors)', meaning: 'வகுப்புகள் (.class) மற்றும் அடையாளங்கள் (#id)' },
          { word: 'பாக்ஸ் மாடல் (Box Model)', meaning: 'Margin, Border, Padding மற்றும் அகல அளவுகள்' },
          { word: 'Flexbox', meaning: 'கூறுகளை நேர்த்தியாக வரிசைப்படுத்தும் அமைப்பு' },
          { word: 'Media Queries', meaning: 'மொபைல் திரைகளுக்கு ஏற்ற ரெஸ்பான்சிவ் வடிவம்' }
        ]
      },
      ml: {
        titleTopic: 'CSS3 വെബ് ഡിസൈനിംഗും സ്റ്റൈലുകളും',
        explanation: 'വെബ്‌പേജുകൾക്ക് ആകർഷകമായ ലേഔട്ട്, നിറങ്ങൾ, ഫോണ്ടുകൾ, ഫ്ലെക്സ്ബോക്സ് തുടങ്ങിയവ നൽകാൻ CSS സഹായിക്കുന്നു.',
        vocabulary: [
          { word: 'സിലക്ടറുകൾ (Selectors)', meaning: '.class, #id എന്നിവ' },
          { word: 'Box Model', meaning: 'Margin, Padding, Border ഘടകങ്ങൾ' },
          { word: 'Flexbox', meaning: 'ഘടകങ്ങൾ കൃത്യമായി വിന്യസിക്കൽ' },
          { word: 'Responsive Design', meaning: 'എല്ലാ ഉപകരണങ്ങളിലും അനുയോജ്യമായ കാഴ്ച' }
        ]
      },
      hi: {
        titleTopic: 'CSS3 स्टाइलिंग एवं रिस्पॉन्सिव वेब डिज़ाइन',
        explanation: 'CSS वेब पेजों को सुंदर और आकर्षक बनाने के लिए उपयोग होती है। इसमें रंग, फॉन्ट, फ्लेक्सबॉक्स और मोबाइल रिस्पॉन्सिव लेआउट शामिल हैं।',
        vocabulary: [
          { word: 'सिलेक्टर्स (Selectors)', meaning: 'क्लास (.class) और आईडी (#id)' },
          { word: 'बॉक्स मॉडल (Box Model)', meaning: 'मार्जिन, पैडिंग और बॉर्डर' },
          { word: 'फ्लेक्सबॉक्स (Flexbox)', meaning: 'लेआउट को पंक्ति या कॉलम में सजाना' },
          { word: 'मीडिया क्वेरी (Media Query)', meaning: 'मोबाइल और डेस्कटॉप के लिए अनुकूलन' }
        ]
      },
      te: {
        titleTopic: 'CSS3 స్టైలింగ్ మరియు రెస్పాన్సివ్ డిజైన్',
        explanation: 'CSS వెబ్‌పేజీలను ఆకర్షణీయంగా రూపొందించడానికి రంగులు, ఫాంట్‌లు, ఫ్లెక్స్‌బాక్స్ మరియు మొబైల్ అనుకూల లేఅవుట్‌లను అందిస్తుంది.',
        vocabulary: [
          { word: 'సెలెక్టర్లు (Selectors)', meaning: 'క్లాసులు (.class) మరియు ఐడీలు (#id)' },
          { word: 'బాక్స్ మోడల్ (Box Model)', meaning: 'మార్జిన్, ప్యాడింగ్ మరియు బోర్డర్' },
          { word: 'Flexbox & Grid', meaning: 'అంశాలను వరుసగా లేఅవుట్ చేయడం' },
          { word: 'Media Queries', meaning: 'మొబైల్ మరియు డెస్క్‌టాప్ అనుకూలత' }
        ]
      }
    };
  } else if (/\b(web|web development|frontend|full stack)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'Full Stack Web Development Overview',
        explanation: 'Web Development combines Frontend (HTML, CSS, JavaScript, React) to build engaging user interfaces with Backend (Node.js, Databases) for server logic and data storage.',
        vocabulary: [
          { word: 'Frontend', meaning: 'Client-side interface (HTML/CSS/JS)' },
          { word: 'Backend', meaning: 'Server-side logic and database operations' },
          { word: 'RESTful API', meaning: 'HTTP endpoints for data exchange' },
          { word: 'Deployment', meaning: 'Publishing web apps to live servers' }
        ]
      },
      ta: {
        titleTopic: 'முழுமையான வலைப்பக்க உருவாக்கம் (Full Stack Web Dev)',
        explanation: 'வலைப்பக்க உருவாக்கம் என்பது முகப்பு வடிவமைப்பு (Frontend) மற்றும் சேவையக பின்னணி செயல்பாடுகள் (Backend & Database) ஆகியவற்றை ஒருங்கிணைக்கும் முழுமையான துறையாகும்.',
        vocabulary: [
          { word: 'Frontend (முகப்பு)', meaning: 'பயனர்கள் பார்க்கும் மற்றும் இயக்கும் பகுதி' },
          { word: 'Backend (பின்னணி)', meaning: 'தரவுத்தளம் மற்றும் சேவையக குறியீடுகள்' },
          { word: 'REST API', meaning: 'தரவுகளை பரிமாறும் தகவல் வழித்தடம்' },
          { word: 'Hosting (ஹோஸ்டிங்)', meaning: 'இணையதளத்தை உலகிற்கு நேரலையாக வெளியிடுதல்' }
        ]
      },
      ml: {
        titleTopic: 'ഫുൾ സ്റ്റാക്ക് വെബ് ഡെവലപ്‌മെന്റ്',
        explanation: 'വെബ്‌സൈറ്റുകളുടെ മുൻവശ രൂപകൽപ്പനയും (Frontend), സെർവർ-ഡാറ്റാബേസ് പ്രവർത്തനങ്ങളും (Backend) ചേർന്നതാണ് ഫുൾ സ്റ്റാക്ക് വെബ് ഡെവലപ്‌മെന്റ്.',
        vocabulary: [
          { word: 'Frontend', meaning: 'ഉപയോക്താക്കൾ കാണുന്ന വെബ് ഇന്റർഫേസ്' },
          { word: 'Backend', meaning: 'സെർവറും ഡാറ്റാബേസ് മാനേജ്‌മെന്റും' },
          { word: 'API', meaning: 'ഡാറ്റ കൈമാറ്റത്തിനുള്ള ലിങ്ക്' },
          { word: 'Deployment', meaning: 'വെബ്‌സൈറ്റ് ലൈവ് ആക്കൽ' }
        ]
      },
      hi: {
        titleTopic: 'फुल स्टैक वेब डेवलपमेंट सम्पूर्ण मार्गदर्शिका',
        explanation: 'वेब डेवलपमेंट में फ्रंटएंड (HTML/CSS/JS) और बैकएंड (Node/Databases) को मिलाकर सम्पूर्ण वेब ऐप्लिकेशन का निर्माण किया जाता है।',
        vocabulary: [
          { word: 'फ्रंटएंड (Frontend)', meaning: 'यूज़र इंटरफेस और डिज़ाइन' },
          { word: 'बैकएंड (Backend)', meaning: 'सर्वर और डेटाबेस लॉजिक' },
          { word: 'REST API', meaning: 'क्लाइंट और सर्वर के बीच संचार' },
          { word: 'डिप्लॉयमेंट (Deployment)', meaning: 'ऐप को लाइव इंटरनेट पर प्रकाशित करना' }
        ]
      },
      te: {
        titleTopic: 'ఫుల్ స్టాక్ వెబ్ డెవలప్‌మెంట్ పరిచయం',
        explanation: 'వెబ్ డెవలప్‌మెంట్ ఫ్రంటెండ్ (HTML/CSS/JS) మరియు బ్యాకెండ్ (Node/Databases) లను కలిపి పూర్తి వెబ్ అప్లికేషన్లను నిర్మిస్తుంది.',
        vocabulary: [
          { word: 'ఫ్రంటెండ్ (Frontend)', meaning: 'యూజర్ ఇంటర్‌ఫేస్ మరియు డిజైన్' },
          { word: 'బ్యాకెండ్ (Backend)', meaning: 'సర్వర్ లాజిక్ మరియు డేటాబేస్' },
          { word: 'REST API', meaning: 'క్లయింట్ మరియు సర్వర్ మధ్య కమ్యూనికేషన్' },
          { word: 'డిప్లాయ్‌మెంట్ (Deployment)', meaning: 'వెబ్‌సైట్‌ను ఇంటర్నెట్‌లో లైవ్ చేయడం' }
        ]
      }
    };
  } else if (/\b(python|py)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'Python Programming Essentials',
        explanation: 'Python is a versatile, high-level programming language renowned for its clean syntax, readability, and extensive libraries in data science, web development, and automation.',
        vocabulary: [
          { word: 'Data Types', meaning: 'int, float, str, list, dict, tuple' },
          { word: 'Control Flow', meaning: 'if-elif-else, for and while loops' },
          { word: 'Functions (def)', meaning: 'Modular code blocks with arguments and return values' },
          { word: 'OOP in Python', meaning: 'Classes, Objects, Methods, and Inheritance' }
        ]
      },
      ta: {
        titleTopic: 'பைதான் (Python) நிரலாக்க அடிப்படைகள்',
        explanation: 'பைதான் என்பது எளிமையான மற்றும் சக்திவாய்ந்த நிரலாக்க மொழியாகும். இது செயற்கை நுண்ணறிவு, வலைப்பக்க உருவாக்கம் மற்றும் ஆட்டோமேஷனுக்கு மிகச் சிறந்தது.',
        vocabulary: [
          { word: 'தரவு வகைகள் (Data Types)', meaning: 'int, float, string, list, dictionary' },
          { word: 'கட்டுப்பாட்டு அமைப்புகள்', meaning: 'if-else மற்றும் for/while மடக்குகள்' },
          { word: 'செயல்பாடுகள் (def)', meaning: 'மீண்டும் பயன்படுத்தக்கூடிய குறியீட்டு அமைப்பு' },
          { word: 'OOP', meaning: 'பொருள் சார்ந்த நிரலாக்க தத்துவம்' }
        ]
      },
      ml: {
        titleTopic: 'പൈത്തൺ (Python) പ്രോഗ്രാമിംഗ് അടിസ്ഥാനങ്ങൾ',
        explanation: 'ലളിതമായ വാക്യഘടനയുള്ള ഉയർന്ന തലത്തിലുള്ള പ്രോഗ്രാമിംഗ് ഭാഷയാണ് പൈത്തൺ. ഡാറ്റാ സയൻസ്, വെബ് ഡെവലപ്‌മെന്റ് എന്നിവയിൽ വ്യാപകമായി ഉപയോഗിക്കുന്നു.',
        vocabulary: [
          { word: 'ഡാറ്റാ തരങ്ങൾ', meaning: 'int, str, list, dict' },
          { word: 'ലൂപ്പുകൾ (Loops)', meaning: 'for, while ആവർത്തനങ്ങൾ' },
          { word: 'ഫംഗ്ഷനുകൾ (Functions)', meaning: 'കോഡ് പുനരുപയോഗ ബ്ലോക്കുകൾ' },
          { word: 'OOP', meaning: 'ക്ലാസ്സുകളും ഒബ്ജക്റ്റുകളും' }
        ]
      },
      hi: {
        titleTopic: 'पायथन (Python) प्रोग्रामिंग मुख्य आधार',
        explanation: 'पायथन एक सरल और शक्तिशाली प्रोग्रामिंग भाषा है। इसका उपयोग डेटा साइंस, एआई और वेब डेवलपमेंट में बड़े पैमाने पर होता है।',
        vocabulary: [
          { word: 'डेटा प्रकार (Data Types)', meaning: 'int, float, string, list, dict' },
          { word: 'लूप्स (Loops)', meaning: 'for और while लूप' },
          { word: 'फंक्शन (def)', meaning: 'पुनः प्रयोज्य कोड ब्लॉक' },
          { word: 'OOP', meaning: 'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग' }
        ]
      },
      te: {
        titleTopic: 'పైథాన్ (Python) ప్రోగ్రామింగ్ బేసిక్స్',
        explanation: 'పైథాన్ అనేది చాలా సరళమైన మరియు శక్తివంతమైన ఉన్నత స్థాయి ప్రోగ్రామింగ్ భాష. డేటా సైన్స్, AI మరియు వెబ్ డెవలప్‌మెంట్‌లో ఇది విరివిగా ఉపయోగించబడుతుంది.',
        vocabulary: [
          { word: 'డేటా రకాలు (Data Types)', meaning: 'int, float, string, list, dict' },
          { word: 'లూప్‌లు (Loops)', meaning: 'for మరియు while పునరావృత్తులు' },
          { word: 'ఫంక్షన్లు (def)', meaning: 'పునర్వినియోగ కోడ్ బ్లాక్‌లు' },
          { word: 'OOP', meaning: 'ఆబ్జెక్ట్ ఓరియంటెడ్ ప్రోగ్రామింగ్' }
        ]
      }
    };
  } else if (/\b(sql|database|mysql|postgres)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'SQL Relational Database Management',
        explanation: 'SQL (Structured Query Language) is the standard language for querying, updating, inserting, and managing data stored in relational database systems.',
        vocabulary: [
          { word: 'SELECT Query', meaning: 'SELECT * FROM table WHERE condition' },
          { word: 'CRUD Operations', meaning: 'INSERT, SELECT, UPDATE, DELETE' },
          { word: 'JOINs', meaning: 'INNER JOIN, LEFT JOIN to combine relational tables' },
          { word: 'Primary & Foreign Keys', meaning: 'Unique record identification and relations' }
        ]
      },
      ta: {
        titleTopic: 'SQL தரவுத்தள மேலாண்மை',
        explanation: 'SQL என்பது தரவுத்தளங்களில் தகவல்களை சேமிக்கவும், மாற்றவும், வினவவும் (Query) பயன்படும் தரவுத்தள மொழியாகும்.',
        vocabulary: [
          { word: 'SELECT வினவல்', meaning: 'தேவையான தகவல்களை மீட்டெடுத்தல்' },
          { word: 'CRUD செயல்பாடுகள்', meaning: 'Insert, Update, Delete செயல்பாடுகள்' },
          { word: 'JOINs', meaning: 'இரண்டு அல்லது அதற்கு மேற்பட்ட அட்டவணைகளை இணைத்தல்' },
          { word: 'Primary Key', meaning: 'ஒவ்வொரு பதிவிற்கும் தனித்துவமான அடையாள எண்' }
        ]
      },
      ml: {
        titleTopic: 'SQL ഡാറ്റാബേസ് മാനേജ്‌മെന്റ്',
        explanation: 'റിലേഷണൽ ഡാറ്റാബേസുകളിൽ ഡാറ്റ സംഭരിക്കാനും കൈകാര്യം ചെയ്യാനും ഉപയോഗിക്കുന്ന ഭാഷയാണ് SQL.',
        vocabulary: [
          { word: 'SELECT Query', meaning: 'ഡാറ്റ എടുത്തു കാണിക്കൽ' },
          { word: 'CRUD', meaning: 'Create, Read, Update, Delete' },
          { word: 'JOINs', meaning: 'പല ടേബിളുകളെ ഒന്നിപ്പിച്ചു കാണിക്കൽ' },
          { word: 'Primary Key', meaning: 'യുണീക് തിരിച്ചറിയൽ കീ' }
        ]
      },
      hi: {
        titleTopic: 'SQL रिलेशनल डेटाबेस प्रबंधन',
        explanation: 'SQL डेटाबेस में डेटा को व्यवस्थित करने, खोजने और प्रबंधित करने की मानक भाषा है।',
        vocabulary: [
          { word: 'SELECT क्वेरी', meaning: 'डेटाबेस से डेटा प्राप्त करना' },
          { word: 'CRUD ऑपरेशन्स', meaning: 'डेटा जोड़ना, पढ़ना, बदलना और हटाना' },
          { word: 'JOINs', meaning: 'विभिन्न तालिकाओं को जोड़ना' },
          { word: 'Primary Key', meaning: 'अद्वितीय पहचान कुंजी' }
        ]
      },
      te: {
        titleTopic: 'SQL డేటాబేస్ నిర్వహణ',
        explanation: 'SQL రిలేషనల్ డేటాబేస్‌లలో డేటాను నిల్వ చేయడానికి, శోధించడానికి మరియు నిర్వహించడానికి ప్రామాణిక భాష.',
        vocabulary: [
          { word: 'SELECT క్వెరీ', meaning: 'డేటాబేస్ నుండి డేటాను పొందడం' },
          { word: 'CRUD ఆపరేషన్లు', meaning: 'Insert, Update, Delete చర్యలు' },
          { word: 'JOINs', meaning: 'పట్టికలను అనుసంధానించడం' },
          { word: 'Primary Key', meaning: 'ప్రత్యేక గుర్తింపు కీ' }
        ]
      }
    };
  } else if (/\b(c\+\+|cpp|c programming)\b/i.test(allText)) {
    specificDetails = {
      en: {
        titleTopic: 'C++ Systems Programming & OOP',
        explanation: 'C++ is a high-performance compiled language used for game engines, operating systems, embedded hardware, and high-throughput software.',
        vocabulary: [
          { word: 'Pointers & References', meaning: 'Direct memory addressing with * and &' },
          { word: 'OOP in C++', meaning: 'Classes, Encapsulation, Polymorphism, Inheritance' },
          { word: 'STL (Standard Template Library)', meaning: 'Vectors, Maps, Sets, and Algorithms' },
          { word: 'Memory Management', meaning: 'new / delete dynamic allocations' }
        ]
      },
      ta: {
        titleTopic: 'சி++ (C++) அமைப்புகள் மற்றும் OOPS',
        explanation: 'C++ என்பது மிக வேகமான செயல்திறன் கொண்ட நிரலாக்க மொழியாகும். விளையாட்டு மென்பொருட்கள் மற்றும் இயங்குதளங்களை உருவாக்க இது பயன்படுகிறது.',
        vocabulary: [
          { word: 'பாயிண்டர்கள் (Pointers)', meaning: 'நினைவக முகவரிகளை (Memory Addresses) கையாளுதல்' },
          { word: 'OOP தத்துவங்கள்', meaning: 'Classes, Objects, Inheritance, Polymorphism' },
          { word: 'STL', meaning: 'Vectors, Lists மற்றும் Algorithms தொகுப்பு' },
          { word: 'நினைவக மேலாண்மை', meaning: 'new மற்றும் delete கட்டளைகள்' }
        ]
      },
      ml: {
        titleTopic: 'സി++ (C++) പ്രോഗ്രാമിംഗ് അടിസ്ഥാനങ്ങൾ',
        explanation: 'ഉയർന്ന വേഗതയും മെമ്മറി നിയന്ത്രണവും നൽകുന്ന പ്രോഗ്രാമിംഗ് ഭാഷയാണ് C++. ഗെയിമുകളും ഒപ്പറേറ്റിംഗ് സിസ്റ്റങ്ങളും നിർമ്മിക്കാൻ ഇത് ഉപയോഗിക്കുന്നു.',
        vocabulary: [
          { word: 'പോയിന്ററുകൾ (Pointers)', meaning: 'മെമ്മറി ലൊക്കേഷനുകൾ' },
          { word: 'OOPS', meaning: 'ഒബ്ജക്റ്റ് ഓറിയന്റഡ് തത്വങ്ങൾ' },
          { word: 'STL', meaning: 'റെഡിമെയ്ഡ് ഡാറ്റാ സ്ട്രക്ച്ചറുകൾ' },
          { word: 'Dynamic Memory', meaning: 'new / delete മെമ്മറി നിർവ്വഹണം' }
        ]
      },
      hi: {
        titleTopic: 'सी++ (C++) प्रोग्रामिंग एवं OOPS',
        explanation: 'C++ उच्च प्रदर्शन वाली प्रोग्रामिंग भाषा है। यह गेम डेवलपमेंट, सिस्टम सॉफ्टवेयर और उच्च गति ऐप्लिकेशन्स में प्रयुक्त होती है।',
        vocabulary: [
          { word: 'पॉइंटर्स (Pointers)', meaning: 'मेमोरी एड्रेस का सीधा प्रबंधन' },
          { word: 'OOP सिद्धांत', meaning: 'क्लास, ऑब्जेक्ट, इनहेरिटेंस' },
          { word: 'STL लाइब्रेरी', meaning: 'वेक्टर्स, सेट्स और मैप्स' },
          { word: 'मेमोरी मैनेजमेंट', meaning: 'new और delete का सही उपयोग' }
        ]
      },
      te: {
        titleTopic: 'సి++ (C++) సిస్టమ్స్ ప్రోగ్రామింగ్',
        explanation: 'C++ అనేది గేమ్ ఇంజిన్లు, ఆపరేటింగ్ సిస్టమ్‌లు మరియు హై-స్పీడ్ సాఫ్ట్‌వేర్ అభివృద్ధికి ఉపయోగించే వేగవంతమైన ప్రోగ్రామింగ్ భాష.',
        vocabulary: [
          { word: 'పాయింటర్లు (Pointers)', meaning: 'మెమరీ చిరునామాలను నిర్వహించడం' },
          { word: 'OOP సూత్రాలు', meaning: 'Classes, Objects, Inheritance' },
          { word: 'STL లైబ్రరీ', meaning: 'Vectors, Maps మరియు అల్గారిథమ్స్' },
          { word: 'మెమరీ మేనేజ్‌మెంట్', meaning: 'new మరియు delete ఆదేశాలు' }
        ]
      }
    };
  }

  const guide = genericGuides[langCode] || genericGuides.en;
  const specific = specificDetails ? (specificDetails[langCode] || specificDetails.en) : null;

  // Compile speech-friendly text
  let speechText = `${guide.summary}. `;
  if (specific && specific.explanation) {
    speechText += `${specific.explanation}. `;
  }
  speechText += `${guide.completionTip}`;

  return {
    langCode,
    summary: guide.summary,
    keyPoints: guide.keyPoints,
    completionTip: guide.completionTip,
    howToFinishCourse: guide.howToFinishCourse,
    specific,
    speechText
  };
};

// Web Speech API Voice Player
export const speakExplanation = (text, langCode = 'en', onStart, onEnd, onError) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Speech synthesis not supported in this browser environment.');
    if (onError) onError('Speech synthesis not supported');
    return null;
  }

  window.speechSynthesis.cancel(); // Stop any active speech

  const langMap = {
    ta: 'ta-IN',
    ml: 'ml-IN',
    hi: 'hi-IN',
    te: 'te-IN',
    en: 'en-US'
  };

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langMap[langCode] || 'en-US';
  utterance.rate = 0.92; // Slightly slower for clarity in learning
  utterance.pitch = 1.0;

  // Find a matching voice if available
  const voices = window.speechSynthesis.getVoices();
  const matchedVoice = voices.find((v) => v.lang.startsWith(langMap[langCode]?.substring(0, 2)));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);

  return () => {
    window.speechSynthesis.cancel();
  };
};
