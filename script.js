// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Toggle "Learn More" content visibility
function toggleLearnMore(id) {
  document.getElementById(id).classList.toggle('show');
}

// Hamburger menu toggle for mobile view
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav.primary');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('show');
});