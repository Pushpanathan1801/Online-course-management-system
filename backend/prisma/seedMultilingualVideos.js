const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const courseVideoLibraries = {
  python: {
    en: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
    ta: 'https://www.youtube.com/watch?v=m67-bOpOoPU',
    ml: 'https://www.youtube.com/watch?v=kqtD5dpn9C8',
    hi: 'https://www.youtube.com/watch?v=gfDE2a7MKjA'
  },
  java: {
    en: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
    ta: 'https://www.youtube.com/watch?v=VHbSopb4AUE',
    ml: 'https://www.youtube.com/watch?v=c7l_yq0aHk4',
    hi: 'https://www.youtube.com/watch?v=yRpLlJmRo2w'
  },
  html: {
    en: 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
    ta: 'https://www.youtube.com/watch?v=3JglApsLz1I',
    ml: 'https://www.youtube.com/watch?v=Yf1eH_W4J4E',
    hi: 'https://www.youtube.com/watch?v=BsDoLVMnmZs'
  },
  css: {
    en: 'https://www.youtube.com/watch?v=1PnVor36_40',
    ta: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
    ml: 'https://www.youtube.com/watch?v=jV8vK69VqN4',
    hi: 'https://www.youtube.com/watch?v=Edsxf_NBFrw'
  },
  'java-script': {
    en: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
    ta: 'https://www.youtube.com/watch?v=PoRJizFvM7s',
    ml: 'https://www.youtube.com/watch?v=4dha6_Z65s8',
    hi: 'https://www.youtube.com/watch?v=hKB-YGF14SY'
  },
  'c++': {
    en: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
    ta: 'https://www.youtube.com/watch?v=j8nAHeVKL08',
    ml: 'https://www.youtube.com/watch?v=iP1a_Ym9_Qo',
    hi: 'https://www.youtube.com/watch?v=z9bZufPHFLU'
  }
};

async function run() {
  console.log('Ensuring contentUrl column is TEXT...');
  try {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS=0');
    await prisma.$executeRawUnsafe('ALTER TABLE lessons MODIFY contentUrl TEXT');
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS=1');
    console.log('contentUrl is now TEXT');
  } catch (e) {
    console.log('Alter table note:', e.message);
  }

  console.log('Seeding multi-language video URLs for technical courses...');

  const courses = await prisma.course.findMany({
    include: { modules: { include: { lessons: true } } }
  });

  for (const course of courses) {
    const titleKey = course.title.toLowerCase().trim();
    let matchedLibrary = null;

    for (const [key, langMap] of Object.entries(courseVideoLibraries)) {
      if (titleKey.includes(key)) {
        matchedLibrary = langMap;
        break;
      }
    }

    if (matchedLibrary) {
      console.log(`Updating multi-language videos for: ${course.title}`);
      const jsonContentUrl = JSON.stringify(matchedLibrary);

      for (const m of course.modules) {
        for (const l of m.lessons) {
          await prisma.lesson.update({
            where: { id: l.id },
            data: {
              contentType: 'VIDEO',
              contentUrl: jsonContentUrl
            }
          });
        }
      }
    }
  }

  console.log('Multi-language video URLs successfully seeded in database!');
}

run()
  .catch((e) => {
    console.error('Error seeding multilingual videos:', e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
