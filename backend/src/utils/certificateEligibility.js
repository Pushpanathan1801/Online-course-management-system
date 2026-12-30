const MIN_ASSIGNMENT_SCORE_PERCENTAGE = 95;

function isAssignmentScorePassing(marksAwarded, maxMarks) {
  const score = Number(marksAwarded);
  const maximum = Number(maxMarks);
  return Number.isFinite(score) && Number.isFinite(maximum) && maximum > 0 &&
    score / maximum * 100 >= MIN_ASSIGNMENT_SCORE_PERCENTAGE;
}

function isCertificateEligible({
  allLessonsComplete,
  quizPassed,
  assignmentSubmitted,
  assignmentReviewed,
  assignmentScorePassed
}) {
  return Boolean(
    allLessonsComplete && quizPassed && assignmentSubmitted &&
    assignmentReviewed && assignmentScorePassed
  );
}

module.exports = { MIN_ASSIGNMENT_SCORE_PERCENTAGE, isAssignmentScorePassing, isCertificateEligible };
