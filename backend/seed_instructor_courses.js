const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const pInst = await prisma.user.findFirst({ where: { email: 'pushpanathan2007@gmail.com' } });
  const pradeepInst = await prisma.user.findFirst({ where: { email: 'pradeep2006@gmail.com' } });

  console.log('Pushpanathan.SM:', pInst ? { id: pInst.id, email: pInst.email, name: pInst.name } : 'None');
  console.log('Pradeep:', pradeepInst ? { id: pradeepInst.id, email: pradeepInst.email, name: pradeepInst.name } : 'None');

  if (pInst && pradeepInst) {
    const pCourses = await prisma.course.findMany({ where: { instructorId: pInst.id } });
    const pradeepCourses = await prisma.course.findMany({ where: { instructorId: pradeepInst.id } });
    console.log(`Pushpanathan courses count: ${pCourses.length}`);
    console.log(`Pradeep courses count: ${pradeepCourses.length}`);

    // If Pushpanathan has no courses, create one for him
    if (pCourses.length === 0) {
      await prisma.course.create({
        data: {
          title: 'Full Stack Web Architecture & React Masterclass',
          slug: 'full-stack-web-architecture-' + Date.now(),
          subtitle: 'Comprehensive guide to building modern, scalable web applications',
          description: 'Master frontend and backend architecture with industry best practices, state management, and robust API development.',
          level: 'ADVANCED',
          category: {
            connect: { id: 1 } // Web Development
          },
          price: 89.99,
          thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
          status: 'PUBLISHED',
          instructor: {
            connect: { id: pInst.id }
          },
          modules: {
            create: [
              {
                title: 'Module 1: Modern Full Stack Systems',
                orderIndex: 1,
                lessons: {
                  create: [
                    {
                      title: 'Architecting Scalable Applications',
                      description: 'Overview of system design, state management, and APIs.',
                      textContent: 'Welcome to Advanced Web Architecture taught by Pushpanathan.SM.',
                      durationMinutes: 35,
                      orderIndex: 1,
                      isFreePreview: true
                    }
                  ]
                }
              }
            ]
          }
        }
      });
      console.log('Created distinct course for Pushpanathan.SM');
    }

    // If Pradeep has no courses, create one for him
    if (pradeepCourses.length === 0) {
      await prisma.course.create({
        data: {
          title: 'Cloud Infrastructure & DevOps Mastery',
          slug: 'cloud-infrastructure-devops-' + Date.now(),
          subtitle: 'Hands-on journey through Kubernetes, Docker, CI/CD, and AWS',
          description: 'Deploy resilient containerized workloads, orchestrate cloud services, and automate delivery pipelines.',
          level: 'INTERMEDIATE',
          category: {
            connect: { id: 4 } // Cloud Computing
          },
          price: 79.99,
          thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
          status: 'PUBLISHED',
          instructor: {
            connect: { id: pradeepInst.id }
          },
          modules: {
            create: [
              {
                title: 'Module 1: Container Orchestration Essentials',
                orderIndex: 1,
                lessons: {
                  create: [
                    {
                      title: 'Introduction to Kubernetes Pods & Nodes',
                      description: 'Fundamentals of cluster management and container orchestration.',
                      textContent: 'Welcome to Cloud Infrastructure & DevOps taught by Pradeep.',
                      durationMinutes: 40,
                      orderIndex: 1,
                      isFreePreview: true
                    }
                  ]
                }
              }
            ]
          }
        }
      });
      console.log('Created distinct course for Pradeep');
    }
  }

  const pCoursesAfter = await prisma.course.findMany({ where: { instructorId: pInst.id } });
  const pradeepCoursesAfter = await prisma.course.findMany({ where: { instructorId: pradeepInst.id } });
  console.log('Pushpanathan courses:', pCoursesAfter.map(c => ({ id: c.id, title: c.title, instructorId: c.instructorId })));
  console.log('Pradeep courses:', pradeepCoursesAfter.map(c => ({ id: c.id, title: c.title, instructorId: c.instructorId })));
}

check()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
