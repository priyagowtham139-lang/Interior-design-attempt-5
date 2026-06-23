document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.dashboard-nav a');
  const sections = document.querySelectorAll('.dashboard-section');
  const pageTitle = document.getElementById('page-title');
  const sidebar = document.querySelector('.dashboard-sidebar');
  const hamburger = document.querySelector('.hamburger');

  if (hamburger && sidebar) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      sidebar.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const sectionId = this.getAttribute('data-section');

      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');

      sections.forEach(s => s.style.display = 'none');
      const targetSection = document.getElementById('section-' + sectionId);
      if (targetSection) {
        targetSection.style.display = 'block';
      }

      const mainEl = document.querySelector('.dashboard-main');
      if (mainEl) {
        mainEl.scrollTop = 0;
      }

      if (pageTitle) {
        pageTitle.textContent = this.textContent.trim();
      }

      if (window.innerWidth <= 768 && sidebar && hamburger) {
        sidebar.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  });
});
