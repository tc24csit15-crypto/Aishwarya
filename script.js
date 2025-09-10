// Toggle dark mode
document.getElementById('toggle-dark-mode').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
