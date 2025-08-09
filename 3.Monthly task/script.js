// ===== MODALS =====
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const enrolledModal = document.getElementById("enrolledModal");

// ===== BUTTONS & ELEMENTS =====
const loginBtn = document.getElementById("submitLogin");
const registerBtn = document.getElementById("submitRegister");
const logoutBtn = document.getElementById("logoutBtn");
const viewEnrolledBtn = document.getElementById("viewEnrolledBtn");
const userGreeting = document.getElementById("userGreeting");

// ===== MODAL DISPLAY HANDLERS =====
window.onclick = function (event) {
  if (event.target === loginModal) loginModal.style.display = "none";
  if (event.target === registerModal) registerModal.style.display = "none";
  if (event.target === enrolledModal) enrolledModal.style.display = "none";
};

// ===== REGISTER FUNCTION =====
registerBtn.onclick = () => {
  const username = document.getElementById("regUsername").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ username, email, password }));
  alert("Registered successfully!");
  registerModal.style.display = "none";
};

// ===== LOGIN FUNCTION =====
loginBtn.onclick = () => {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.username === username && user.password === password) {
    localStorage.setItem("isLoggedIn", "true");
    updateUI();
    loginModal.style.display = "none";
  } else {
    alert("Invalid credentials!");
  }
};

// ===== LOGOUT FUNCTION =====
logoutBtn.onclick = () => {
  localStorage.setItem("isLoggedIn", "false");
  updateUI();
};

// ===== UPDATE NAVBAR UI =====
function updateUI() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const user = JSON.parse(localStorage.getItem("user"));

  document.getElementById("loginBtn").style.display = isLoggedIn ? "none" : "inline-block";
  document.getElementById("registerBtn").style.display = isLoggedIn ? "none" : "inline-block";
  logoutBtn.style.display = isLoggedIn ? "inline-block" : "none";
  viewEnrolledBtn.style.display = isLoggedIn ? "inline-block" : "none";
  userGreeting.innerText = isLoggedIn && user ? `Welcome, ${user.username}!` : "";
}

// ===== ENROLL FUNCTION =====
function handleEnrollClick(event) {
  const courseCard = event.target.closest(".course-card");
  const title = courseCard.querySelector(".title").innerText;

  let enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  if (!enrolledCourses.includes(title)) {
    enrolledCourses.push(title);
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
    alert(`You have enrolled in "${title}"`);
    displayEnrolledCourses();
  } else {
    alert(`You are already enrolled in "${title}"`);
  }
}

// Attach enroll listeners to all buttons
function attachEnrollListeners() {
  const enrollButtons = document.querySelectorAll(".enroll-btn");
  enrollButtons.forEach(button => {
    button.addEventListener("click", handleEnrollClick);
  });
}

// ===== ENROLLED COURSES DISPLAY =====
function displayEnrolledCourses() {
  const container = document.getElementById("enrolledCoursesContainer");
  const noMessage = document.getElementById("noEnrolledMessage");

  container.innerHTML = "";
  const enrolledTitles = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

  if (enrolledTitles.length === 0) {
    noMessage.style.display = "block";
    return;
  }

  noMessage.style.display = "none";

  document.querySelectorAll(".course-card").forEach(card => {
    const title = card.querySelector(".title").innerText;

    if (enrolledTitles.includes(title)) {
      const clone = card.cloneNode(true);

      const enrollBtn = clone.querySelector(".enroll-btn");
      if (enrollBtn) enrollBtn.remove();

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.classList.add("remove-btn");
      removeBtn.onclick = () => removeEnrolledCourse(title);

      clone.appendChild(removeBtn);
      container.appendChild(clone);
    }
  });
}

// ===== REMOVE ENROLLED COURSE =====
function removeEnrolledCourse(title) {
  let enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
  enrolled = enrolled.filter(t => t !== title);
  localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
  displayEnrolledCourses();
}

// ===== FILTERS =====
const categoryFilters = document.querySelectorAll(".filter-category");
const levelFilters = document.querySelectorAll(".filter-level");
const priceFilters = document.querySelectorAll(".filter-price");
const courseCards = document.querySelectorAll(".course-card");

function applyFilters() {
  const selectedCategories = Array.from(categoryFilters).filter(cb => cb.checked).map(cb => cb.value);
  const selectedLevels = Array.from(levelFilters).filter(cb => cb.checked).map(cb => cb.value);
  const selectedPrices = Array.from(priceFilters).filter(cb => cb.checked).map(cb => cb.value);

  courseCards.forEach(card => {
    const c = card.dataset.category;
    const l = card.dataset.level;
    const p = card.dataset.price;

    const match =
      (!selectedCategories.length || selectedCategories.includes(c)) &&
      (!selectedLevels.length || selectedLevels.includes(l)) &&
      (!selectedPrices.length || selectedPrices.includes(p));

    card.style.display = match ? "block" : "none";
  });
}

[...categoryFilters, ...levelFilters, ...priceFilters].forEach(cb => {
  cb.addEventListener("change", applyFilters);
});

// ===== RESET FILTERS =====
document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  [...categoryFilters, ...levelFilters, ...priceFilters].forEach(cb => (cb.checked = false));
  applyFilters();
});

// ===== VIEW ENROLLED COURSES MODAL =====
viewEnrolledBtn.onclick = () => {
  enrolledModal.style.display = "block";
  displayEnrolledCourses();
};

// ===== INIT =====
window.onload = () => {
  updateUI();
  attachEnrollListeners();
  applyFilters();
  displayEnrolledCourses();
};
