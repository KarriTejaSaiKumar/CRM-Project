
// RESULT LOGIC FUNCTIONS

// Calculate percentage
function calculatePercentage(score, total) {
  return (score / total) * 100;
}

// Calculate grade using if-else
function calculateGrade(percentage) {
  if (percentage >= 80) {
    return "A";
  } else if (percentage >= 60) {
    return "B";
  } else if (percentage >= 50) {
    return "C";
  } else {
    return "F";
  }
}

// Pass / Fail logic
function isPassed(percentage) {
  return percentage >= 50;
}
// EXPORT FOR JEST (Node.js)
if (typeof module !== "undefined") {
  module.exports = {
    calculatePercentage,
    calculateGrade,
    isPassed
  };
}

// MAKE FUNCTIONS AVAILABLE IN BROWSER
if (typeof window !== "undefined") {
  window.calculatePercentage = calculatePercentage;
  window.calculateGrade = calculateGrade;
  window.isPassed = isPassed;
}