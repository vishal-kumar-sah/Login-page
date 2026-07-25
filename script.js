/**
 * Login Page — Interactive Logic
 * Handles form validation, password toggle, loading state, and success animation.
 */

'use strict';

/*DOM References*/
const loginForm      = document.getElementById('loginForm');
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const emailError     = document.getElementById('emailError');
const passwordError  = document.getElementById('passwordError');
const togglePassword = document.getElementById('togglePassword');
const loginBtn       = document.getElementById('loginBtn');
const rememberMe     = document.getElementById('rememberMe');
const successOverlay = document.getElementById('successOverlay');

/*Validation Rules*/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the email field.
 * @param {string} value
 * @returns {string|null} Error message or null if valid.
 */
function validateEmail(value) {
  if (!value.trim()) return 'Email is required.';
  if (!EMAIL_REGEX.test(value.trim())) return 'Please enter a valid email address.';
  return null;
}

/**
 * Validates the password field.
 * @param {string} value
 * @returns {string|null} Error message or null if valid.
 */
function validatePassword(value) {
  if (!value) return 'Password is required.';
  if (value.length < 6) return 'Password must be at least 6 characters.';
  return null;
}

/*UI Helpers — show / clear field errors*/

/**
 * Displays an inline error beneath an input.
 * @param {HTMLElement} input
 * @param {HTMLElement} errorEl
 * @param {string} message
 */
function showError(input, errorEl, message) {
  input.classList.add('invalid');
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

/**
 * Clears the inline error for an input.
 * @param {HTMLElement} input
 * @param {HTMLElement} errorEl
 */
function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
  errorEl.classList.remove('visible');
}

/*Real-time Validation (on blur)*/
emailInput.addEventListener('blur', () => {
  const error = validateEmail(emailInput.value);
  error ? showError(emailInput, emailError, error) : clearError(emailInput, emailError);
});

passwordInput.addEventListener('blur', () => {
  const error = validatePassword(passwordInput.value);
  error ? showError(passwordInput, passwordError, error) : clearError(passwordInput, passwordError);
});

/* Clear errors as the user types */
emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('invalid')) {
    clearError(emailInput, emailError);
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.classList.contains('invalid')) {
    clearError(passwordInput, passwordError);
  }
});

/*Show / Hide Password Toggle*/
togglePassword.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';

  const icon = togglePassword.querySelector('i');
  icon.classList.toggle('fa-eye', !isPassword);
  icon.classList.toggle('fa-eye-slash', isPassword);

  togglePassword.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  togglePassword.setAttribute('aria-pressed', String(isPassword));
});

/*Remember Me — restore saved email on page load*/
(function restoreRememberedEmail() {
  const savedEmail = localStorage.getItem('rememberedEmail');
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberMe.checked = true;
  }
})();

/* Form Submission*/
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  /* Validate all fields */
  const emailErr    = validateEmail(emailInput.value);
  const passwordErr = validatePassword(passwordInput.value);

  let isValid = true;

  if (emailErr) {
    showError(emailInput, emailError, emailErr);
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  if (passwordErr) {
    showError(passwordInput, passwordError, passwordErr);
    isValid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  if (!isValid) return;

  /* Persist email if "Remember me" is checked */
  if (rememberMe.checked) {
    localStorage.setItem('rememberedEmail', emailInput.value.trim());
  } else {
    localStorage.removeItem('rememberedEmail');
  }

  /* Enter loading state */
  loginBtn.classList.add('loading');
  loginBtn.disabled = true;

  /* Simulate API call */
  await simulateLogin();

  /* Show success overlay */
  successOverlay.classList.add('active');
  successOverlay.setAttribute('aria-hidden', 'false');

  /* Reset button after a short delay (for demo purposes) */
  setTimeout(() => {
    loginBtn.classList.remove('loading');
    loginBtn.disabled = false;
  }, 2500);
});

/**
 * Simulates a network request with a randomised delay.
 * @returns {Promise<void>}
 */
function simulateLogin() {
  const delay = 1500 + Math.random() * 1000;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

/*Forgot Password — placeholder handler*/
document.querySelector('.forgot-link').addEventListener('click', (event) => {
  event.preventDefault();
  alert('Password reset link would be sent to your email.');
});
