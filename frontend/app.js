const API = "http://localhost:5000/api";
let token = localStorage.getItem("token") || "";

function register() {
  fetch(API + "/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: document.getElementById("regUser").value,
      password: document.getElementById("regPass").value
    })
  }).then(res => res.json()).then(data => {
    alert(data.msg || "Registered");
    showLogin();
  });
}

function login() {
  fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: document.getElementById("logUser").value,
      password: document.getElementById("logPass").value
    })
  }).then(res => res.json()).then(data => {
    if (data.token) {
      token = data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("username", data.username);
      showDashboard();
    } else {
      alert(data.msg);
    }
  });
}

function showDashboard() {
  document.getElementById("auth").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("userDisplay").innerText = localStorage.getItem("username");
  // Show booking form first, records can be viewed via tab
  showBooking();
}

function logout() {
  token = "";
  localStorage.clear();
  document.getElementById("auth").style.display = "block";
  document.getElementById("dashboard").style.display = "none";
}

function showBooking() {
  document.getElementById("bookingSection").style.display = "block";
  document.getElementById("recordsSection").style.display = "none";
}

function showRecords() {
  document.getElementById("bookingSection").style.display = "none";
  document.getElementById("recordsSection").style.display = "block";
  loadRecords();
}

function addRecord() {
  fetch(API + "/records", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
    body: JSON.stringify({
      fromCountry: document.getElementById("fromCountry").value,
      departureTime: document.getElementById("departureTime").value,
      destination: document.getElementById("destination").value,
      arrivalTime: document.getElementById("arrivalTime").value,
      planeType: document.getElementById("planeType").value,
      price: parseFloat(document.getElementById("price").value)
    })
  }).then(response => {
    if (response.ok) {
      // Clear input fields after successful booking
      document.getElementById("fromCountry").value = "";
      document.getElementById("departureTime").value = "";
      document.getElementById("destination").value = "";
      document.getElementById("arrivalTime").value = "";
      document.getElementById("planeType").value = "First Class";
      document.getElementById("price").value = "";
      showRecords(); // Switch to view records after booking
    } else {
      alert("Error booking flight. Please check the details and try again.");
    }
  }).catch(error => {
    console.error("Error:", error);
    alert("Error booking flight. Please try again.");
  });
}

function loadRecords() {
  fetch(API + "/records", {
    headers: { "Authorization": "Bearer " + token }
  }).then(res => res.json()).then(records => {
    const table = document.getElementById("recordTable");
    table.innerHTML = "<tr><th>ID</th><th>From Country</th><th>Departure Time</th><th>Destination</th><th>Arrival Time</th><th>Plane Type</th><th>Price</th><th>Actions</th></tr>";
    records.forEach(r => {
      table.innerHTML += `
        <tr>
          <td>${r.id}</td>
          <td>${r.fromCountry}</td>
          <td>${new Date(r.departureTime).toLocaleString()}</td>
          <td>${r.destination}</td>
          <td>${new Date(r.arrivalTime).toLocaleString()}</td>
          <td>${r.planeType}</td>
          <td>${r.price}</td>
          <td>
            <button onclick="viewRecord('${r.id}')">View</button>
            <button onclick="editRecord('${r.id}')">Edit</button>
            <button onclick="deleteRecord('${r.id}')">Delete</button>
          </td>
        </tr>
      `;
    });

let currentEditId = null;

function viewRecord(id) {
  fetch(API + "/records/" + id, {
    headers: { "Authorization": "Bearer " + token }
  }).then(res => res.json()).then(record => {
    currentEditId = null;
    document.getElementById("modalTitle").innerText = "View Record";
    document.getElementById("modalFromCountry").value = record.fromCountry;
    document.getElementById("modalDepartureTime").value = new Date(record.departureTime).toISOString().slice(0,16);
    document.getElementById("modalDestination").value = record.destination;
    document.getElementById("modalArrivalTime").value = new Date(record.arrivalTime).toISOString().slice(0,16);
    document.getElementById("modalPlaneType").value = record.planeType;
    document.getElementById("modalPrice").value = record.price;
    document.getElementById("modalFromCountry").disabled = true;
    document.getElementById("modalDepartureTime").disabled = true;
    document.getElementById("modalDestination").disabled = true;
    document.getElementById("modalArrivalTime").disabled = true;
    document.getElementById("modalPlaneType").disabled = true;
    document.getElementById("modalPrice").disabled = true;
    document.getElementById("saveBtn").style.display = "none";
    document.getElementById("viewEditModal").style.display = "block";
  });
}

function editRecord(id) {
  fetch(API + "/records/" + id, {
    headers: { "Authorization": "Bearer " + token }
  }).then(res => res.json()).then(record => {
    currentEditId = id;
    document.getElementById("modalTitle").innerText = "Edit Record";
    document.getElementById("modalFromCountry").value = record.fromCountry;
    document.getElementById("modalDepartureTime").value = new Date(record.departureTime).toISOString().slice(0,16);
    document.getElementById("modalDestination").value = record.destination;
    document.getElementById("modalArrivalTime").value = new Date(record.arrivalTime).toISOString().slice(0,16);
    document.getElementById("modalPlaneType").value = record.planeType;
    document.getElementById("modalPrice").value = record.price;
    document.getElementById("modalFromCountry").disabled = false;
    document.getElementById("modalDepartureTime").disabled = false;
    document.getElementById("modalDestination").disabled = false;
    document.getElementById("modalArrivalTime").disabled = false;
    document.getElementById("modalPlaneType").disabled = false;
    document.getElementById("modalPrice").disabled = false;
    document.getElementById("saveBtn").style.display = "inline-block";
    document.getElementById("viewEditModal").style.display = "block";
  });
}

function saveRecord() {
  if (!currentEditId) return;
  fetch(API + "/records/" + currentEditId, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
    body: JSON.stringify({
      fromCountry: document.getElementById("modalFromCountry").value,
      departureTime: document.getElementById("modalDepartureTime").value,
      destination: document.getElementById("modalDestination").value,
      arrivalTime: document.getElementById("modalArrivalTime").value,
      planeType: document.getElementById("modalPlaneType").value,
      price: document.getElementById("modalPrice").value
    })
  }).then(() => {
    closeModal();
    loadRecords();
  });
}

function closeModal() {
  document.getElementById("viewEditModal").style.display = "none";
}
  });
}

function deleteRecord(id) {
  fetch(API + "/records/" + id, {
    method: "DELETE",
    headers: { "Authorization": "Bearer " + token }
  }).then(() => loadRecords());
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function showLogin() {
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}

// Auto-login if token exists
if (token) showDashboard();
