const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const categories = await prisma.category.findMany();
  console.log('Categories:', JSON.stringify(categories, null, 2));

  const courses = await prisma.course.findMany({
    include: {
      category: true,
      modules: {
        include: { lessons: true }
      }
    }
  });
  console.log('Total courses:', courses.length);
  for (const c of courses) {
    console.log(`Course #${c.id}: "${c.title}" | Lang: ${c.language} | Cat: ${c.category?.name} (${c.category?.slug})`);
    for (const m of c.modules) {
      console.log(`  Module: ${m.title}`);
      for (const l of m.lessons) {
        console.log(`    Lesson #${l.id}: ${l.title} [${l.contentType}] => ${l.contentUrl?.substring(0, 60)}...`);
      }
    }
  }
}

main().finally(() => prisma.$disconnect());
