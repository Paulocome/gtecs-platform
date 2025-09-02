// Variable declarations
let companyName = "GTECS";
let year = 2025;

// Simple condition
if (year >= 2025) {
  console.log(`${companyName} is ready for the future!`);
}

// Custom functions
function getGreeting() {
  return "Hello! Thanks for visiting the GTECS Platform.";
}

function listTeamMembers() {
  return ["Paulo Comé", "Ana Silva", "Carlos Mendes", "Maria João"];
}

// Event listeners with DOM interactions
document.getElementById("greetBtn").addEventListener("click", () => {
  document.getElementById("greeting").textContent = getGreeting();
});

// Loop example with numbers
document.getElementById("showNumbersBtn").addEventListener("click", () => {
  let numbersList = document.getElementById("numbersList");
  numbersList.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = `Number ${i}`;
    numbersList.appendChild(li);
  }
});

// Loop example with team members
document.getElementById("listTeamBtn").addEventListener("click", () => {
  let teamList = document.getElementById("teamList");
  teamList.innerHTML = "";
  for (let member of listTeamMembers()) {
    let li = document.createElement("li");
    li.textContent = member;
    teamList.appendChild(li);
  }
});
