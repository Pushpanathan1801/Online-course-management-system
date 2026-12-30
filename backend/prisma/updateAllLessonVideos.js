const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const languageVideoMap = {
  javascript: {
    en: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
    ta: 'https://www.youtube.com/watch?v=PoRJizFvM7s',
    ml: 'https://www.youtube.com/watch?v=4dha6_Z65s8',
    hi: 'https://www.youtube.com/watch?v=hKB-YGF14SY',
    te: 'https://www.youtube.com/watch?v=o1IaduQICO0'
  },
  'java-script': {
    en: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
    ta: 'https://www.youtube.com/watch?v=PoRJizFvM7s',
    ml: 'https://www.youtube.com/watch?v=4dha6_Z65s8',
    hi: 'https://www.youtube.com/watch?v=hKB-YGF14SY',
    te: 'https://www.youtube.com/watch?v=o1IaduQICO0'
  },
  js: {
    en: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
    ta: 'https://www.youtube.com/watch?v=PoRJizFvM7s',
    ml: 'https://www.youtube.com/watch?v=4dha6_Z65s8',
    hi: 'https://www.youtube.com/watch?v=hKB-YGF14SY',
    te: 'https://www.youtube.com/watch?v=o1IaduQICO0'
  },
  html: {
    en: 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
    ta: 'https://www.youtube.com/watch?v=3JglApsLz1I',
    ml: 'https://www.youtube.com/watch?v=Yf1eH_W4J4E',
    hi: 'https://www.youtube.com/watch?v=BsDoLVMnmZs',
    te: 'https://www.youtube.com/watch?v=k2Z4h_sR0nQ'
  },
  css: {
    en: 'https://www.youtube.com/watch?v=1PnVor36_40',
    ta: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
    ml: 'https://www.youtube.com/watch?v=jV8vK69VqN4',
    hi: 'https://www.youtube.com/watch?v=Edsxf_NBFrw',
    te: 'https://www.youtube.com/watch?v=uK8f6fG-wvg'
  },
  web: {
    en: 'https://www.youtube.com/watch?v=nu_pCVPKzTk',
    ta: 'https://www.youtube.com/watch?v=3JglApsLz1I',
    ml: 'https://www.youtube.com/watch?v=Yf1eH_W4J4E',
    hi: 'https://www.youtube.com/watch?v=tVzUXW6siu0',
    te: 'https://www.youtube.com/watch?v=pydJmI53tEQ'
  },
  react: {
    en: 'https://www.youtube.com/watch?v=SqcY0GlETPk',
    ta: 'https://www.youtube.com/watch?v=9VIiL_sZ-b8',
    ml: 'https://www.youtube.com/watch?v=r0l5eGqK4L4',
    hi: 'https://www.youtube.com/watch?v=RGKi6LSPDLU',
    te: 'https://www.youtube.com/watch?v=cwbXJ8Z1H9g'
  },
  node: {
    en: 'https://www.youtube.com/watch?v=Oe421EPjeBE',
    ta: 'https://www.youtube.com/watch?v=d_k8q159o-Y',
    ml: 'https://www.youtube.com/watch?v=Yt6K_mR0L_8',
    hi: 'https://www.youtube.com/watch?v=BLl32FvcdVM',
    te: 'https://www.youtube.com/watch?v=f2EqECiTBL8'
  },
  python: {
    en: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
    ta: 'https://www.youtube.com/watch?v=m67-bOpOoPU',
    ml: 'https://www.youtube.com/watch?v=KorR0O7kiEk',
    hi: 'https://www.youtube.com/watch?v=gfDE2a7MKjA',
    te: 'https://www.youtube.com/watch?v=b093suYSsUo'
  },
  'c++': {
    en: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
    ta: 'https://www.youtube.com/watch?v=j8nAHeVKL08',
    ml: 'https://www.youtube.com/watch?v=iP1a_Ym9_Qo',
    hi: 'https://www.youtube.com/watch?v=z9bZufPHFLU',
    te: 'https://www.youtube.com/watch?v=zwtqXpZz9fI'
  },
  cpp: {
    en: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
    ta: 'https://www.youtube.com/watch?v=j8nAHeVKL08',
    ml: 'https://www.youtube.com/watch?v=iP1a_Ym9_Qo',
    hi: 'https://www.youtube.com/watch?v=z9bZufPHFLU',
    te: 'https://www.youtube.com/watch?v=zwtqXpZz9fI'
  },
  java: {
    en: 'https://www.youtube.com/watch?v=eIrMbAQSU34',
    ta: 'https://www.youtube.com/watch?v=VHbSopb4AUE',
    ml: 'https://www.youtube.com/watch?v=gz1EjeQcm98',
    hi: 'https://www.youtube.com/watch?v=yRpLlJmRo2w',
    te: 'https://www.youtube.com/watch?v=Xz2Z8t3s-7k'
  },
  sql: {
    en: 'https://www.youtube.com/watch?v=7S_tz1z_5bA',
    ta: 'https://www.youtube.com/watch?v=IzyebUSMVa0',
    ml: 'https://www.youtube.com/watch?v=LpTqKC7e3EA',
    hi: 'https://www.youtube.com/watch?v=a4xjpxzqN1Q',
    te: 'https://www.youtube.com/watch?v=hO3b67u_t3k'
  },
  database: {
    en: 'https://www.youtube.com/watch?v=7S_tz1z_5bA',
    ta: 'https://www.youtube.com/watch?v=IzyebUSMVa0',
    ml: 'https://www.youtube.com/watch?v=LpTqKC7e3EA',
    hi: 'https://www.youtube.com/watch?v=a4xjpxzqN1Q',
    te: 'https://www.youtube.com/watch?v=hO3b67u_t3k'
  }
};

const matchVideoForText = (text) => {
  const t = (text || '').toLowerCase().replace(/[-_]/g, ' ');
  if (/\b(javascript|java script|js|es6|dom)\b/i.test(t)) return languageVideoMap.javascript;
  if (/\b(react|reactjs|nextjs)\b/i.test(t)) return languageVideoMap.react;
  if (/\b(node|nodejs|express|backend)\b/i.test(t)) return languageVideoMap.node;
  if (/\b(html|html5|markup)\b/i.test(t)) return languageVideoMap.html;
  if (/\b(css|css3|styling|flexbox|grid)\b/i.test(t)) return languageVideoMap.css;
  if (/\b(sql|database|mysql|postgres)\b/i.test(t)) return languageVideoMap.sql;
  if (/(c\+\+|cpp|\bc programming\b|\bc\b)/i.test(t)) return languageVideoMap['c++'];
  if (/\b(python|py|django|flask)\b/i.test(t)) return languageVideoMap.python;
  if (/\b(java|core java|jvm|spring)\b/i.test(t)) return languageVideoMap.java;
  if (/\b(web|web development|frontend|full stack|website)\b/i.test(t)) return languageVideoMap.web;
  return languageVideoMap.web;
};

async function main() {
  const courses = await prisma.course.findMany({
    include: {
      category: true,
      modules: {
        include: { lessons: true }
      }
    }
  });

  console.log(`Found ${courses.length} courses to update with multi-language video tracks.`);

  for (const c of courses) {
    console.log(`\nProcessing course [${c.id}]: "${c.title}" (${c.category?.name})`);

    for (const m of c.modules) {
      for (const l of m.lessons) {
        // Find best match combining lesson title, module title, course title, and category
        const fullContext = `${l.title} ${m.title} ${c.title} ${c.category?.name || ''}`;
        const matched = matchVideoForText(fullContext);
        const jsonContentUrl = JSON.stringify(matched);

        await prisma.lesson.update({
          where: { id: l.id },
          data: {
            contentType: 'VIDEO',
            contentUrl: jsonContentUrl
          }
        });
      }
    }
    console.log(`✓ Updated all lessons of "${c.title}" with Tamil, Malayalam, Hindi, and English video tracks.`);
  }

  console.log('\nAll course lessons successfully updated with multi-language JSON!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
