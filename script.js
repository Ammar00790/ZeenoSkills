document.addEventListener('DOMContentLoaded', () => {
  // 1. WhatsApp Admission Form Submission
  const admissionForm = document.getElementById('admissionForm');

  if (admissionForm) {
    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim() || 'Not provided';
      const course = document.getElementById('course').value;
      const mode = document.getElementById('mode').value;
      const message = document.getElementById('message').value.trim() || 'None';

      // Basic phone number validation
      if (phone.length < 10) {
        alert('Please enter a valid WhatsApp or phone number.');
        return;
      }

      // Format message for WhatsApp (0300-2288231)
      const whatsappNumber = '923002288231';
      const whatsappText =
        `*New Admission Inquiry - Zeeno Skills Academy*%0A%0A` +
        `*Name:* ${encodeURIComponent(name)}%0A` +
        `*Phone:* ${encodeURIComponent(phone)}%0A` +
        `*Email:* ${encodeURIComponent(email)}%0A` +
        `*Course:* ${encodeURIComponent(course)}%0A` +
        `*Preferred Mode:* ${encodeURIComponent(mode)}%0A` +
        `*Questions:* ${encodeURIComponent(message)}`;

      // Open WhatsApp chat in a new tab
      window.open(`https://wa.me{whatsappNumber}?text=${whatsappText}`, '_blank');

      // Reset form after submission
      this.reset();
    });
  }

  // 2. Highlight Active Navigation Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul li a');

  window.addEventListener('scroll', () => {
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.style.color = '#60a5fa';
      }
    });
  });
});
