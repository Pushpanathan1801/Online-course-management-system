const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const languages = [
  {
    name: 'Tamil', slug: 'tamil-for-beginners', flag: 'தமிழ்', greeting: 'வணக்கம்! எப்படி இருக்கிறீர்கள்? (Vanakkam! Eppadi irukkireergal?)',
    words: 'வணக்கம் (Vanakkam) means hello. நன்றி (Nandri) means thank you. தயவு செய்து (Thayavu seithu) means please.',
    practice: 'Introduce yourself: என் பெயர் ___ (En peyar ___) means “My name is ___.” நான் நலமாக இருக்கிறேன் (Naan nalamaaga irukkiren) means “I am fine.”',
    outcomes: ['Greet people and introduce yourself in Tamil', 'Read common Tamil words with transliteration', 'Practice useful everyday phrases']
  },
  {
    name: 'English', slug: 'english-for-beginners', flag: '🇬🇧', greeting: 'Hello! How are you?',
    words: 'Hello is a greeting. Thank you shows gratitude. Please is a polite request.',
    practice: 'Introduce yourself: “My name is ___.” “I am from ___.” “Nice to meet you.”',
    outcomes: ['Use everyday English greetings', 'Introduce yourself with confidence', 'Practice polite phrases and simple conversations']
  },
  {
    name: 'Hindi', slug: 'hindi-for-beginners', flag: 'हिन्दी', greeting: 'नमस्ते! आप कैसे हैं? (Namaste! Aap kaise hain?)',
    words: 'नमस्ते (Namaste) means hello. धन्यवाद (Dhanyavaad) means thank you. कृपया (Kripya) means please.',
    practice: 'Introduce yourself: मेरा नाम ___ है (Mera naam ___ hai) means “My name is ___.” मैं ठीक हूँ (Main theek hoon) means “I am fine.”',
    outcomes: ['Greet people and introduce yourself in Hindi', 'Read common Hindi words with transliteration', 'Practice useful everyday phrases']
  },
  {
    name: 'Malayalam', slug: 'malayalam-for-beginners', flag: 'മലയാളം', greeting: 'നമസ്കാരം! സുഖമാണോ? (Namaskaaram! Sukhamaano?)',
    words: 'നമസ്കാരം (Namaskaaram) means hello. നന്ദി (Nandi) means thank you. ദയവായി (Dayavaayi) means please.',
    practice: 'Introduce yourself: എന്റെ പേര് ___ (Ente peru ___) means “My name is ___.” എനിക്ക് സുഖമാണ് (Enikku sukhamaanu) means “I am fine.”',
    outcomes: ['Greet people and introduce yourself in Malayalam', 'Read common Malayalam words with transliteration', 'Practice useful everyday phrases']
  }
];

async function main() {
  // Retire the earlier sample tracks without deleting courses or student progress.
  await prisma.course.updateMany({
    where: { slug: { in: ['spanish-for-beginners', 'french-for-beginners', 'japanese-for-beginners'] } },
    data: { status: 'ARCHIVED' }
  });
  const category = await prisma.category.upsert({
    where: { slug: 'language-learning' },
    update: { name: 'Language Learning', icon: 'Translate', description: 'Build practical speaking, listening, reading, and writing skills in languages from around the world.' },
    create: { name: 'Language Learning', slug: 'language-learning', icon: 'Translate', description: 'Build practical speaking, listening, reading, and writing skills in languages from around the world.' }
  });
  const instructor = await prisma.user.findFirst({ where: { role: 'INSTRUCTOR', status: 'ACTIVE' }, orderBy: { id: 'asc' } });
  if (!instructor) throw new Error('Create an active instructor before adding language courses.');

  for (const language of languages) {
    const exists = await prisma.course.findUnique({ where: { slug: language.slug } });
    if (exists) {
      console.log(`Keeping existing course: ${exists.title}`);
      continue;
    }
    await prisma.course.create({
      data: {
        title: `${language.name} for Beginners`,
        slug: language.slug,
        subtitle: `Start speaking ${language.name} with friendly, practical lessons.`,
        description: `A step-by-step introduction to ${language.name}. Learn greetings, useful everyday vocabulary, pronunciation, and simple conversations at your own pace.`,
        thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
        price: 0,
        isFree: true,
        level: 'BEGINNER',
        durationHours: 2,
        language: 'English',
        status: 'PUBLISHED',
        approvalStatus: 'APPROVED',
        categoryId: category.id,
        instructorId: instructor.id,
        learningOutcomes: JSON.stringify(language.outcomes),
        requirements: JSON.stringify(['No prior experience needed', 'A few minutes to practice each lesson']),
        modules: {
          create: [
            {
              title: `Module 1: Your first ${language.name} words`,
              description: 'Learn greetings and the phrases you will use right away.',
              orderIndex: 0,
              lessons: {
                create: [{
                  title: `${language.flag} Say hello`,
                  description: 'Start with a greeting and a friendly introduction.',
                  contentType: 'TEXT',
                  durationMinutes: 10,
                  isFreePreview: true,
                  orderIndex: 0,
                  textContent: `${language.greeting}\n\n${language.words}`
                }]
              }
            },
            {
              title: 'Module 2: A simple conversation',
              description: 'Put your new words together in a short introduction.',
              orderIndex: 1,
              lessons: {
                create: [{
                  title: 'Introduce yourself',
                  description: 'Practice sharing your name and where you are from.',
                  contentType: 'TEXT',
                  durationMinutes: 12,
                  isFreePreview: false,
                  orderIndex: 0,
                  textContent: `${language.practice}\n\nRead the example aloud, then fill in the blanks with your own details. Mark this lesson complete when you are ready to continue.`
                }]
              }
            }
          ]
        }
      }
    });
    console.log(`Added course: ${language.name} for Beginners`);
  }
}

main()
  .catch((error) => {
    console.error('Could not add language courses:', error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
