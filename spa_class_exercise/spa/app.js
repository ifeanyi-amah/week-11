const homeBtn = document.getElementById("homeBtn");
const profileBtn = document.getElementById("profileBtn");
const mainContent = document.getElementById("container");

function homeContent() {
  return `<section>
  <h2>This is Home Page</h2>
  </section>`;
}

function profileContent() {
  return `<section>
  <h2>This is Profile Page</h2>
  </section>`;
}

homeBtn.addEventListener(
  "click",
  () => (mainContent.innerHTML = homeContent()),
);

profileBtn.addEventListener(
  "click",
  () => (mainContent.innerHTML = profileContent()),
);
