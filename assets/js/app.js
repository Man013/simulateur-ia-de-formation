(() => {
  const modal = document.querySelector("#scenarioModal");
  const modalTitle = document.querySelector("#modalTitle");
  const modalDescription = document.querySelector("#modalDescription");
  const closeButton = document.querySelector("#closeModal");
  const sidebar = document.querySelector("#sidebar");
  const breadcrumbTitle = document.querySelector("#breadcrumbTitle");

  function openScenario(name = "Scénario libre") {
    modalTitle.textContent = `Préparer : ${name}`;
    modalDescription.textContent = "Vous avez choisi une situation. Le moteur de simulation IA sera connecté lors de la phase de développement dédiée.";
    modal.hidden = false;
    closeButton.focus();
  }

  function closeScenario() {
    modal.hidden = true;
  }

  function showPage(pageName) {
    const target = document.querySelector(`#page-${pageName}`);
    if (!target) return;

    document.querySelectorAll(".page-view").forEach((page) => {
      page.hidden = page !== target;
    });

    document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
      const active = link.dataset.page === pageName;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    breadcrumbTitle.textContent = target.dataset.title || "Espace de formation";
    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const pageName = link.dataset.page;
      if (!pageName) return;
      event.preventDefault();
      showPage(pageName);
      history.replaceState(null, "", `#${pageName}`);
    });
  });

  document.querySelectorAll("[data-open-scenario]").forEach((button) => {
    button.addEventListener("click", () => openScenario(button.dataset.openScenario));
  });

  document.querySelectorAll(".scenario-launch").forEach((button) => {
    button.addEventListener("click", () => openScenario(button.dataset.scenario));
  });

  closeButton.addEventListener("click", closeScenario);
  document.querySelector("#confirmModal").addEventListener("click", closeScenario);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeScenario();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeScenario();
  });

  document.querySelector("#mobileMenu").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  const initialPage = window.location.hash.slice(1);
  const validPages = ["dashboard", "simulations", "scenarios", "results", "team", "settings", "help"];
  showPage(validPages.includes(initialPage) ? initialPage : "dashboard");
})();




/* MENU ADMINISTRATEUR */
const adminMenuToggle = document.querySelector("#adminMenuToggle");
const adminMenu = document.querySelector("#adminMenu");

if (adminMenuToggle && adminMenu) {
  function closeAdminMenu() {
    adminMenu.hidden = true;
    adminMenuToggle.setAttribute("aria-expanded", "false");
  }

  adminMenuToggle.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpening = adminMenu.hidden;
    adminMenu.hidden = !isOpening;
    adminMenuToggle.setAttribute("aria-expanded", String(isOpening));
  });

  document.addEventListener("click", (event) => {
    if (
      !adminMenu.contains(event.target) &&
      !adminMenuToggle.contains(event.target)
    ) {
      closeAdminMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAdminMenu();
    }
  });
}


/* GESTION DU CENTRE DE NOTIFICATIONS */
const notificationList = document.querySelector("#notificationList");
const notificationTotal = document.querySelector("#notificationTotal");
const notificationUnread = document.querySelector("#notificationUnread");
const markAllNotificationsRead = document.querySelector("#markAllNotificationsRead");

if (notificationList && notificationTotal && notificationUnread) {
  function updateNotificationCounters() {
    const notifications = notificationList.querySelectorAll("[data-notification]");
    const unread = notificationList.querySelectorAll("[data-notification].unread");

    notificationTotal.textContent = notifications.length;
    notificationUnread.textContent = unread.length;
  }

  notificationList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mark-read]");

    if (!button) return;

    const notification = button.closest("[data-notification]");

    if (notification) {
      notification.classList.remove("unread");
      button.textContent = "✓ Lu";
      button.disabled = true;
      updateNotificationCounters();
    }
  });

  if (markAllNotificationsRead) {
    markAllNotificationsRead.addEventListener("click", () => {
      notificationList.querySelectorAll("[data-notification]").forEach((notification) => {
        notification.classList.remove("unread");

        const button = notification.querySelector("[data-mark-read]");

        if (button) {
          button.textContent = "✓ Lu";
          button.disabled = true;
        }
      });

      updateNotificationCounters();
    });
  }

  updateNotificationCounters();
}

