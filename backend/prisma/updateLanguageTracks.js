const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const languageTracks = [
  {
    slug: 'tamil-for-beginners',
    language: 'Tamil',
    title: 'Tamil for Beginners',
    subtitle: 'Learn conversational Tamil with grammar, pronunciation, and everyday speaking practice.',
    description: 'Master Tamil from the basics to fluent everyday conversations. Understand Tamil script, vowels, consonants, greetings, numbers, and practical phrases for communication in Tamil Nadu, Sri Lanka, and across the globe.',
    thumbnail: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&auto=format&fit=crop&q=80',
    modules: [
      {
        title: 'Module 1: வணக்கம் - Greetings & Everyday Expressions',
        description: 'Learn foundational Tamil greetings, respect markers, and daily politeness.',
        orderIndex: 0,
        lessons: [
          {
            title: '1. வணக்கம் (Vanakkam) - Greetings & Politeness',
            description: 'Learn how to greet elders, friends, and colleagues politely in Tamil.',
            contentType: 'TEXT',
            durationMinutes: 10,
            orderIndex: 0,
            isFreePreview: true,
            textContent: `வணக்கம்! (Vanakkam! - Hello/Greetings)

Tamil is one of the oldest living classical languages in the world.

Key Greetings & Politeness:
1. வணக்கம் (Vanakkam) - Hello / Welcome / Respectful greeting.
2. நன்றி (Nandri) - Thank you.
3. மிக்க நன்றி (Mikka Nandri) - Thank you very much.
4. தயவு செய்து (Thayavu seithu) - Please.
5. மன்னிக்கவும் (Mannikkavum) - Sorry / Excuse me.
6. போய் வருகிறேன் (Poi varugiren) - Goodbye (literally: "I will go and return").

Practice:
Say: "வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்?" (Vanakkam, neengal eppadi irukkireergal?) - Hello, how are you?
Reply: "நான் நலமாக இருக்கிறேன், நன்றி!" (Naan nalamaaga irukkiren, nandri!) - I am fine, thank you!`
          },
          {
            title: '2. சுய அறிமுகம் - Self-Introduction in Tamil',
            description: 'Learn how to say your name, your city, and your profession in Tamil.',
            contentType: 'TEXT',
            durationMinutes: 12,
            orderIndex: 1,
            isFreePreview: true,
            textContent: `சுய அறிமுகம் (Suya Arimugam - Self Introduction)

Framework to introduce yourself:
1. என் பெயர் ... (En peyar ...) - My name is ...
   Example: "என் பெயர் கார்த்திக்" (En peyar Karthik).
2. நான் ...-ல் வசிக்கிறேன் (Naan ...-il vasikkiren) - I live in ...
   Example: "நான் சென்னையில் வசிக்கிறேன்" (Naan Chennayil vasikkiren).
3. நான் ஒரு மாணவர் / பொறியாளர் (Naan oru maanavar / poriyaalar) - I am a student / engineer.
4. உங்களை சந்தித்ததில் மகிழ்ச்சி (Ungalai sandhithadhil magizhchi) - Pleased to meet you!

Pronoun Quick Reference:
- நான் (Naan) = I
- நீங்கள் (Neengal) = You (Polite / Respectful)
- நீ (Nee) = You (Casual / Informal)
- நாங்கள் (Naangal) = We
- அவர் (Avar) = He / She (Respectful)`
          }
        ]
      },
      {
        title: 'Module 2: அன்றாட உரையாடல் - Numbers & Common Vocabulary',
        description: 'Learn essential numbers, directions, and practical conversational words.',
        orderIndex: 1,
        lessons: [
          {
            title: '3. எண்கள் மற்றும் நேரம் - Numbers & Time in Tamil',
            description: 'Counting from 1 to 10 and asking for time.',
            contentType: 'TEXT',
            durationMinutes: 12,
            orderIndex: 0,
            isFreePreview: false,
            textContent: `எண்கள் (Engal - Numbers 1 to 10):
1 - ஒன்று (Ondru)
2 - இரண்டு (Irandu)
3 - மூன்று (Moondru)
4 - நான்கு (Naangu)
5 - ஐந்து (Ainthu)
6 - ஆறு (Aaru)
7 - ஏழு (Ezhu)
8 - எட்டு (Ettu)
9 - ஒன்பது (Onbadhu)
10 - பத்து (Pathu)

Asking for Time:
"இப்போது மணி என்ன?" (Ippodhu mani enna?) - What time is it now?
"இப்போது மணி ஐந்து" (Ippodhu mani ainthu) - It is 5 o'clock now.`
          }
        ]
      }
    ],
    quiz: {
      title: 'Tamil Final Comprehensive Assessment',
      description: 'Test your understanding of Tamil greetings, pronouns, and numbers. Pass with 70%+ to finish the course and unlock your certificate!',
      passingScore: 70,
      timeLimitMinutes: 15,
      questions: [
        {
          questionText: 'What is the standard respectful greeting in Tamil?',
          explanation: 'வணக்கம் (Vanakkam) is the classic respectful greeting used across Tamil speaking regions.',
          options: [
            { optionText: 'வணக்கம் (Vanakkam)', isCorrect: true },
            { optionText: 'நன்றி (Nandri)', isCorrect: false },
            { optionText: 'மன்னிக்கவும் (Mannikkavum)', isCorrect: false },
            { optionText: 'வாருங்கள் (Vaarungal)', isCorrect: false }
          ]
        },
        {
          questionText: 'How do you say "Thank you" in Tamil?',
          explanation: 'நன்றி (Nandri) means Thank you in Tamil.',
          options: [
            { optionText: 'நன்றி (Nandri)', isCorrect: true },
            { optionText: 'வணக்கம் (Vanakkam)', isCorrect: false },
            { optionText: 'எப்படி (Eppadi)', isCorrect: false },
            { optionText: 'சரி (Sari)', isCorrect: false }
          ]
        },
        {
          questionText: 'What does "என் பெயர் ..." (En peyar ...) mean?',
          explanation: '"En peyar" directly translates to "My name is...".',
          options: [
            { optionText: 'My name is ...', isCorrect: true },
            { optionText: 'Where are you from?', isCorrect: false },
            { optionText: 'I am hungry', isCorrect: false },
            { optionText: 'See you later', isCorrect: false }
          ]
        },
        {
          questionText: 'What is the Tamil word for the number 5 (Five)?',
          explanation: 'ஐந்து (Ainthu) is the Tamil word for 5.',
          options: [
            { optionText: 'ஐந்து (Ainthu)', isCorrect: true },
            { optionText: 'இரண்டு (Irandu)', isCorrect: false },
            { optionText: 'எட்டு (Ettu)', isCorrect: false },
            { optionText: 'பத்து (Pathu)', isCorrect: false }
          ]
        }
      ]
    }
  },
  {
    slug: 'english-for-beginners',
    language: 'English',
    title: 'English for Beginners',
    subtitle: 'Master practical spoken English, professional communication, and everyday confidence.',
    description: 'Learn English step by step with crystal-clear explanations. Cover foundational greetings, self-introductions, sentence structures, active listening, and workplace conversations.',
    thumbnail: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&auto=format&fit=crop&q=80',
    modules: [
      {
        title: 'Module 1: Foundations of Spoken English',
        description: 'Greetings, polite requests, and confident introductions.',
        orderIndex: 0,
        lessons: [
          {
            title: '1. Everyday Greetings & Polite Expressions',
            description: 'Master formal and informal greetings in modern English.',
            contentType: 'TEXT',
            durationMinutes: 10,
            orderIndex: 0,
            isFreePreview: true,
            textContent: `Welcome to English for Beginners!

Core Greetings:
1. "Hello! How are you doing today?"
2. "Good morning / afternoon / evening."
3. "Nice to meet you."
4. "Thank you very much / You're welcome."
5. "Could you please help me with this?"

Confidence Tip:
Speak aloud with an even tone and smile. English is spoken by over 1.5 billion people worldwide!`
          },
          {
            title: '2. Professional Self Introduction',
            description: 'Learn the formula to introduce yourself in 30 seconds.',
            contentType: 'TEXT',
            durationMinutes: 12,
            orderIndex: 1,
            isFreePreview: true,
            textContent: `30-Second Elevator Pitch:
1. Greeting: "Hi everyone, good morning."
2. Name & Location: "My name is Alex, and I am based in Bengaluru."
3. Profession/Role: "I am a web developer passionate about building intuitive user experiences."
4. Purpose: "I am excited to be here and collaborate with the team."`
          }
        ]
      }
    ],
    quiz: {
      title: 'English Final Comprehensive Assessment',
      description: 'Demonstrate your command of English greetings and polite phrases. Pass with 70%+ to finish the course and receive your certificate!',
      passingScore: 70,
      timeLimitMinutes: 15,
      questions: [
        {
          questionText: 'Which response is the most natural reply to "Thank you very much"?',
          explanation: '"You\'re very welcome" is the polite standard response.',
          options: [
            { optionText: 'You\'re welcome', isCorrect: true },
            { optionText: 'Yes please', isCorrect: false },
            { optionText: 'Never mind you', isCorrect: false },
            { optionText: 'Goodbye', isCorrect: false }
          ]
        },
        {
          questionText: 'Which sentence correctly introduces oneself?',
          explanation: '"My name is John" is the correct grammatical structure.',
          options: [
            { optionText: 'My name is John.', isCorrect: true },
            { optionText: 'Myself is John.', isCorrect: false },
            { optionText: 'I call John.', isCorrect: false },
            { optionText: 'Me named John.', isCorrect: false }
          ]
        },
        {
          questionText: 'Which phrase is the most polite way to ask for assistance?',
          explanation: '"Could you please help me?" uses the polite modal "could" and "please".',
          options: [
            { optionText: 'Could you please help me?', isCorrect: true },
            { optionText: 'Help me right now.', isCorrect: false },
            { optionText: 'Do it for me.', isCorrect: false },
            { optionText: 'Why aren\'t you helping?', isCorrect: false }
          ]
        },
        {
          questionText: 'What is the appropriate greeting at 9:00 AM?',
          explanation: 'Before 12:00 PM, "Good morning" is the proper greeting.',
          options: [
            { optionText: 'Good morning', isCorrect: true },
            { optionText: 'Good evening', isCorrect: false },
            { optionText: 'Good night', isCorrect: false },
            { optionText: 'Good afternoon', isCorrect: false }
          ]
        }
      ]
    }
  },
  {
    slug: 'hindi-for-beginners',
    language: 'Hindi',
    title: 'Hindi for Beginners',
    subtitle: 'Learn conversational Hindi with Devanagari basics, everyday phrases, and fluent speaking.',
    description: 'A complete practical introduction to Hindi (हिन्दी). Master greetings, formal vs informal pronouns (आप, तुम, तू), numbers, directions, and real-life everyday dialogue.',
    thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80',
    modules: [
      {
        title: 'Module 1: नमस्ते - Greetings & Daily Conversation',
        description: 'Foundations of polite Hindi greetings and introductions.',
        orderIndex: 0,
        lessons: [
          {
            title: '1. नमस्ते (Namaste) - Greetings & Courtesies',
            description: 'Learn standard Hindi greetings and respectful phrases.',
            contentType: 'TEXT',
            durationMinutes: 10,
            orderIndex: 0,
            isFreePreview: true,
            textContent: `नमस्ते! (Namaste! - Welcome / Greetings)

Hindi is the widely spoken national official language of India.

Essential Vocabulary:
1. नमस्ते / नमस्कार (Namaste / Namaskaar) - Hello / Respectful greeting.
2. धन्यवाद (Dhanyavaad) / शुक्रिया (Shukriya) - Thank you.
3. बहुत धन्यवाद (Bahut dhanyavaad) - Thank you very much.
4. कृपया (Kripya) - Please.
5. माफ़ कीजिए (Maaf kijiye) - Excuse me / Sorry.
6. फिर मिलेंगे (Phir milenge) - See you again / Goodbye.

Practice Dialogue:
- "नमस्ते! आप कैसे हैं?" (Namaste! Aap kaise hain?) - Hello! How are you?
- "मैं ठीक हूँ, धन्यवाद! और आप?" (Main theek hoon, dhanyavaad! Aur aap?) - I am fine, thank you! And you?`
          },
          {
            title: '2. परिचय - Introducing Yourself in Hindi',
            description: 'Say your name, where you live, and your occupation.',
            contentType: 'TEXT',
            durationMinutes: 12,
            orderIndex: 1,
            isFreePreview: true,
            textContent: `परिचय (Parichay - Self Introduction):

1. मेरा नाम ... है (Mera naam ... hai) - My name is ...
   Example: "मेरा नाम राहुल है" (Mera naam Rahul hai).
2. मैं ... से हूँ (Main ... se hoon) - I am from ...
   Example: "मैं दिल्ली से हूँ" (Main Delhi se hoon).
3. मैं एक छात्र / शिक्षिका हूँ (Main ek chhaatr / shikshika hoon) - I am a student / teacher.
4. आपसे मिलकर बहुत खुशी हुई (Aapse milkar bahut khushi hui) - Delighted to meet you!`
          }
        ]
      }
    ],
    quiz: {
      title: 'Hindi Final Comprehensive Assessment',
      description: 'Check your mastery of Hindi greetings, pronouns, and courtesy phrases. Score 70%+ to finish the course and claim your certificate!',
      passingScore: 70,
      timeLimitMinutes: 15,
      questions: [
        {
          questionText: 'What is the universal respectful greeting in Hindi?',
          explanation: 'नमस्ते (Namaste) is the universal greeting.',
          options: [
            { optionText: 'नमस्ते (Namaste)', isCorrect: true },
            { optionText: 'धन्यवाद (Dhanyavaad)', isCorrect: false },
            { optionText: 'अलविदा (Alvida)', isCorrect: false },
            { optionText: 'कृपया (Kripya)', isCorrect: false }
          ]
        },
        {
          questionText: 'How do you say "Thank you" in Hindi?',
          explanation: 'धन्यवाद (Dhanyavaad) means thank you.',
          options: [
            { optionText: 'धन्यवाद (Dhanyavaad)', isCorrect: true },
            { optionText: 'माफ़ कीजिए (Maaf kijiye)', isCorrect: false },
            { optionText: 'नमस्ते (Namaste)', isCorrect: false },
            { optionText: 'हाँ (Haan)', isCorrect: false }
          ]
        },
        {
          questionText: 'What does "मेरा नाम ... है" (Mera naam ... hai) mean?',
          explanation: 'It translates directly to "My name is...".',
          options: [
            { optionText: 'My name is ...', isCorrect: true },
            { optionText: 'Where do you live?', isCorrect: false },
            { optionText: 'I like this place', isCorrect: false },
            { optionText: 'How much does this cost?', isCorrect: false }
          ]
        },
        {
          questionText: 'What is the respectful pronoun for "You" in Hindi?',
          explanation: 'आप (Aap) is the respectful and polite word for You in Hindi.',
          options: [
            { optionText: 'आप (Aap)', isCorrect: true },
            { optionText: 'तू (Tu)', isCorrect: false },
            { optionText: 'वह (Vah)', isCorrect: false },
            { optionText: 'हम (Hum)', isCorrect: false }
          ]
        }
      ]
    }
  },
  {
    slug: 'malayalam-for-beginners',
    language: 'Malayalam',
    title: 'Malayalam for Beginners',
    subtitle: 'Learn conversational Malayalam with authentic pronunciation, daily phrases, and cultural nuances.',
    description: 'Learn the sweet and expressive language of Kerala. From basic greetings (നമസ്കാരം) to self-introductions, ordering food, asking directions, and everyday conversations.',
    thumbnail: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80',
    modules: [
      {
        title: 'Module 1: നമസ്കാരം - Greetings & Essential Phrases',
        description: 'Foundations of Malayalam greetings, politeness, and introductions.',
        orderIndex: 0,
        lessons: [
          {
            title: '1. നമസ്കാരം (Namaskaaram) - Greetings in Malayalam',
            description: 'Learn common Malayalam greetings and politeness.',
            contentType: 'TEXT',
            durationMinutes: 10,
            orderIndex: 0,
            isFreePreview: true,
            textContent: `നമസ്കാരം! (Namaskaaram! - Greetings / Welcome)

Malayalam is the classical language spoken predominantly in Kerala and Lakshadweep.

Key Phrases:
1. നമസ്കാരം (Namaskaaram) - Hello / Greetings.
2. നന്ദി (Nandi) - Thank you.
3. വളരെ നന്ദി (Valare nandi) - Thank you very much.
4. ദയവായി (Dayavaayi) - Please.
5. ക്ഷമിക്കണം (Kshamikkaanam) - Excuse me / Sorry.
6. പോയി വരാം (Poi varaam) - Goodbye (literally: "Will go and return").

Practice:
- "നമസ്കാരം! സുഖമാണോ?" (Namaskaaram! Sukhamaano?) - Hello! Are you doing well?
- "അതെ, എനിക്ക് സുഖമാണ്, നന്ദി!" (Athe, enikku sukhamaanu, nandi!) - Yes, I am fine, thank you!`
          },
          {
            title: '2. ആമുഖം - Introducing Yourself in Malayalam',
            description: 'Learn to say your name, location, and introduce yourself.',
            contentType: 'TEXT',
            durationMinutes: 12,
            orderIndex: 1,
            isFreePreview: true,
            textContent: `ആമുഖം (Aamukham - Introduction):

1. എന്റെ പേര് ... എന്നാണ് (Ente peru ... ennaanu) - My name is ...
   Example: "എന്റെ പേര് രാഹുൽ എന്നാണ്" (Ente peru Rahul ennaanu).
2. ഞാൻ ... നിന്നാണ് വരുന്നത് (Njaan ... ninnaanu varunnathu) - I am from ...
   Example: "ഞാൻ കൊച്ചിയിൽ നിന്നാണ് വരുന്നത്" (Njaan Kochiyil ninnaanu varunnathu).
3. കണ്ടതിൽ വളരെ സന്തോഷം (Kandathil valare santhosham) - Very happy to meet you!

Pronouns:
- ഞാൻ (Njaan) = I
- നിങ്ങൾ (Ningal) = You (Polite / Plural)
- നീ (Nee) = You (Informal)
- ഞങ്ങൾ (Njangal) = We`
          }
        ]
      }
    ],
    quiz: {
      title: 'Malayalam Final Comprehensive Assessment',
      description: 'Test your understanding of Malayalam greetings and conversations. Score 70%+ to finish the course and earn your certificate!',
      passingScore: 70,
      timeLimitMinutes: 15,
      questions: [
        {
          questionText: 'What is the standard greeting in Malayalam?',
          explanation: 'നമസ്കാരം (Namaskaaram) is the standard greeting.',
          options: [
            { optionText: 'നമസ്കാരം (Namaskaaram)', isCorrect: true },
            { optionText: 'നന്ദി (Nandi)', isCorrect: false },
            { optionText: 'സുഖം (Sukham)', isCorrect: false },
            { optionText: 'വരൂ (Varoo)', isCorrect: false }
          ]
        },
        {
          questionText: 'How do you say "Thank you" in Malayalam?',
          explanation: 'നന്ദി (Nandi) means thank you.',
          options: [
            { optionText: 'നന്ദി (Nandi)', isCorrect: true },
            { optionText: 'ദയവായി (Dayavaayi)', isCorrect: false },
            { optionText: 'ശരി (Shari)', isCorrect: false },
            { optionText: 'നമസ്കാരം (Namaskaaram)', isCorrect: false }
          ]
        },
        {
          questionText: 'What does "എന്റെ പേര് ..." (Ente peru ...) mean?',
          explanation: 'It means "My name is...".',
          options: [
            { optionText: 'My name is ...', isCorrect: true },
            { optionText: 'How are you?', isCorrect: false },
            { optionText: 'Where are you going?', isCorrect: false },
            { optionText: 'Good evening', isCorrect: false }
          ]
        },
        {
          questionText: 'What is the polite/respectful form of "You" in Malayalam?',
          explanation: 'നിങ്ങൾ (Ningal) is the polite and respectful form of You.',
          options: [
            { optionText: 'നിങ്ങൾ (Ningal)', isCorrect: true },
            { optionText: 'നീ (Nee)', isCorrect: false },
            { optionText: 'ഞാൻ (Njaan)', isCorrect: false },
            { optionText: 'അവർ (Avar)', isCorrect: false }
          ]
        }
      ]
    }
  }
];

async function run() {
  console.log('Updating language tracks in database...');
  for (const track of languageTracks) {
    const course = await prisma.course.findUnique({
      where: { slug: track.slug },
      include: { modules: { include: { lessons: true } }, quizzes: true }
    });

    if (!course) {
      console.log(`Course not found for slug: ${track.slug}, skipping.`);
      continue;
    }

    // Update metadata including language
    await prisma.course.update({
      where: { id: course.id },
      data: {
        language: track.language,
        title: track.title,
        subtitle: track.subtitle,
        description: track.description,
        thumbnail: track.thumbnail,
        status: 'PUBLISHED',
        approvalStatus: 'APPROVED'
      }
    });
    console.log(`Updated course metadata & language: ${track.title} -> ${track.language}`);

    // Clean existing modules and quizzes to refresh with rich content
    for (const m of course.modules) {
      await prisma.lesson.deleteMany({ where: { moduleId: m.id } });
    }
    await prisma.module.deleteMany({ where: { courseId: course.id } });

    for (const q of course.quizzes) {
      await prisma.question.deleteMany({ where: { quizId: q.id } });
    }
    await prisma.quiz.deleteMany({ where: { courseId: course.id } });

    // Create fresh modules and lessons
    for (const mData of track.modules) {
      const createdMod = await prisma.module.create({
        data: {
          title: mData.title,
          description: mData.description,
          orderIndex: mData.orderIndex,
          courseId: course.id
        }
      });

      for (const lData of mData.lessons) {
        await prisma.lesson.create({
          data: {
            title: lData.title,
            description: lData.description,
            contentType: lData.contentType,
            durationMinutes: lData.durationMinutes,
            orderIndex: lData.orderIndex,
            isFreePreview: lData.isFreePreview,
            textContent: lData.textContent,
            moduleId: createdMod.id
          }
        });
      }
    }

    // Create final assessment quiz
    if (track.quiz) {
      const createdQuiz = await prisma.quiz.create({
        data: {
          title: track.quiz.title,
          description: track.quiz.description,
          passingScore: track.quiz.passingScore,
          timeLimitMinutes: track.quiz.timeLimitMinutes,
          courseId: course.id
        }
      });

      for (const q of track.quiz.questions) {
        const createdQ = await prisma.question.create({
          data: {
            quizId: createdQuiz.id,
            questionText: q.questionText,
            explanation: q.explanation,
            marks: 1
          }
        });

        for (const opt of q.options) {
          await prisma.quizOption.create({
            data: {
              questionId: createdQ.id,
              optionText: opt.optionText,
              isCorrect: opt.isCorrect
            }
          });
        }
      }
    }

    console.log(`Successfully configured modules, lessons & quiz for: ${track.title}`);
  }
}

run()
  .then(() => console.log('All language tracks successfully updated!'))
  .catch((e) => {
    console.error('Error updating language tracks:', e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
