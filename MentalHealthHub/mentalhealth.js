// Redirect to appointment.html in a different folder and pass doctor name
function redirectToAppointment() {
  window.location.href = '../appointment/appointment.html';
}


// Scroll animation for fade-in elements
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
});
