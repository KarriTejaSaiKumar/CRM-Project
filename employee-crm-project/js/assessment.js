// Questions array
const questions = [
  {
    question: "What does CRM stand for?",
    options: ["Customer Resource Manager", "Customer Relationship Management", "Client Response Management", "Corporate Record Management"],
    answer: 1
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: 2
  },
  {
    question: "What is HTML?",
    options: ["Programming Language", "Markup Language", "Database", "Operating System"],
    answer: 1
  }
];

// Render quiz questions
function loadQuiz() {
  $("#quizContainer").empty();
  questions.forEach((q, index) => {
    let html = `<div class="mb-3"><p><b>${index + 1}. ${q.question}</b></p>`;
    q.options.forEach((opt, i) => {
      html += `
        <div class="quiz-option">
          <input type="radio" name="q${index}" id="q${index}_${i}" value="${i}">
          <label for="q${index}_${i}">${opt}</label>
        </div>`;
    });
    html += `</div>`;
    $("#quizContainer").append(html);
  });
}

// Populate employee dropdown
function loadEmployeeDropdown() {
  let employees = JSON.parse(localStorage.getItem("employees")) || [];
  let selector = $("#empSelector");
  selector.empty().append('<option value="">-- Select Employee --</option>');
  employees.forEach((emp, index) => {
    selector.append(`<option value="${index}">${emp.name} (${emp.department})</option>`);
  });

  // Auto-select if coming from employees page
  let selected = localStorage.getItem("selectedEmployee");
  if (selected !== null && selected !== "") {
    selector.val(selected);
    localStorage.removeItem("selectedEmployee");
  }
}

$(document).ready(function () {
  loadQuiz();
  loadEmployeeDropdown();

  $("#submitQuiz").on("click", function () {

    // Check employee selected
    let empIndex = $("#empSelector").val();
    if (empIndex === "" || empIndex === null) {
      alert("Please select an employee before submitting!");
      return;
    }

    let score = 0;
    questions.forEach((q, index) => {
      let selected = $(`input[name="q${index}"]:checked`).val();
      if (selected !== undefined && Number(selected) === q.answer) {
        score++;
      }
    });

    let percentage = calculatePercentage(score, questions.length);
    let grade      = calculateGrade(percentage);
    let passed     = isPassed(percentage);
    let rounded    = Math.round(percentage);

    let feedback;
    switch (grade) {
      case "A": feedback = "Excellent Performance!"; break;
      case "B": feedback = "Good Job!"; break;
      case "C": feedback = "Needs Improvement."; break;
      default:  feedback = "Failed. Please try again.";
    }

    // Save score on this specific employee
    let employees = JSON.parse(localStorage.getItem("employees")) || [];
    employees[empIndex].score = rounded;
    localStorage.setItem("employees", JSON.stringify(employees));

    // Save avg score for dashboard performance bar
    let scoredEmps = employees.filter(e => e.score !== undefined);
    let avg = Math.round(scoredEmps.reduce((s, e) => s + e.score, 0) / scoredEmps.length);
    localStorage.setItem("score", avg);

    // Show result
    $("#result").html(`
      <div class="alert alert-info">
        <h5>Employee: ${employees[empIndex].name}</h5>
        <h5>Score: ${rounded}%</h5>
        <h5>Grade: ${grade}</h5>
        <p>${feedback}</p>
        <p>Status: ${passed ? "✅ Passed" : "❌ Failed"}</p>
      </div>
    `);
  });
});