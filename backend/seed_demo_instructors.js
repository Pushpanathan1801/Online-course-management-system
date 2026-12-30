const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const accounts = [
    {
      name: 'Pushpanathan.SM',
      email: 'pushpanathan2007@gmail.com',
      password: 'Pushpanathan@2007',
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      bio: 'Senior Technical Instructor & Software Architect with expertise in Full Stack Development.'
    },
    {
      name: 'Pradeep',
      email: 'pradeep2006@gmail.com',
      password: 'Pradeep@2006',
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      bio: 'Expert Instructor specializing in Cloud Computing, DevOps, and Data Systems.'
    }
  ];

  for (const acc of accounts) {
    const existing = await prisma.user.findFirst({
      where: { email: acc.email }
    });

    const hashedPassword = await bcrypt.hash(acc.password, 10);

    if (existing) {
      const updated = await prisma.user.update({
        where: { id: existing.id },
        data: {
          name: acc.name,
          password: hashedPassword,
          role: 'INSTRUCTOR',
          status: 'ACTIVE',
          bio: acc.bio || existing.bio
        }
      });
      console.log(`Updated existing user: ${acc.email} (ID: ${updated.id})`);
    } else {
      const created = await prisma.user.create({
        data: {
          name: acc.name,
          email: acc.email,
          password: hashedPassword,
          role: 'INSTRUCTOR',
          status: 'ACTIVE',
          bio: acc.bio
        }
      });
      console.log(`Created new instructor: ${acc.email} (ID: ${created.id})`);
    }
  }

  const all = await prisma.user.findMany({
    where: {
      email: { in: ['pushpanathan2007@gmail.com', 'pradeep2006@gmail.com'] }
    },
    select: { id: true, name: true, email: true, role: true, status: true }
  });
  console.log('Resulting accounts:', JSON.stringify(all, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
