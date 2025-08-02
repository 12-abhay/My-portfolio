const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const darkModeToggle = document.getElementById('darkModeToggle');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

darkModeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});

// Simple scroll animation
const sections = document.querySelectorAll('section h2');

window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 50) {
      sec.style.opacity = 1;
      sec.style.transform = 'translateY(0)';
    }
  });
});

sections.forEach(sec => {
  sec.style.opacity = 0;
  sec.style.transform = 'translateY(50px)';
  sec.style.transition = 'all 0.6s ease-out';
});
