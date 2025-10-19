// Typing animation for welcome message
document.addEventListener('DOMContentLoaded', function() {
  const welcome = document.getElementById('welcome');
  const portfolio = document.getElementById('portfolio');

  // After typing animation, hide welcome and show portfolio
  setTimeout(() => {
    welcome.style.display = 'none';
    portfolio.style.display = 'block';
  }, 4000); // 3.5s typing + 0.5s delay

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      targetSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Form submission simulation (without EmailJS)
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;

    // Simulate sending message
    alert(`Thank you, ${name}! Your message has been received. (Note: EmailJS not configured, so this is a simulation.)`);
    contactForm.reset();
  });
});
