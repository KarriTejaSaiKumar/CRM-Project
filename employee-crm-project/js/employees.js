// Employee Data
let employees = JSON.parse(localStorage.getItem("employees")) || [
  { id: 101, name: "Rahul Sharma",  department: "Sales",     role: "Manager",    clients: 5, active: true,  email: "rahul@crmapp.com",  phone: "+91 9876543210" },
  { id: 102, name: "Ananya Gupta",  department: "Marketing", role: "Executive",  clients: 3, active: true,  email: "ananya@crmapp.com", phone: "+91 9845012345" },
  { id: 103, name: "Vikram Singh",  department: "IT",        role: "Developer",  clients: 4, active: false, email: "vikram@crmapp.com", phone: "+91 9900112233" },
  { id: 104, name: "Sneha Reddy",   department: "HR",        role: "HR Manager", clients: 2, active: true,  email: "sneha@crmapp.com",  phone: "+91 9812345678" }
];

// Notification helper
function showNotification(message, type = 'success') {
  const msgBox = $('#notificationMsg');
  msgBox.removeClass('d-none alert-success alert-danger alert-info alert-warning');
  msgBox.addClass('alert alert-' + type);
  msgBox.text(message);
  msgBox.fadeIn(200);
  setTimeout(() => {
    msgBox.fadeOut(200, () => msgBox.addClass('d-none'));
  }, 2500);
}

// Load employees into table
function loadEmployees(query) {
  $("#employeeTable").empty();

  let filtered = employees;
  if (query) {
    filtered = employees.filter(emp =>
      emp.name.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      emp.role.toLowerCase().includes(query)
    );
  }

  if (filtered.length === 0) {
    $("#employeeTable").append(`<tr><td colspan="7" class="text-muted">No employees found.</td></tr>`);
    return;
  }

  filtered.forEach((emp, index) => {
    let realIndex = employees.indexOf(emp);
    let statusBadge = emp.active
      ? `<span class="badge-active">Active</span>`
      : `<span class="badge-inactive">Inactive</span>`;

    let row = `
      <tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.department}</td>
        <td>${emp.role}</td>
        <td>${emp.clients}</td>
        <td>${statusBadge}</td>
        <td style="position:relative; overflow:visible;">
          <button class="btn btn-sm btn-outline-info me-1 viewBtn" data-index="${realIndex}" title="View Profile">
            <i class="bi bi-eye"></i>
          </button>
          <button class="btn btn-sm btn-light dotsBtn" data-index="${realIndex}" title="More Actions">
            &#x22EE;
          </button>
          <div id="dropdown-${realIndex}"
            style="display:none; position:absolute; right:0; top:110%; min-width:160px; z-index:9999;
                   background:#fff; border:1px solid #e0e0e0; border-radius:8px;
                   box-shadow:0 4px 14px rgba(0,0,0,0.12); padding:6px 0;">
            <a class="dropdown-item updateBtn" data-index="${realIndex}" href="#">
              <i class="bi bi-pencil"></i> Edit
            </a>
            <a class="dropdown-item toggleBtn" data-index="${realIndex}" href="#">
              <i class="bi bi-toggle-on"></i> ${emp.active ? "Deactivate" : "Activate"}
            </a>
            <a class="dropdown-item deleteBtn" data-index="${realIndex}" href="#"
              style="color:#e74c3c;">
              <i class="bi bi-trash"></i> Delete
            </a>
          </div>
        </td>
      </tr>
    `;
    $("#employeeTable").append(row);
  });
}

$(document).ready(function () {

  loadEmployees();

  // FIX: Manual close for Bootstrap 4 compatibility
  // X button and Cancel on Add modal
  $('#closeAddModal, #cancelAddBtn').on('click', function () {
    $('#addEmployeeModal').modal('hide');
  });

  // X button and Cancel on Edit modal
  $('#closeEditModal, #cancelEditBtn').on('click', function () {
    $('#editEmployeeModal').modal('hide');
  });

  // Search
  $('#employeeSearch').on('input', function () {
    loadEmployees($(this).val().toLowerCase());
  });

  // Open Add modal
  $('#addEmployeeBtn').on('click', function () {
    $('#addEmployeeForm')[0].reset();
    $('#addEmployeeModal').modal('show');
  });

  // Save new employee
  $('#saveEmployeeBtn').on('click', function () {
    let name       = $('#empName').val().trim();
    let department = $('#empDept').val().trim();
    let role       = $('#empRole').val().trim();
    let clients    = parseInt($('#empClients').val());

    if (!name)       return showNotification('Name is required!', 'danger');
    if (!department) return showNotification('Department is required!', 'danger');
    if (!role)       return showNotification('Role is required!', 'danger');
    if (isNaN(clients) || clients < 0) return showNotification('Enter a valid client count!', 'danger');

    let id = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 101;
    employees.push({ id, name, department, role, clients, active: true });
    localStorage.setItem("employees", JSON.stringify(employees));
    $('#addEmployeeModal').modal('hide');
    loadEmployees($('#employeeSearch').val().toLowerCase());
    showNotification(name + ' added successfully!', 'success');
  });

  // Open Edit modal
  $(document).on('click', '.updateBtn', function (e) {
    e.preventDefault();
    let index = $(this).data('index');
    let emp = employees[index];
    $('#editEmpName').val(emp.name);
    $('#editEmpDept').val(emp.department);
    $('#editEmpRole').val(emp.role);
    $('#editEmpClients').val(emp.clients);
    $('#editEmployeeModal').data('index', index).modal('show');
    $("[id^='dropdown-']").hide();
  });

  // Update employee
  $('#updateEmployeeBtn').on('click', function () {
    let index      = $('#editEmployeeModal').data('index');
    let name       = $('#editEmpName').val().trim();
    let department = $('#editEmpDept').val().trim();
    let role       = $('#editEmpRole').val().trim();
    let clients    = parseInt($('#editEmpClients').val());

    if (!name)       return showNotification('Name is required!', 'danger');
    if (!department) return showNotification('Department is required!', 'danger');
    if (!role)       return showNotification('Role is required!', 'danger');
    if (isNaN(clients) || clients < 0) return showNotification('Enter a valid client count!', 'danger');

    employees[index] = { ...employees[index], name, department, role, clients };
    localStorage.setItem("employees", JSON.stringify(employees));
    $('#editEmployeeModal').modal('hide');
    loadEmployees($('#employeeSearch').val().toLowerCase());
    showNotification(name + ' updated successfully!', 'info');
  });

  // Delete employee
  $(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    let index = $(this).data('index');
    let name = employees[index].name;
    employees.splice(index, 1);
    localStorage.setItem("employees", JSON.stringify(employees));
    loadEmployees($('#employeeSearch').val().toLowerCase());
    showNotification(name + ' deleted.', 'warning');
  });

  // Toggle active/inactive
  $(document).on('click', '.toggleBtn', function (e) {
    e.preventDefault();
    let index = $(this).data('index');
    employees[index].active = !employees[index].active;
    localStorage.setItem("employees", JSON.stringify(employees));
    loadEmployees($('#employeeSearch').val().toLowerCase());
    let status = employees[index].active ? 'activated' : 'deactivated';
    showNotification(employees[index].name + ' ' + status + '.', 'info');
  });

  // View Profile button — saves selected employee index then goes to profile
  $(document).on('click', '.viewBtn', function () {
    let index = $(this).data('index');
    localStorage.setItem("selectedEmployee", index);
    window.location.href = "profile.html";
  });

  // Toggle dots dropdown
  $(document).on('click', '.dotsBtn', function (e) {
    e.stopPropagation();
    let index = $(this).data('index');
    // Hide all other dropdowns first
    $("[id^='dropdown-']").hide();
    // Toggle this one
    let dd = $("#dropdown-" + index);
    if (dd.is(':visible')) {
      dd.hide();
    } else {
      dd.show();
    }
  });

  // Hide dropdown on outside click
  $(document).on('click', function () {
    $("[id^='dropdown-']").hide();
  });

});