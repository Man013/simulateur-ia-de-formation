const modal = document.querySelector("#scenarioModal");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");

function openScenario(name = "Scénario libre") {
  modalTitle.textContent = `Préparer : ${name}`;
  modalDescription.textContent = "Vous avez choisi une situation. Le moteur de simulation IA sera connecté lors de la phase de développement dédiée.";
  modal.hidden = false;
  document.querySelector("#closeModal").focus();
}

function closeScenario() {
  modal.hidden = true;
}

document.querySelectorAll("#startSimulation, #heroStart, #objectiveStart").forEach((button) => {
  button.addEventListener("click", () => openScenario("Nouvelle simulation"));
});

document.querySelectorAll(".scenario-launch").forEach((button) => {
  button.addEventListener("click", () => openScenario(button.dataset.scenario));
});

document.querySelector("#closeModal").addEventListener("click", closeScenario);
document.querySelector("#confirmModal").addEventListener("click", closeScenario);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeScenario();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeScenario();
});

const sidebar = document.querySelector("#sidebar");
document.querySelector("#mobileMenu").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});
