// const requestForm = document.getElementById("requestForm");
// const requestList = document.getElementById("requestList");
// let requests = [];

// requestForm.addEventListener("submit", function (e) {
//     e.preventDefault();

//     const type = document.getElementById("type").value;
//     const subject = document.getElementById("subject").value;
//     const description = document.getElementById("description").value;
//     const time = document.getElementById("time").value;
//     const file = document.getElementById("file").files[0]?.name || "No file";

//     const newRequest = {
//         id: Date.now(),
//         type,
//         subject,
//         description,
//         time,
//         file,
//         status: "Pending"
//     };

//     requests.push(newRequest);
//     renderRequests();

//     requestForm.reset();
// });

// function renderRequests() {
//     requestList.innerHTML = "";

//     requests.forEach(req => {
//         const card = document.createElement("div");
//         card.className = "request-card";

//         card.innerHTML = `
//             <h3>
//                 ${req.subject}
//                 <span class="type ${req.type}">${req.type}</span>
//             </h3>
//             <p><strong>Description:</strong> ${req.description}</p>
//             <p><strong>Preferred Time:</strong> ${req.time || "Not specified"}</p>
//             <p><strong>File:</strong> ${req.file}</p>
//             <p><strong>Status:</strong> ${req.status}</p>
//             <div class="actions">
//                 <button class="accept" onclick="updateStatus(${req.id}, 'Accepted')">Accept</button>
//                 <button class="decline" onclick="updateStatus(${req.id}, 'Declined')">Decline</button>
//             </div>
//         `;

//         requestList.appendChild(card);
//     });
// }

// function updateStatus(id, newStatus) {
//     requests = requests.map(req =>
//         req.id === id ? { ...req, status: newStatus } : req
//     );
//     renderRequests();
// }


const requestForm = document.getElementById("requestForm");
const requestList = document.getElementById("requestList");
const API_URL = "http://localhost:5000/api/requests";

// Submit form
requestForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const type = document.getElementById("type").value;
  const subject = document.getElementById("subject").value;
  const description = document.getElementById("description").value;
  const time = document.getElementById("time").value;
  const file = document.getElementById("file").files[0]?.name || "No file";

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, subject, description, time, file }),
  });

  if (res.ok) {
    alert("Request submitted!");
    loadRequests();
    requestForm.reset();
  }
});

// Load requests from DB
async function loadRequests() {
  const res = await fetch(API_URL);
  const data = await res.json();
  renderRequests(data);
}

function renderRequests(requests) {
  requestList.innerHTML = "";
  requests.forEach((req) => {
    const card = document.createElement("div");
    card.className = "request-card";
    card.innerHTML = `
      <h3>${req.subject} <span class="type ${req.type}">${req.type}</span></h3>
      <p><strong>Description:</strong> ${req.description}</p>
      <p><strong>Preferred Time:</strong> ${req.time || "Not specified"}</p>
      <p><strong>File:</strong> ${req.file}</p>
      <p><strong>Status:</strong> ${req.status}</p>
      <div class="actions">
        <button class="accept" onclick="updateStatus(${req.id}, 'Accepted')">Accept</button>
        <button class="decline" onclick="updateStatus(${req.id}, 'Declined')">Decline</button>
      </div>
    `;
    requestList.appendChild(card);
  });
}

// Update status
async function updateStatus(id, newStatus) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus }),
  });
  loadRequests();
}

// Load on startup
loadRequests();
