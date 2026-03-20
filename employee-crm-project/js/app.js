$(document).ready(function () {
  $("#activityList").html("<li>Loading...</li>");
  setTimeout(loadDashboard, 800);
});

function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  return "F";
}

function loadDashboard() {
  let employees = JSON.parse(localStorage.getItem("employees")) || [
    { id: 101, name: "Rahul Sharma",  clients: 5, active: true  },
    { id: 102, name: "Ananya Gupta",  clients: 3, active: true  },
    { id: 103, name: "Vikram Singh",  clients: 2, active: false },
    { id: 104, name: "Sneha Reddy",   clients: 4, active: true  }
  ];

  let total      = employees.length;
  let active     = employees.filter(e => e.active).length;
  let inactive   = total - active;
  let clients    = employees.reduce((sum, e) => sum + e.clients, 0);
  let avgClients = total > 0 ? (clients / total).toFixed(1) : 0;

  let scoredEmps = employees.filter(e => e.score !== undefined);
  let avgScore   = 0;
  if (scoredEmps.length > 0) {
    avgScore = Math.round(scoredEmps.reduce((s, e) => s + e.score, 0) / scoredEmps.length);
  }

  $("#totalEmployees").text(total);
  $("#activeEmployees").text(active);
  $("#totalClients").text(clients);
  $("#progressBar").css("width", avgScore + "%").text(avgScore + "%");

  $("#inactiveCount").text(inactive);
  $("#avgClients").text(avgClients);
  $("#assessCount").text(scoredEmps.length);
  $("#avgScore").text(avgScore + "%");

  $("#activityList").empty();

  let activities = [
    "Rahul Sharma added as Manager in Sales",
    "Ananya Gupta's client count updated to 5",
    "Vikram Singh was deactivated",
    "Sneha Reddy added as HR Manager"
  ];

  scoredEmps.forEach(emp => {
    activities.push(emp.name + " — Score: " + emp.score + "%, Grade: " + getGrade(emp.score));
  });

  activities.push(active + " employees active | " + clients + " total clients");

  activities.forEach(a => {
    $("#activityList").append(`<li>${a}</li>`);
  });
}