const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const cleanCourseVideos = {
  'java-script': 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
  javascript: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
  python: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
  html: 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
  css: 'https://www.youtube.com/watch?v=1PnVor36_40',
  java: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
  'c++': 'https://www.youtube.com/watch?v=vLnPwxZdW4Y'
};

async function resetAndClean() {
  console.log('Resetting and cleaning database courses and lessons...');

  // Delete any courses with IDs >= 25 that were auto-seeded language courses
  const deletedExtra = await prisma.course.deleteMany({
    where: {
      id: {
        gte: 25
      }
    }
  });
  console.log(`Deleted ${deletedExtra.count} auto-seeded language courses (id >= 25).`);

  // Clean all existing courses lessons to have standard direct clean video URLs
  const courses = await prisma.course.findMany({
    include: {
      modules: {
        include: { lessons: true }
      }
    }
  });

  for (const c of courses) {
    const titleLower = c.title.toLowerCase();
    let videoUrl = 'https://www.youtube.com/watch?v=_uQrJ0TkZlc';

    for (const [k, url] of Object.entries(cleanCourseVideos)) {
      if (titleLower.includes(k)) {
        videoUrl = url;
        break;
      }
    }

    console.log(`Resetting course [${c.id}] ${c.title} -> ${videoUrl}`);

    for (const m of c.modules) {
      for (const l of m.lessons) {
        await prisma.lesson.update({
          where: { id: l.id },
          data: {
            contentType: 'VIDEO',
            contentUrl: videoUrl
          }
        });
      }
    }
  }

  console.log('Database successfully reset and cleaned!');
}

resetAndClean()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
