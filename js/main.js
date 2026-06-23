// ===== HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function () {
  if (document.querySelector('.dashboard')) return;

  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.style.transition = 'none';
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ===== DASHBOARD HAMBURGER =====
  const dashHamburger = document.querySelector('.dashboard-hamburger');
  const sidebar = document.querySelector('.dashboard-sidebar');

  if (dashHamburger && sidebar) {
    dashHamburger.addEventListener('click', function () {
      dashHamburger.classList.toggle('active');
      sidebar.classList.toggle('active');
    });

    document.querySelectorAll('.dashboard-nav a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          dashHamburger.classList.remove('active');
          sidebar.classList.remove('active');
        }
      });
    });
  }

  // ===== SCROLL TO TOP BUTTON =====
  const scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== FOOTER LOGO GO TO TOP =====
  document.querySelectorAll('.footer-logo-click').forEach(logo => {
    logo.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });


  // ===== FADE IN ON SCROLL =====
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => observer.observe(el));

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el, target) {
    let current = 0;
    const increment = target / 80;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target + '+';
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + '+';
      }
    }, 30);
  }
});

// ===== SIGNUP VALIDATION =====
function validateSignup() {
  const name = document.getElementById('signupName');
  const email = document.getElementById('signupEmail');
  const password = document.getElementById('signupPassword');
  const terms = document.getElementById('termsCheck');
  let valid = true;

  // Name validation - only alphabets
  const nameErr = document.getElementById('nameError');
  if (!/^[A-Za-z\s]+$/.test(name.value.trim())) {
    nameErr.textContent = 'Only alphabets are allowed in name field!';
    nameErr.classList.add('show');
    name.style.borderColor = '#e74c3c';
    valid = false;
  } else if (name.value.trim() === '') {
    nameErr.textContent = 'Name is required!';
    nameErr.classList.add('show');
    name.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    nameErr.classList.remove('show');
    name.style.borderColor = '#2ecc71';
  }

  // Email validation - only Gmail
  const emailErr = document.getElementById('emailError');
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!emailRegex.test(email.value.trim())) {
    emailErr.textContent = 'Only Gmail IDs are allowed! (example@gmail.com)';
    emailErr.classList.add('show');
    email.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    emailErr.classList.remove('show');
    email.style.borderColor = '#2ecc71';
  }

  // Password strength
  const passErr = document.getElementById('passwordError');
  if (password.value.length < 8) {
    passErr.textContent = 'Password must be at least 8 characters!';
    passErr.classList.add('show');
    password.style.borderColor = '#e74c3c';
    valid = false;
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(password.value)) {
    passErr.textContent = 'Password must include uppercase, lowercase, number & special character!';
    passErr.classList.add('show');
    password.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    passErr.classList.remove('show');
    password.style.borderColor = '#2ecc71';
  }

  // Confirm password
  const confirmPassword = document.getElementById('signupConfirmPassword');
  const confirmErr = document.getElementById('confirmPasswordError');
  if (confirmPassword.value !== password.value) {
    confirmErr.textContent = 'Passwords do not match!';
    confirmErr.classList.add('show');
    confirmPassword.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    confirmErr.classList.remove('show');
    confirmPassword.style.borderColor = '#2ecc71';
  }

  // Terms checkbox
  const termsErr = document.getElementById('termsError');
  if (!terms.checked) {
    termsErr.textContent = 'You must agree to the terms & privacy policy!';
    termsErr.classList.add('show');
    valid = false;
  } else {
    termsErr.classList.remove('show');
  }

  if (valid) {
    localStorage.setItem('userName', name.value.trim());
    localStorage.setItem('userEmail', email.value.trim());
    localStorage.setItem('userRole', document.getElementById('signupRole').value);
    window.location.href = '404.html';
  }

  return false;
}

// ===== PASSWORD STRENGTH INDICATOR =====
function checkPasswordStrength() {
  const password = document.getElementById('signupPassword').value;
  const bar = document.querySelector('.password-strength-bar span');
  const text = document.querySelector('.password-strength-text');
  let strength = 0;

  if (password.length >= 8) strength += 25;
  if (/(?=.*[a-z])/.test(password)) strength += 25;
  if (/(?=.*[A-Z])/.test(password)) strength += 25;
  if (/(?=.*\d)(?=.*[@$!%*?&])/.test(password)) strength += 25;

  if (bar) {
    bar.style.width = strength + '%';
    if (strength <= 25) {
      bar.style.background = '#e74c3c';
      text.textContent = 'Weak';
      text.style.color = '#e74c3c';
    } else if (strength <= 50) {
      bar.style.background = '#f39c12';
      text.textContent = 'Fair';
      text.style.color = '#f39c12';
    } else if (strength <= 75) {
      bar.style.background = '#3498db';
      text.textContent = 'Good';
      text.style.color = '#3498db';
    } else {
      bar.style.background = '#2ecc71';
      text.textContent = 'Strong';
      text.style.color = '#2ecc71';
    }
  }
}

// ===== LOGIN VALIDATION =====
function validateLogin() {
  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');
  const role = document.getElementById('loginRole');
  let valid = true;

  // Email validation - only Gmail
  const emailErr = document.getElementById('loginEmailError');
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!emailRegex.test(email.value.trim())) {
    emailErr.textContent = 'Only Gmail IDs are allowed!';
    emailErr.classList.add('show');
    email.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    emailErr.classList.remove('show');
    email.style.borderColor = '#2ecc71';
  }

  // Accept any password (just check non-empty)
  const passErr = document.getElementById('loginPasswordError');
  if (password.value.trim() === '') {
    passErr.textContent = 'Please enter your password!';
    passErr.classList.add('show');
    password.style.borderColor = '#e74c3c';
    valid = false;
  } else {
    passErr.classList.remove('show');
    password.style.borderColor = '#2ecc71';
  }

  if (valid) {
    const selectedRole = role.value;
    const emailVal = email.value.trim();
    const nameFromEmail = emailVal.split('@')[0].replace(/[._]/g, ' ');
    const displayName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    localStorage.setItem('userEmail', emailVal);
    localStorage.setItem('userRole', selectedRole);
    if (!localStorage.getItem('userName')) {
      localStorage.setItem('userName', displayName);
    }
    if (selectedRole === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'user-dashboard.html';
    }
  }

  return false;
}

// ===== NAME ALPHABETS ONLY =====
function validateNameInput(input) {
  if (/[\d]/.test(input.value)) {
    alert('Only alphabets are allowed in the name field!');
  }
  input.value = input.value.replace(/[^A-Za-z\s]/g, '');
}

// ===== PASSWORD TOGGLE =====
function togglePassword(id, icon) {
  const input = document.getElementById(id);
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

// ===== LIVE EMAIL VALIDATION =====
function checkEmail(input, errorId) {
  const err = document.getElementById(errorId);
  const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (input.value.trim() !== '' && !emailRegex.test(input.value.trim())) {
    err.textContent = 'Only Gmail IDs are allowed!';
    err.classList.add('show');
    input.style.borderColor = '#e74c3c';
  } else if (input.value.trim() !== '') {
    err.classList.remove('show');
    input.style.borderColor = '#2ecc71';
  } else {
    err.classList.remove('show');
    input.style.borderColor = '#eee';
  }
}
