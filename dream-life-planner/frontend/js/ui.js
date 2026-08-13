/* js/ui.js
   Shared UI building blocks used on every logged-in page:
   sidebar markup, toast notifications, formatting helpers, mobile nav.
*/

const CATEGORY_COLORS = {
  Food: "#ff9fc7",
  Travel: "#7fc2f0",
  Shopping: "#ac8ff0",
  Education: "#8fd6b0",
  Medical: "#ff9b9b",
  Bills: "#ffd98f",
  Other: "#c9b6f2",
  Salary: "#8fd6b0",
  Freelance: "#7fc2f0",
  Gift: "#ff9fc7",
  Investment: "#ac8ff0",
};
const CATEGORY_ICONS = {
  Food: "fa-utensils",
  Travel: "fa-plane",
  Shopping: "fa-bag-shopping",
  Education: "fa-graduation-cap",
  Medical: "fa-briefcase-medical",
  Bills: "fa-file-invoice-dollar",
  Other: "fa-ellipsis",
  Salary: "fa-money-check-dollar",
  Freelance: "fa-laptop",
  Gift: "fa-gift",
  Investment: "fa-chart-line",
};
const MOOD_EMOJI = {
  happy: "😊", sad: "😢", excited: "🤩", calm: "😌",
  angry: "😠", grateful: "🙏", tired: "😴", loved: "🥰",
};
const EVENT_TYPE_COLORS = {
  Birthday: "#ff9fc7", Festival: "#ffd98f", Meeting: "#7fc2f0",
  Exam: "#ff9b9b", Reminder: "#ac8ff0", Notes: "#8fd6b0",
};

function formatMoney(amount) {
  const n = Number(amount) || 0;
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function timeAgoOrDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const icon = type === "error" ? "fa-circle-exclamation" : type === "success" ? "fa-circle-check" : "fa-heart";
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(40px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

const NAV_ITEMS = [
  { href: "dashboard.html", icon: "fa-house", label: "Dashboard" },
  { href: "income.html", icon: "fa-sack-dollar", label: "Income" },
  { href: "expense.html", icon: "fa-wallet", label: "Expense" },
  { href: "analytics.html", icon: "fa-chart-pie", label: "Analytics" },
  { href: "goals.html", icon: "fa-bullseye", label: "Goals" },
  { href: "diary.html", icon: "fa-book-heart", label: "Diary" },
  { href: "calendar.html", icon: "fa-calendar-days", label: "Calendar" },
  { href: "profile.html", icon: "fa-user", label: "Profile" },
];

function renderSidebar(activePage) {
  const user = Auth.getUser();
  const navHtml = NAV_ITEMS.map(
    (item) => `
    <a href="${item.href}" class="nav-item ${activePage === item.href ? "active" : ""}">
      <i class="fa-solid ${item.icon}"></i><span>${item.label}</span>
    </a>`
  ).join("");

  return `
  <aside class="sidebar glass">
    <div class="sidebar-logo"><i class="fa-solid fa-spa"></i><span>Dream Life</span></div>
    <nav class="nav-list">${navHtml}</nav>
    <div class="sidebar-footer">
      <button class="nav-item w-full" id="logout-btn" style="border:none;background:transparent;width:100%;text-align:left;">
        <i class="fa-solid fa-arrow-right-from-bracket"></i><span>Logout</span>
      </button>
    </div>
  </aside>`;
}

function mountAppShell(activePage) {
  const shell = document.getElementById("app-shell");
  if (!shell) return;
  shell.insertAdjacentHTML("afterbegin", renderSidebar(activePage));
  shell.insertAdjacentHTML("beforeend", `<div class="nav-backdrop" id="nav-backdrop"></div>`);

  document.getElementById("logout-btn")?.addEventListener("click", () => Auth.logout());
  document.getElementById("nav-backdrop")?.addEventListener("click", () => {
    shell.classList.remove("nav-open");
  });
  document.getElementById("hamburger-btn")?.addEventListener("click", () => {
    shell.classList.toggle("nav-open");
  });

  // Fill in user name / avatar wherever placeholders exist
  const user = Auth.getUser();
  if (user) {
    document.querySelectorAll("[data-user-name]").forEach((el) => (el.textContent = user.name));
    document.querySelectorAll("[data-user-avatar]").forEach((el) => {
      if (user.profilePhoto) el.src = resolveImg(user.profilePhoto);
    });
  }
}

function openModal(id) {
  document.getElementById(id)?.classList.add("show");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("show");
}

// Close any modal when clicking on its overlay background
document.addEventListener("click", (e) => {
  if (e.target.classList && e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("show");
  }
});

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
