const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('--- Cleaning existing data ---');
  // Order matters due to foreign key constraints
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.courseReview.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.assignmentSubmission.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.quizOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log('--- Creating Users ---');
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const instructorPassword = await bcrypt.hash('Instructor@123', 10);
  const studentPassword = await bcrypt.hash('Student@123', 10);

  // Admin
  const admin = await prisma.user.create({
    data: {
      name: 'System Administrator',
      email: 'admin@example.com',
      phone: '+1 555-0100',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
      headline: 'Platform Operations Director',
      bio: 'Administrator overseeing course quality, instructors, payments, and student success.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    }
  });

  // 5 Instructors
  const instructorsData = [
    {
      name: 'Dr. Sarah Jenkins',
      email: 'instructor1@example.com',
      phone: '+1 555-0111',
      password: instructorPassword,
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      headline: 'Senior Full Stack Architect & Tech Educator',
      bio: 'Ex-Google engineer with 12+ years of experience in modern JavaScript, React, and Node.js architectures.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Prof. David Chen',
      email: 'instructor2@example.com',
      phone: '+1 555-0112',
      password: instructorPassword,
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      headline: 'Principal Data Scientist & AI Researcher',
      bio: 'Ph.D. in Computer Science with focus on Deep Learning, PyTorch, and large scale data intelligence.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Elena Rostova',
      email: 'instructor3@example.com',
      phone: '+1 555-0113',
      password: instructorPassword,
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      headline: 'Cybersecurity Analyst & Certified Ethical Hacker',
      bio: 'Security researcher specializing in threat modeling, penetration testing, and zero-trust cloud security.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Marcus Vance',
      email: 'instructor4@example.com',
      phone: '+1 555-0114',
      password: instructorPassword,
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      headline: 'Cloud Solutions Architect (AWS / Azure / GCP)',
      bio: 'Helped scale infrastructure for top Fortune 500 companies with Kubernetes and Terraform.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Aria Montgomery',
      email: 'instructor5@example.com',
      phone: '+1 555-0115',
      password: instructorPassword,
      role: 'INSTRUCTOR',
      status: 'ACTIVE',
      headline: 'Lead Product Designer & Design Systems Guru',
      bio: 'Award-winning UX/UI design lead passionate about user psychology, Figma, and accessible web systems.',
      avatar: 'https://images.unsplash.com/photo-1534751516642-a171ed28fa23?w=150&auto=format&fit=crop&q=80'
    }
  ];

  const instructors = [];
  for (const inst of instructorsData) {
    instructors.push(await prisma.user.create({ data: inst }));
  }

  // 10 Students
  const studentsData = [
    { name: 'Alex Johnson', email: 'student1@example.com', phone: '+1 555-0201', headline: 'Aspiring Web Developer' },
    { name: 'Emily Watson', email: 'student2@example.com', phone: '+1 555-0202', headline: 'Computer Science Major' },
    { name: 'Michael Brown', email: 'student3@example.com', phone: '+1 555-0203', headline: 'Junior Software Engineer' },
    { name: 'Sophia Martinez', email: 'student4@example.com', phone: '+1 555-0204', headline: 'Data Enthusiast' },
    { name: 'James Wilson', email: 'student5@example.com', phone: '+1 555-0205', headline: 'Self-taught Coder' },
    { name: 'Olivia Taylor', email: 'student6@example.com', phone: '+1 555-0206', headline: 'UX Design Student' },
    { name: 'Daniel Anderson', email: 'student7@example.com', phone: '+1 555-0207', headline: 'DevOps Beginner' },
    { name: 'Ava Thomas', email: 'student8@example.com', phone: '+1 555-0208', headline: 'AI Explorer' },
    { name: 'William Jackson', email: 'student9@example.com', phone: '+1 555-0209', headline: 'Backend Apprentice' },
    { name: 'Mia White', email: 'student10@example.com', phone: '+1 555-0210', headline: 'Full Stack Learner' }
  ];

  const students = [];
  for (const std of studentsData) {
    students.push(
      await prisma.user.create({
        data: {
          name: std.name,
          email: std.email,
          phone: std.phone,
          password: studentPassword,
          role: 'STUDENT',
          status: 'ACTIVE',
          headline: std.headline,
          bio: `Passionate learner taking courses on the Online Course Management System to advance technical career goals.`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(std.name)}`
        }
      })
    );
  }

  console.log('--- Creating Categories ---');
  const categoriesData = [
    { name: 'Web Development', slug: 'web-development', icon: 'Code', description: 'Master front-end, back-end, full-stack frameworks, APIs, and modern web architectures.' },
    { name: 'Data Science & AI', slug: 'data-science-ai', icon: 'SmartToy', description: 'Explore Python, machine learning models, neural networks, data engineering, and analytics.' },
    { name: 'Cyber Security', slug: 'cyber-security', icon: 'Security', description: 'Learn ethical hacking, penetration testing, defensive network security, and compliance.' },
    { name: 'Cloud Computing', slug: 'cloud-computing', icon: 'Cloud', description: 'Deploy, scale, and manage containerized systems on AWS, Microsoft Azure, and Google Cloud.' },
    { name: 'UI/UX Design', slug: 'ui-ux-design', icon: 'Palette', description: 'Design delightful digital products, wireframes, user journeys, and responsive Figma prototypes.' },
    { name: 'Language Learning', slug: 'language-learning', icon: 'Translate', description: 'Build practical speaking, listening, reading, and writing skills in languages from around the world.' }
  ];

  const categories = [];
  for (const cat of categoriesData) {
    categories.push(await prisma.category.create({ data: cat }));
  }

  console.log('--- Creating 10 Courses with Modules & Lessons ---');
  const coursesData = [
    {
      title: 'Full Stack Web Development with React & Node',
      slug: 'full-stack-web-development-react-node',
      subtitle: 'Build production-ready web apps from scratch using modern React, Node.js, Express, and databases.',
      description: 'An exhaustive masterclass taking you from foundational HTML5/CSS3/JavaScript to advanced microservices, REST APIs, state management, authentication, and cloud deployment.',
      thumbnail: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&auto=format&fit=crop&q=80',
      price: 89.99,
      isFree: false,
      level: 'BEGINNER',
      durationHours: 32.5,
      categoryId: categories[0].id,
      instructorId: instructors[0].id,
      learningOutcomes: JSON.stringify([
        'Build complete, reactive web applications using React 18+ and Node.js',
        'Design secure RESTful APIs with JWT authentication and RBAC',
        'Implement relational databases and ORMs with Prisma and MySQL',
        'Deploy applications with Docker, Nginx, and cloud platforms'
      ]),
      requirements: JSON.stringify([
        'Basic understanding of programming fundamentals',
        'A computer with Windows, Mac, or Linux and internet access',
        'No prior web development experience required'
      ]),
      modules: [
        {
          title: 'Module 1: Modern JavaScript & Frontend Essentials',
          description: 'Deep dive into ES6+, asynchronous programming, and DOM manipulation.',
          lessons: [
            {
              title: 'Introduction to Modern Web Architecture',
              description: 'Understanding client-server communication, HTTP/HTTPS, and rendering paradigms.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 15,
              isFreePreview: true,
              textContent: 'Web architecture consists of clients (browsers), servers, and databases communicating via standard protocols like HTTP/HTTPS.'
            },
            {
              title: 'ES6+ Syntax, Promises & Async/Await',
              description: 'Master destructing, arrow functions, promises, and async flow control.',
              contentType: 'TEXT',
              durationMinutes: 20,
              isFreePreview: false,
              textContent: 'Async/await provides a clean, synchronous-looking syntax for writing asynchronous code in JavaScript without callback hell.'
            },
            {
              title: 'Frontend Resource Guide & Cheat Sheet',
              description: 'Comprehensive PDF reference for DOM methods and modern JS syntax.',
              contentType: 'PDF',
              contentUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
              durationMinutes: 10,
              isFreePreview: false,
              textContent: 'Download and review the attached PDF cheat sheet for quick reference during upcoming coding labs.'
            }
          ]
        },
        {
          title: 'Module 2: Building Interactive UIs with React',
          description: 'Component architecture, Hooks, State management, and Material UI integration.',
          lessons: [
            {
              title: 'React Fundamentals: JSX, Props & State',
              description: 'Create reusable components and manage local component state with useState.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 25,
              isFreePreview: true,
              textContent: 'React is a component-driven declarative library. Everything in React revolves around components that receive props and manage state.'
            },
            {
              title: 'Mastering React Hooks (useEffect, useMemo, useCallback)',
              description: 'Lifecycle handling and performance optimizations with built-in React hooks.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 30,
              isFreePreview: false,
              textContent: 'Hooks allow functional components to hook into React state and lifecycle events cleanly.'
            }
          ]
        },
        {
          title: 'Module 3: Backend REST APIs with Express & Prisma',
          description: 'Constructing robust server endpoints, database schemas, and JWT protection.',
          lessons: [
            {
              title: 'Building Express.js Server and Routing',
              description: 'Set up Express middleware, routing controllers, and error handling.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 28,
              isFreePreview: false,
              textContent: 'Express.js is a minimal and flexible Node.js web application framework providing a robust set of features for web and mobile APIs.'
            },
            {
              title: 'Database Modeling with Prisma ORM & MySQL',
              description: 'Schema modeling, relationships, migrations, and automated query generation.',
              contentType: 'TEXT',
              durationMinutes: 22,
              isFreePreview: false,
              textContent: 'Prisma provides type-safe database queries, auto-generated migrations, and intuitive schema declarations.'
            }
          ]
        }
      ]
    },
    {
      title: 'Python Programming: From Beginner to Pro',
      slug: 'python-programming-beginner-to-pro',
      subtitle: 'Master the most versatile programming language with hands-on projects and data structures.',
      description: 'Learn Python syntax, OOP, error handling, file I/O, web scraping, and automation scripts.',
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&auto=format&fit=crop&q=80',
      price: 49.99,
      isFree: false,
      level: 'BEGINNER',
      durationHours: 24.0,
      categoryId: categories[1].id,
      instructorId: instructors[1].id,
      learningOutcomes: JSON.stringify([
        'Write clean, idiomatic, PEP8-compliant Python code',
        'Apply Object-Oriented Programming (OOP) concepts effectively',
        'Work with files, JSON, APIs, and databases',
        'Automate everyday tasks using Python scripts'
      ]),
      requirements: JSON.stringify([
        'No programming experience needed',
        'Any computer running Windows, macOS, or Linux'
      ]),
      modules: [
        {
          title: 'Module 1: Python Basics & Control Structures',
          description: 'Variables, data types, conditionals, and loops.',
          lessons: [
            {
              title: 'Variables, Types, and Mathematical Operations',
              description: 'Getting started with integers, floats, strings, and operators.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 18,
              isFreePreview: true,
              textContent: 'Python is a high-level interpreted programming language renowned for its readability and simplicity.'
            },
            {
              title: 'Conditionals and Loop Constructs',
              description: 'Master if-elif-else statements, for loops, and while loops.',
              contentType: 'TEXT',
              durationMinutes: 20,
              isFreePreview: false,
              textContent: 'Learn how to control the flow of execution using loops, break, and continue statements.'
            }
          ]
        },
        {
          title: 'Module 2: Data Structures & OOP in Python',
          description: 'Lists, dictionaries, tuples, sets, and object-oriented design.',
          lessons: [
            {
              title: 'Lists, Dictionaries, and Sets Deep Dive',
              description: 'Efficient manipulation of built-in Python data collections.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 25,
              isFreePreview: false,
              textContent: 'Python collections offer powerful methods like comprehensions, slicing, and dictionary lookups.'
            },
            {
              title: 'Object-Oriented Programming with Classes and Methods',
              description: 'Encapsulation, inheritance, polymorphism, and dunder methods.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 30,
              isFreePreview: false,
              textContent: 'Define classes, initialize attributes with __init__, and implement class and static methods.'
            }
          ]
        }
      ]
    },
    {
      title: 'Java Programming & Enterprise Backend',
      slug: 'java-programming-enterprise-backend',
      subtitle: 'Build robust, scalable software systems using Java, Spring Boot, and design patterns.',
      description: 'Comprehensive guide to Java SE and enterprise development with Spring Boot, JPA, and unit testing.',
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
      price: 79.99,
      isFree: false,
      level: 'INTERMEDIATE',
      durationHours: 35.0,
      categoryId: categories[0].id,
      instructorId: instructors[0].id,
      learningOutcomes: JSON.stringify([
        'Master core Java language features and memory management',
        'Implement enterprise design patterns: Singleton, Factory, Repository',
        'Build RESTful services with Spring Boot and Spring Data JPA',
        'Write automated unit and integration tests with JUnit and Mockito'
      ]),
      requirements: JSON.stringify([
        'Familiarity with basic programming logic',
        'Java JDK 17+ installed on your machine'
      ]),
      modules: [
        {
          title: 'Module 1: Core Java & JVM Architecture',
          description: 'Memory models, garbage collection, and language syntax.',
          lessons: [
            {
              title: 'JVM, JRE, and JDK: How Java Executes',
              description: 'Understanding compilation to bytecode and execution in the JVM.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 22,
              isFreePreview: true,
              textContent: 'Java runs on the principle of Write Once, Run Anywhere thanks to the Java Virtual Machine.'
            },
            {
              title: 'Generics and Collections Framework',
              description: 'ArrayList, HashMap, LinkedList, and type safety.',
              contentType: 'TEXT',
              durationMinutes: 25,
              isFreePreview: false,
              textContent: 'Generics add stability to your code by making bugs detectable at compile time.'
            }
          ]
        }
      ]
    },
    {
      title: 'Data Science & Machine Learning with Python',
      slug: 'data-science-machine-learning-python',
      subtitle: 'Harness NumPy, Pandas, Scikit-Learn, and Matplotlib to solve real predictive challenges.',
      description: 'End-to-end data science boot camp covering data wrangling, exploratory data analysis, regression, classification, and model evaluation.',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
      price: 99.99,
      isFree: false,
      level: 'INTERMEDIATE',
      durationHours: 40.0,
      categoryId: categories[1].id,
      instructorId: instructors[1].id,
      learningOutcomes: JSON.stringify([
        'Clean, transform, and analyze datasets with Pandas and NumPy',
        'Create rich statistical data visualizations with Seaborn and Matplotlib',
        'Train supervised and unsupervised machine learning models',
        'Evaluate models using precision, recall, ROC-AUC, and cross-validation'
      ]),
      requirements: JSON.stringify([
        'Basic Python syntax knowledge',
        'High school mathematics (basic linear algebra and statistics)'
      ]),
      modules: [
        {
          title: 'Module 1: Data Wrangling with Pandas & NumPy',
          description: 'Vectorized operations, data cleaning, and aggregation.',
          lessons: [
            {
              title: 'NumPy Arrays and Numerical Operations',
              description: 'Multidimensional array math and broadcasting.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 20,
              isFreePreview: true,
              textContent: 'NumPy is the fundamental package for scientific computing with Python.'
            },
            {
              title: 'Pandas DataFrames: Cleaning & Reshaping Data',
              description: 'Handling missing values, grouping, and merging datasets.',
              contentType: 'TEXT',
              durationMinutes: 25,
              isFreePreview: false,
              textContent: 'Master the core Pandas functions: groupby, pivot_table, merge, and apply.'
            }
          ]
        },
        {
          title: 'Module 2: Supervised Machine Learning Algorithms',
          description: 'Linear regression, logistic regression, decision trees, and random forests.',
          lessons: [
            {
              title: 'Linear & Logistic Regression Explained',
              description: 'Mathematical intuition and hands-on Scikit-Learn implementation.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 35,
              isFreePreview: false,
              textContent: 'Understand cost functions, gradient descent, and probability odds ratios.'
            }
          ]
        }
      ]
    },
    {
      title: 'Database Management Systems & SQL Mastery',
      slug: 'database-management-systems-sql-mastery',
      subtitle: 'Design relational schemas, optimize complex SQL queries, and master transactions.',
      description: 'Master relational database theory, normalization (1NF to 3NF/BCNF), indexing, stored procedures, transactions, and ACID principles using MySQL.',
      thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80',
      price: 39.99,
      isFree: false,
      level: 'BEGINNER',
      durationHours: 18.0,
      categoryId: categories[0].id,
      instructorId: instructors[0].id,
      learningOutcomes: JSON.stringify([
        'Write complex SQL queries with joins, subqueries, and window functions',
        'Normalize database schemas to eliminate redundancy and prevent anomalies',
        'Optimize slow queries using indexes and query execution plans',
        'Understand transactions, locking mechanisms, and ACID properties'
      ]),
      requirements: JSON.stringify([
        'No previous database experience required'
      ]),
      modules: [
        {
          title: 'Module 1: Relational Modeling and SQL Basics',
          description: 'Tables, keys, constraints, and standard DDL/DML statements.',
          lessons: [
            {
              title: 'Introduction to Relational Databases & Schema Design',
              description: 'Entities, attributes, primary keys, and foreign keys.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 20,
              isFreePreview: true,
              textContent: 'Relational databases store data in tables composed of columns and rows, linked by relationships.'
            },
            {
              title: 'Mastering SQL Joins: Inner, Left, Right, and Full',
              description: 'Combining records from multiple tables with visual demonstrations.',
              contentType: 'TEXT',
              durationMinutes: 22,
              isFreePreview: false,
              textContent: 'Joins allow you to retrieve related data across multiple normalized tables efficiently.'
            }
          ]
        }
      ]
    },
    {
      title: 'UI/UX Design Masterclass: Figma to Product',
      slug: 'ui-ux-design-masterclass-figma-to-product',
      subtitle: 'Create modern, intuitive user interfaces and design systems that users love.',
      description: 'Master design thinking, wireframing, typography, color theory, component libraries, and interactive prototyping in Figma.',
      thumbnail: 'https://images.unsplash.com/photo-1581291518655-9523c932deda?w=800&auto=format&fit=crop&q=80',
      price: 59.99,
      isFree: false,
      level: 'BEGINNER',
      durationHours: 20.0,
      categoryId: categories[4].id,
      instructorId: instructors[4].id,
      learningOutcomes: JSON.stringify([
        'Conduct effective user research and usability testing',
        'Design responsive layouts using auto-layout and Figma components',
        'Create scalable design systems with tokens, variants, and styles',
        'Hand off pixel-perfect specifications to frontend developers'
      ]),
      requirements: JSON.stringify([
        'A free Figma account and internet connection',
        'Passion for creative problem solving'
      ]),
      modules: [
        {
          title: 'Module 1: Design Principles & Figma Essentials',
          description: 'Visual hierarchy, grids, typography, and Figma workspace.',
          lessons: [
            {
              title: 'Visual Hierarchy, Spacing, and Typography',
              description: 'The fundamentals of high-converting, readable UI layouts.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 24,
              isFreePreview: true,
              textContent: 'Hierarchy guides the human eye across a screen smoothly and intuitively.'
            },
            {
              title: 'Auto Layout and Responsive Components in Figma',
              description: 'Build flexible UI elements that adjust automatically to content size.',
              contentType: 'TEXT',
              durationMinutes: 20,
              isFreePreview: false,
              textContent: 'Auto Layout transforms static rectangles into dynamic components that behave like HTML Flexbox.'
            }
          ]
        }
      ]
    },
    {
      title: 'Cloud Computing & DevOps with AWS & Docker',
      slug: 'cloud-computing-devops-aws-docker',
      subtitle: 'Deploy scalable, resilient cloud applications using Docker, ECS, S3, and CI/CD pipelines.',
      description: 'Learn Amazon Web Services architecture, containerization with Docker, infrastructure as code, and continuous deployment.',
      thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
      price: 94.99,
      isFree: false,
      level: 'ADVANCED',
      durationHours: 28.0,
      categoryId: categories[3].id,
      instructorId: instructors[3].id,
      learningOutcomes: JSON.stringify([
        'Containerize multi-tier web applications with Docker and Docker Compose',
        'Architect secure AWS VPCs, EC2 instances, and RDS databases',
        'Automate testing and deployment with GitHub Actions CI/CD',
        'Monitor cloud workloads with CloudWatch and Prometheus'
      ]),
      requirements: JSON.stringify([
        'Basic Linux command line experience',
        'Understanding of web servers and networking basics'
      ]),
      modules: [
        {
          title: 'Module 1: Containerization with Docker',
          description: 'Images, containers, Dockerfile best practices, and networking.',
          lessons: [
            {
              title: 'Docker Architecture and Container Lifecycle',
              description: 'Why containers revolutionized software distribution.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 22,
              isFreePreview: true,
              textContent: 'Containers package application code with its runtime dependencies into a lightweight, portable unit.'
            }
          ]
        }
      ]
    },
    {
      title: 'Cyber Security & Ethical Hacking Essentials',
      slug: 'cyber-security-ethical-hacking-essentials',
      subtitle: 'Protect modern networks, uncover vulnerabilities, and master offensive/defensive security.',
      description: 'Learn ethical hacking methodologies, network sniffing with Wireshark, web app exploitation (OWASP Top 10), and hardening.',
      thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
      price: 84.99,
      isFree: false,
      level: 'INTERMEDIATE',
      durationHours: 26.0,
      categoryId: categories[2].id,
      instructorId: instructors[2].id,
      learningOutcomes: JSON.stringify([
        'Understand offensive tactics and defensive countermeasures',
        'Detect and prevent OWASP Top 10 web vulnerabilities (SQLi, XSS, CSRF)',
        'Analyze network packets and protocol traffic using Wireshark',
        'Implement zero-trust identity and cryptographic standards'
      ]),
      requirements: JSON.stringify([
        'Fundamental understanding of computer networks (IP, TCP/UDP, DNS)',
        'A computer capable of running virtual machines'
      ]),
      modules: [
        {
          title: 'Module 1: Networking Fundamentals & Reconnaissance',
          description: 'Scanning, port enumeration, and footprinting.',
          lessons: [
            {
              title: 'Network Protocols & Threat Landscape Overview',
              description: 'Understanding attack vectors and perimeter security.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 25,
              isFreePreview: true,
              textContent: 'Security starts with thorough reconnaissance and understanding the attack surface.'
            }
          ]
        }
      ]
    },
    {
      title: 'Artificial Intelligence & Deep Learning Fundamentals',
      slug: 'artificial-intelligence-deep-learning-fundamentals',
      subtitle: 'Build neural networks, computer vision, and NLP models with PyTorch.',
      description: 'Demystify deep learning, convolutional neural networks (CNN), transformers, and generative AI with hands-on labs.',
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
      price: 109.99,
      isFree: false,
      level: 'ADVANCED',
      durationHours: 36.0,
      categoryId: categories[1].id,
      instructorId: instructors[1].id,
      learningOutcomes: JSON.stringify([
        'Build and train custom neural networks in PyTorch',
        'Implement Computer Vision models for object detection and classification',
        'Fine-tune Transformer architectures for natural language understanding',
        'Deploy AI models as microservices via FastAPI'
      ]),
      requirements: JSON.stringify([
        'Proficiency in Python programming',
        'Solid foundation in linear algebra and calculus'
      ]),
      modules: [
        {
          title: 'Module 1: Neural Networks Foundations',
          description: 'Perceptrons, activation functions, backpropagation, and loss functions.',
          lessons: [
            {
              title: 'The Mathematics of Neural Networks',
              description: 'Matrix multiplication, forward pass, and gradient backprop.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 30,
              isFreePreview: true,
              textContent: 'Neural networks learn weights and biases that minimize loss through iterative gradient descent.'
            }
          ]
        }
      ]
    },
    {
      title: 'Free Introductory Guide to Coding & Digital Skills',
      slug: 'free-introductory-guide-coding-digital-skills',
      subtitle: 'Start your journey into technology today with zero cost and beginner-friendly lessons.',
      description: 'A 100% free course designed to teach absolute beginners how computers work, the basics of coding, and tech career paths.',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      price: 0.00,
      isFree: true,
      level: 'BEGINNER',
      durationHours: 6.0,
      categoryId: categories[0].id,
      instructorId: instructors[0].id,
      learningOutcomes: JSON.stringify([
        'Understand computer architecture and the internet',
        'Write your very first lines of code in HTML, CSS, and JS',
        'Choose the right career path in software development, data, or design'
      ]),
      requirements: JSON.stringify([
        'No prior experience necessary',
        'Curiosity and enthusiasm to learn'
      ]),
      modules: [
        {
          title: 'Module 1: Your First Steps into Coding',
          description: 'An approachable entry point into coding logic.',
          lessons: [
            {
              title: 'Welcome to the World of Code',
              description: 'Why learning to code empowers your future.',
              contentType: 'VIDEO',
              contentUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
              durationMinutes: 12,
              isFreePreview: true,
              textContent: 'Welcome! Coding is simply writing instructions that a computer can execute to solve human problems.'
            },
            {
              title: 'Building Your Very First Web Page',
              description: 'Create a simple webpage with headers, paragraphs, and links.',
              contentType: 'TEXT',
              durationMinutes: 15,
              isFreePreview: true,
              textContent: 'HTML tags give structure to your content. Try creating index.html with a heading and a paragraph.'
            }
          ]
        }
      ]
    },
    ...[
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
    ].map((language) => ({
      title: `${language.name} for Beginners`,
      slug: language.slug,
      subtitle: `Start speaking ${language.name} with friendly, practical lessons.`,
      description: `A step-by-step introduction to ${language.name}. Learn greetings, useful everyday vocabulary, pronunciation, and simple conversations at your own pace.`,
      thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
      price: 0,
      isFree: true,
      level: 'BEGINNER',
      durationHours: 2,
      categoryId: categories[5].id,
      instructorId: instructors[0].id,
      language: 'English',
      learningOutcomes: JSON.stringify(language.outcomes),
      requirements: JSON.stringify(['No prior experience needed', 'A few minutes to practice each lesson']),
      modules: [
        {
          title: `Module 1: Your first ${language.name} words`,
          description: 'Learn greetings and the phrases you will use right away.',
          lessons: [
            {
              title: `${language.flag} Say hello`,
              description: 'Start with a greeting and a friendly introduction.',
              contentType: 'TEXT', contentUrl: null, durationMinutes: 10, isFreePreview: true,
              textContent: `${language.greeting}\n\n${language.words}`
            }
          ]
        },
        {
          title: `Module 2: A simple conversation`,
          description: 'Put your new words together in a short introduction.',
          lessons: [
            {
              title: 'Introduce yourself',
              description: 'Practice sharing your name and where you are from.',
              contentType: 'TEXT', contentUrl: null, durationMinutes: 12, isFreePreview: false,
              textContent: `${language.practice}\n\nRead the example aloud, then fill in the blanks with your own details. Mark this lesson complete when you are ready to continue.`
            }
          ]
        }
      ]
    }))
  ];

  const createdCourses = [];
  for (const cData of coursesData) {
    const { modules, ...courseFields } = cData;
    const course = await prisma.course.create({
      data: {
        ...courseFields,
        modules: {
          create: modules.map((m, mIdx) => ({
            title: m.title,
            description: m.description,
            orderIndex: mIdx,
            lessons: {
              create: m.lessons.map((l, lIdx) => ({
                title: l.title,
                description: l.description,
                contentType: l.contentType,
                contentUrl: l.contentUrl || null,
                textContent: l.textContent || '',
                durationMinutes: l.durationMinutes,
                isFreePreview: l.isFreePreview,
                orderIndex: lIdx
              }))
            }
          }))
        }
      },
      include: {
        modules: {
          include: {
            lessons: true
          }
        }
      }
    });
    createdCourses.push(course);
  }

  console.log('--- Creating Quizzes & Questions ---');
  const webDevCourse = createdCourses[0];
  const quiz1 = await prisma.quiz.create({
    data: {
      title: 'Web Development Core Knowledge Check',
      description: 'Test your understanding of HTTP, modern JavaScript, and React component concepts.',
      passingScore: 70,
      timeLimitMinutes: 15,
      courseId: webDevCourse.id,
      questions: {
        create: [
          {
            questionText: 'Which HTTP method is typically used to create a new resource on a REST API?',
            marks: 1,
            explanation: 'POST is the standard HTTP method designated for creating resources on a server.',
            options: {
              create: [
                { optionText: 'GET', isCorrect: false },
                { optionText: 'POST', isCorrect: true },
                { optionText: 'PUT', isCorrect: false },
                { optionText: 'DELETE', isCorrect: false }
              ]
            }
          },
          {
            questionText: 'What is the purpose of the useEffect hook in React?',
            marks: 1,
            explanation: 'useEffect allows developers to perform side effects such as data fetching, subscriptions, and DOM updates in functional components.',
            options: {
              create: [
                { optionText: 'To perform side effects in functional components', isCorrect: true },
                { optionText: 'To define database schemas in Node.js', isCorrect: false },
                { optionText: 'To compile TypeScript to JavaScript', isCorrect: false },
                { optionText: 'To replace CSS styling rules', isCorrect: false }
              ]
            }
          },
          {
            questionText: 'Which Prisma command is used to synchronize the Prisma schema directly with the database in development?',
            marks: 1,
            explanation: 'npx prisma db push synchronizes the schema state directly without generating migration history files.',
            options: {
              create: [
                { optionText: 'npx prisma db push', isCorrect: true },
                { optionText: 'npx prisma pull', isCorrect: false },
                { optionText: 'npx prisma clean', isCorrect: false },
                { optionText: 'npx prisma reset --force-all', isCorrect: false }
              ]
            }
          },
          {
            questionText: 'What does JWT stand for in web security?',
            marks: 1,
            explanation: 'JWT stands for JSON Web Token, an open standard for securely transmitting information between parties as a JSON object.',
            options: {
              create: [
                { optionText: 'Java Web Terminology', isCorrect: false },
                { optionText: 'JSON Web Token', isCorrect: true },
                { optionText: 'JavaScript Web Transmission', isCorrect: false },
                { optionText: 'Joint Wireless Technology', isCorrect: false }
              ]
            }
          }
        ]
      }
    }
  });

  const pythonCourse = createdCourses[1];
  await prisma.quiz.create({
    data: {
      title: 'Python Essentials Quiz',
      description: 'Assess your knowledge of Python types, control flow, and data collections.',
      passingScore: 60,
      timeLimitMinutes: 10,
      courseId: pythonCourse.id,
      questions: {
        create: [
          {
            questionText: 'Which of the following data types in Python is immutable?',
            marks: 1,
            explanation: 'Tuples are immutable sequences in Python; once created, their elements cannot be modified.',
            options: {
              create: [
                { optionText: 'List', isCorrect: false },
                { optionText: 'Tuple', isCorrect: true },
                { optionText: 'Dictionary', isCorrect: false },
                { optionText: 'Set', isCorrect: false }
              ]
            }
          },
          {
            questionText: 'How do you create a function in Python?',
            marks: 1,
            explanation: 'In Python, functions are defined using the "def" keyword.',
            options: {
              create: [
                { optionText: 'function myFunc():', isCorrect: false },
                { optionText: 'def myFunc():', isCorrect: true },
                { optionText: 'create myFunc():', isCorrect: false },
                { optionText: 'fn myFunc():', isCorrect: false }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('--- Creating Assignments ---');
  const assignment1 = await prisma.assignment.create({
    data: {
      title: 'Build a Full Stack CRUD Application',
      description: 'Develop a responsive web application featuring React, Node Express, and MySQL. Ensure proper validation, error handling, and clean git commits. Submit your repository link and notes.',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      maxMarks: 100,
      courseId: webDevCourse.id
    }
  });

  await prisma.assignment.create({
    data: {
      title: 'Python Data Analysis Project',
      description: 'Use Pandas and Matplotlib to analyze a public dataset (e.g. Kaggle sales or weather data). Write a report summarizing insights and generate at least 3 distinct visualizations.',
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      maxMarks: 100,
      courseId: pythonCourse.id
    }
  });

  console.log('--- Creating Sample Enrollments, Progress, and Certificates ---');
  // Enroll student1 in course 0, 1, 9
  const std1 = students[0];
  const std2 = students[1];

  // Student 1 completed course 0
  const enrollment1 = await prisma.enrollment.create({
    data: {
      userId: std1.id,
      courseId: webDevCourse.id,
      status: 'COMPLETED',
      enrolledAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    }
  });

  // Mark all lessons in course 0 as completed for student 1
  for (const mod of webDevCourse.modules) {
    for (const lsn of mod.lessons) {
      await prisma.lessonProgress.create({
        data: {
          userId: std1.id,
          lessonId: lsn.id,
          courseId: webDevCourse.id,
          isCompleted: true,
          completedAt: new Date()
        }
      });
    }
  }

  // Issue Certificate for Student 1 for course 0
  const cert1 = await prisma.certificate.create({
    data: {
      certificateId: 'CERT-2026-WD-847291',
      userId: std1.id,
      courseId: webDevCourse.id,
      issueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      completionScore: 95.0
    }
  });

  // Student 1 enrolled in Python course (in progress)
  const enrollment2 = await prisma.enrollment.create({
    data: {
      userId: std1.id,
      courseId: pythonCourse.id,
      status: 'ACTIVE',
      enrolledAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    }
  });

  // Mark 1 lesson completed for Student 1 in Python course
  const pythonFirstLesson = pythonCourse.modules[0].lessons[0];
  await prisma.lessonProgress.create({
    data: {
      userId: std1.id,
      lessonId: pythonFirstLesson.id,
      courseId: pythonCourse.id,
      isCompleted: true,
      completedAt: new Date()
    }
  });

  // Student 2 enrolled in WebDev
  await prisma.enrollment.create({
    data: {
      userId: std2.id,
      courseId: webDevCourse.id,
      status: 'ACTIVE',
      enrolledAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    }
  });

  // Sample submission by student1 for assignment1
  await prisma.assignmentSubmission.create({
    data: {
      assignmentId: assignment1.id,
      studentId: std1.id,
      submissionText: 'Completed the Full Stack CRUD web application with React, Express, and Prisma. Tested all endpoints and responsive mobile layouts.',
      marksAwarded: 95,
      feedback: 'Outstanding work! Very well structured backend controllers and clean MUI layout on the frontend.',
      status: 'GRADED',
      submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      gradedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    }
  });

  // Sample quiz attempt by student1
  await prisma.quizAttempt.create({
    data: {
      userId: std1.id,
      quizId: quiz1.id,
      score: 4,
      totalMarks: 4,
      percentage: 100.0,
      isPassed: true,
      answers: JSON.stringify({ 1: 'POST', 2: 'To perform side effects in functional components' })
    }
  });

  console.log('--- Creating Course Reviews & Ratings ---');
  await prisma.courseReview.create({
    data: {
      userId: std1.id,
      courseId: webDevCourse.id,
      rating: 5,
      comment: 'Absolutely phenomenal course! The lessons on Prisma and React state management helped me build complete real-world projects.'
    }
  });

  await prisma.courseReview.create({
    data: {
      userId: std2.id,
      courseId: webDevCourse.id,
      rating: 5,
      comment: 'Very clear explanations and top-notch code quality. Highly recommended for anyone wanting to learn full-stack development.'
    }
  });

  await prisma.courseReview.create({
    data: {
      userId: students[2].id,
      courseId: pythonCourse.id,
      rating: 5,
      comment: 'The instructor explains complex topics with great clarity. Great exercises and quizzes!'
    }
  });

  console.log('--- Creating Wishlists & Notifications ---');
  await prisma.wishlist.create({
    data: {
      userId: std1.id,
      courseId: createdCourses[3].id // Data science
    }
  });

  await prisma.wishlist.create({
    data: {
      userId: std1.id,
      courseId: createdCourses[6].id // Cloud computing
    }
  });

  // Notifications for student 1
  await prisma.notification.create({
    data: {
      userId: std1.id,
      title: 'Congratulations on Course Completion!',
      message: 'You have successfully completed "Full Stack Web Development with React & Node". Your official certificate is ready to view and download.',
      type: 'CERTIFICATE',
      link: '/student/certificates',
      isRead: false
    }
  });

  await prisma.notification.create({
    data: {
      userId: std1.id,
      title: 'Assignment Graded',
      message: 'Your submission for "Build a Full Stack CRUD Application" was graded: 95/100.',
      type: 'ASSIGNMENT',
      link: '/student/assignments',
      isRead: true
    }
  });

  console.log('--- Creating Payments ---');
  await prisma.payment.create({
    data: {
      userId: std1.id,
      courseId: webDevCourse.id,
      amount: webDevCourse.price,
      currency: 'USD',
      transactionId: 'TXN-LMS-2026-0001',
      paymentMethod: 'Card',
      status: 'PAID'
    }
  });

  await prisma.payment.create({
    data: {
      userId: std1.id,
      courseId: pythonCourse.id,
      amount: pythonCourse.price,
      currency: 'USD',
      transactionId: 'TXN-LMS-2026-0002',
      paymentMethod: 'UPI',
      status: 'PAID'
    }
  });

  console.log('--- Seeding completed successfully! ---');
  console.log('Admin: admin@example.com / Admin@123');
  console.log('Instructors: instructor1@example.com to instructor5@example.com / Instructor@123');
  console.log('Students: student1@example.com to student10@example.com / Student@123');
}

main()
  .catch((e) => {
    console.error('Error in seed script:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
