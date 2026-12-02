function initializePasswordVisibility() {
  const passwordInput = document.querySelector("#password");
  const toggleButton = document.querySelector("#toggle-password");

  toggleButton.addEventListener("click", () => {
    const passwordIsHidden = passwordInput.type === "password";
    passwordInput.type = passwordIsHidden ? "text" : "password";
    toggleButton.setAttribute(
      "aria-label",
      passwordIsHidden ? "Hide password" : "Show password",
    );
    toggleButton.setAttribute("aria-pressed", String(passwordIsHidden));
  });
}

function initializePasswordReset() {
  const emailInput = document.querySelector("#email");
  const message = document.querySelector("#form-message");
  const resetButton = document.querySelector("#forgot-password");

  resetButton.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (!email) {
      message.textContent = "Enter your email address above to request a reset link.";
      emailInput.focus();
      return;
    }

    message.textContent =
      "Password reset is ready for " +
      email +
      ". Connect your institution’s reset service to send the email.";
  });
}

function initializeLoginForm() {
  const loginForm = document.querySelector("#login-form");
  const message = document.querySelector("#form-message");

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent =
      "Your sign-in screen is ready. Connect your institution’s authentication service to continue securely.";
  });
}

initializePasswordVisibility();
initializePasswordReset();
initializeLoginForm();
