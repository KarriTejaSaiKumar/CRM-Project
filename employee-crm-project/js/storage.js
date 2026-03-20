// Run when page loads
$(document).ready(function () {
  loadProfile();
});

// Grade helper
function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  return "F";
}

// Feedback helper
function getFeedback(score) {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good Job";
  if (score >= 50) return "Needs Work";
  return "Failed";
}

function loadProfile() {

  // Default employees with email and phone added
  let employees = JSON.parse(localStorage.getItem("employees")) || [
    { id: 101, name: "Rahul Sharma",  department: "Sales",     role: "Manager",    clients: ["Client A", "Client B", "Client C"], email: "rahul@crmapp.com",  phone: "+91 9876543210" },
    { id: 102, name: "Ananya Gupta",  department: "Marketing", role: "Executive",  clients: ["Client D", "Client E"],             email: "ananya@crmapp.com", phone: "+91 9845012345" },
    { id: 103, name: "Vikram Singh",  department: "IT",        role: "Developer",  clients: ["Client F", "Client G", "Client H"], email: "vikram@crmapp.com", phone: "+91 9900112233" },
    { id: 104, name: "Sneha Reddy",   department: "HR",        role: "HR Manager", clients: ["Client I"],                         email: "sneha@crmapp.com",  phone: "+91 9812345678" }
  ];

  // Get selected employee index
  let index = parseInt(localStorage.getItem("selectedEmployee")) || 0;
  if (index >= employees.length) index = 0;

  let emp = employees[index];

  // Basic details
  $("#empName").text(emp.name);
  $("#empDept").text(emp.department || "—");
  $("#empRole").text(emp.role || "—");
  $("#empClients").text(typeof emp.clients === "number" ? emp.clients : (emp.clients ? emp.clients.length : 0));

  // Email and Phone
  $("#empEmail").text(emp.email || "Not available");
  $("#empPhone").text(emp.phone || "Not available");

  // Status badge
  let statusBadge = $("#empStatusBadge");
  if (emp.active !== false) {
    statusBadge.text("Active").css({ background: "#e8faf3", color: "#1a7a4a" });
  } else {
    statusBadge.text("Inactive").css({ background: "#fdf0f0", color: "#c0392b" });
  }

  // Client list
  $("#clientList").empty();
  if (emp.clients && emp.clients.length > 0) {
    if (Array.isArray(emp.clients)) {
      emp.clients.forEach(client => {
        $("#clientList").append(`<li>${client}</li>`);
      });
    } else {
      $("#clientList").append(`<li>${emp.clients} clients assigned</li>`);
    }
  } else {
    $("#clientList").append(`<li style="color:#8892b0;">No clients assigned</li>`);
  }

  // Assessment score
  let score = emp.score !== undefined ? Math.round(emp.score) : null;

  if (score !== null) {
    let grade    = getGrade(score);
    let feedback = getFeedback(score);
    let passed   = score >= 50;

    // Score text and bar
    $("#scoreText").text(score + "%");
    $("#scoreBar").css("width", score + "%");

    // Grade
    let gradeColor = score >= 80 ? "#22c97a" : score >= 60 ? "#4f6ef7" : score >= 50 ? "#f5a623" : "#e05c5c";
    $("#empGrade").text(grade).css("color", gradeColor);

    // Pass/Fail
    if (passed) {
      $("#empPassFail").text("Passed").css("color", "#22c97a");
    } else {
      $("#empPassFail").text("Failed").css("color", "#e05c5c");
    }

    // Feedback
    let feedbackColor = score >= 80 ? "#22c97a" : score >= 60 ? "#4f6ef7" : score >= 50 ? "#f5a623" : "#e05c5c";
    $("#empFeedback").text(feedback).css("color", feedbackColor);

  } else {
    // No assessment taken yet
    $("#scoreText").text("Not taken").css("color", "#8892b0");
    $("#scoreBar").css("width", "0%");
    $("#empGrade").text("—").css("color", "#8892b0");
    $("#empPassFail").text("—").css("color", "#8892b0");
    $("#empFeedback").text("—").css("color", "#8892b0");
  }
}