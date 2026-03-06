/**
 * Week 11 — A tiny SPA in vanilla JS (no framework)
 *
 * Teaching goal:
 * - Show “UI as a function of state”
 * - Show that we can swap views without a full reload
 * - Show why a framework becomes helpful as complexity grows
 */

const appRoot = document.getElementById("app");
const homeBtn = document.getElementById("homeBtn");
const profileBtn = document.getElementById("profileBtn");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");

// App "state" (the source of truth for the UI)
let state = {
  route: "home", // "home" | "profile"
  theme: "light", // "light" | "dark"
  user: { name: "Amina", track: "Full-Stack", cohort: "2026" }
};

function setState(partial) {
  // Always create a new object to avoid accidental mutation surprises
  state = { ...state, ...partial };
  render();
}

function setActiveRouteButton() {
  const isHome = state.route === "home";
  homeBtn.classList.toggle("primary", isHome);
  profileBtn.classList.toggle("primary", !isHome);
}

function applyTheme() {
  const isDark = state.theme === "dark";
  document.body.style.background = isDark ? "#0b0b0b" : "#fafafa";
  document.body.style.color = isDark ? "#f5f5f5" : "#111";
}

function viewHome() {
  return `
    <section class="card">
      <h2 style="margin-top: 0;">Home</h2>
      <p class="muted">
        This is a single-page app: we are not navigating to a new HTML document.
        We are switching <strong>state</strong> and re-rendering the UI.
      </p>
      <p><strong>Current route:</strong> ${state.route}</p>
      <p><strong>Theme:</strong> ${state.theme}</p>
    </section>
  `;
}

function viewProfile() {
  const { name, track, cohort } = state.user;
  return `
    <section class="card">
      <h2 style="margin-top: 0;">Profile</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Track:</strong> ${track}</p>
      <p><strong>Cohort:</strong> ${cohort}</p>
      <p class="muted">
        Notice: we didn’t manually update multiple DOM nodes across the app.
        We updated <strong>state</strong> and called <strong>render()</strong>.
      </p>
    </section>
  `;
}

function render() {
  applyTheme();
  setActiveRouteButton();

  // "Router" logic (very simplified)
  appRoot.innerHTML = state.route === "home" ? viewHome() : viewProfile();
}

// Events (how users "change state")
homeBtn.addEventListener("click", () => setState({ route: "home" }));
profileBtn.addEventListener("click", () => setState({ route: "profile" }));
toggleThemeBtn.addEventListener("click", () =>
  setState({ theme: state.theme === "light" ? "dark" : "light" })
);

// Initial render
render();

