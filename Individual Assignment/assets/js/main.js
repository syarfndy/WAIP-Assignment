// ===== DARK MODE TOGGLE WITH TYPING EFFECT =====
const darkModeToggle = document.getElementById('darkModeToggle');

const darkText = "Dark Mode";
const lightText = "Light Mode";
let index = 0;

// Typing effect function
function typeText(text) {
  darkModeToggle.textContent = "";
  index = 0;
  function type() {
    darkModeToggle.textContent = text.slice(0, index + 1);
    index++;
    if (index < text.length) {
      setTimeout(type, 150); // typing speed
    }
  }
  type();
}

// Initialize typing effect for dark mode on page load
window.addEventListener('DOMContentLoaded', () => {
  typeText(darkText);
});

// Dark mode toggle
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    typeText(lightText); // type Light Mode
  } else {
    typeText(darkText);  // type Dark Mode
  }
});
