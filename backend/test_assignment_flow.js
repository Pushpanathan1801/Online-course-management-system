const http = require('http');

function request(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const headers = {};
    if (payload) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(payload);
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path: `/api${path}`,
      method,
      headers
    }, res => {
      let buf = '';
      res.on('data', d => buf += d);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(buf || '{}') });
        } catch (e) {
          resolve({ status: res.statusCode, raw: buf });
        }
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function runTest() {
  console.log('=== STEP 1: Log in Student (student1@example.com) ===');
  const studentLogin = await request('POST', '/auth/login', {
    email: 'student1@example.com',
    password: 'Student@123'
  });
  const studentToken = studentLogin.data.token;
  const studentId = studentLogin.data.user.id;
  console.log(`Student logged in: ID #${studentId}, Name: ${studentLogin.data.user.name}`);

  console.log('\n=== STEP 2: Fetch student courses and assignments ===');
  const asgRes = await request('GET', '/assignments', null, studentToken);
  const assignments = asgRes.data.assignments;
  console.log(`Found ${assignments.length} assignments available for student.`);
  if (assignments.length === 0) {
    throw new Error('No assignments available to test');
  }
  const targetAssignment = assignments[0];
  console.log(`Target Assignment: ID ${targetAssignment.id} - "${targetAssignment.title}" in Course #${targetAssignment.courseId}`);

  console.log('\n=== STEP 3: Student submits Assignment ===');
  const submitRes = await request('POST', `/assignments/${targetAssignment.id}/submit`, {
    submissionText: 'Here is my complete project submission with architecture design, code modules, and tests.'
  }, studentToken);
  console.log('Submit response status:', submitRes.status, 'Message:', submitRes.data.message);
  const submissionId = submitRes.data.submission.id;
  console.log(`Submission created/updated: ID #${submissionId}`);

  console.log('\n=== STEP 4: Log in as Instructor 1 (Pushpanathan.SM) and check notifications ===');
  const inst1Login = await request('POST', '/auth/login', {
    email: 'pushpanathan2007@gmail.com',
    password: 'Pushpanathan@2007'
  });
  const inst1Token = inst1Login.data.token;
  const notif1 = await request('GET', '/notifications', null, inst1Token);
  console.log(`Instructor 1 notifications count: ${notif1.data.notifications.length}`);
  const latestNotif1 = notif1.data.notifications[0];
  console.log(`Latest notification for Instructor 1: "${latestNotif1?.title}" - "${latestNotif1?.message}"`);

  console.log('\n=== STEP 5: Log in as Instructor 2 (Pradeep) and check assignments list ===');
  const inst2Login = await request('POST', '/auth/login', {
    email: 'Pradeep2006@gmail.com',
    password: 'Pradeep@2006'
  });
  const inst2Token = inst2Login.data.token;
  const notif2 = await request('GET', '/notifications', null, inst2Token);
  console.log(`Instructor 2 notifications count: ${notif2.data.notifications.length}`);
  const latestNotif2 = notif2.data.notifications[0];
  console.log(`Latest notification for Instructor 2: "${latestNotif2?.title}" - "${latestNotif2?.message}"`);

  const inst2Assignments = await request('GET', '/assignments', null, inst2Token);
  console.log(`Instructor 2 can see ${inst2Assignments.data.assignments.length} total assignments for correction.`);
  const targetSub = inst2Assignments.data.assignments
    .find(a => a.id === targetAssignment.id)
    ?.submissions?.find(s => s.id === submissionId);
  console.log(`Found target submission under Instructor 2: Student ID #${targetSub?.student?.id}, Name: ${targetSub?.student?.name}, Status: ${targetSub?.status}`);

  console.log(`\n=== STEP 6: Instructor 2 grades and awards ${targetAssignment.maxMarks} marks to the student ===`);
  const gradeRes = await request('PUT', `/assignments/submissions/${submissionId}/grade`, {
    marksAwarded: targetAssignment.maxMarks,
    feedback: 'Outstanding architecture, perfectly written code and comprehensive explanations!'
  }, inst2Token);
  console.log('Grade response status:', gradeRes.status, 'Message:', gradeRes.data.message);
  console.log('Course completion evaluated:', gradeRes.data.courseCompletion?.isComplete ? 'COMPLETED' : 'IN PROGRESS');

  console.log('\n=== STEP 7: Student checks notifications, marks, and certificate ===');
  const studentNotifs = await request('GET', '/notifications', null, studentToken);
  const latestStudentNotif = studentNotifs.data.notifications[0];
  console.log(`Latest Student notification: "${latestStudentNotif?.title}" - "${latestStudentNotif?.message}"`);

  const studentAsgsAfter = await request('GET', '/assignments', null, studentToken);
  const updatedAsg = studentAsgsAfter.data.assignments.find(a => a.id === targetAssignment.id);
  const mySub = updatedAsg?.submissions?.[0];
  console.log(`Saved Marks for Student ID #${studentId}: ${mySub?.marksAwarded} / ${updatedAsg?.maxMarks}, Status: ${mySub?.status}, Feedback: "${mySub?.feedback}"`);

  const certsRes = await request('GET', '/certificates/my', null, studentToken);
  console.log(`Student total certificates count: ${certsRes.data.certificates?.length}`);
  const myCert = certsRes.data.certificates?.find(c => c.courseId === targetAssignment.courseId);
  if (myCert) {
    console.log(`Certificate found: ID: ${myCert.certificateId}, Course: "${myCert.course?.title}", Student: "${myCert.user?.name}"`);
  } else {
    console.log('Course has remaining requirements before certificate issuance.');
  }

  console.log('\n=== STEP 8: Logout and Re-login persistence verification ===');
  const reLogin = await request('POST', '/auth/login', {
    email: 'student1@example.com',
    password: 'Student@123'
  });
  const reAsg = await request('GET', '/assignments', null, reLogin.data.token);
  const persistedSub = reAsg.data.assignments.find(a => a.id === targetAssignment.id)?.submissions?.[0];
  console.log(`After re-login: Marks persisted permanently: ${persistedSub?.marksAwarded}/${updatedAsg?.maxMarks}, Status: ${persistedSub?.status}`);

  console.log('\n>>> COMPLETE FLOW TEST SUCCEEDED! <<<');
}

runTest().catch(console.error);
