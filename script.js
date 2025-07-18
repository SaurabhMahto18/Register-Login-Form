  const loginSection = document.getElementById("loginSection");
  const registerSection = document.getElementById("registerSection");
  const forgotSection = document.getElementById("forgotSection");

  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");
  const showForgot = document.getElementById("showForgot");
  const backToLogin = document.getElementById("backToLogin");

  const darkToggle = document.getElementById("darkModeToggle");
  darkToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark", darkToggle.checked);
  });

  showRegister.onclick = () => {
    loginSection.classList.add("hidden");
    registerSection.classList.remove("hidden");
  };

  showLogin.onclick = () => {
    registerSection.classList.add("hidden");
    forgotSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  };

  showForgot.onclick = () => {
    loginSection.classList.add("hidden");
    forgotSection.classList.remove("hidden");
  };

  backToLogin.onclick = () => {
    forgotSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  };

  // Registration
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      dob: document.getElementById("dob").value,
      gender: document.getElementById("gender").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("registerEmail").value,
      username: document.getElementById("registerUsername").value,
      password: document.getElementById("registerPassword").value
    };

    const confirmPassword = document.getElementById("confirmPassword").value;
    if (user.password !== confirmPassword) {
      return alert("Passwords do not match!");

    }
    const phoneRegex = /^\d{6,10}$/;
    if (!phoneRegex.test(user.phone)) {
      return alert("Phone number must be between 6 to 10 digits.");
    }


    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_\-+=\[\]{};:'"\\|,.<>/?]).{7,}$/;

    if (!passwordRegex.test(user.password)) {
      return alert("Password must be at least 7 characters long, contain at least one uppercase letter, and one special character.");
    }

    if (localStorage.getItem(user.username) || localStorage.getItem(user.email)) {
      return alert("Username or Email already exists!");
    }

    localStorage.setItem(user.username, JSON.stringify(user));
    localStorage.setItem("loggedInUser", user.username);
    alert("Registered successfully!");
    showLogin.click();
    //window.location.href = "profile.html";
  });

  // Login
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("loginInput").value;
    const pass = document.getElementById("loginPassword").value;

    const user = JSON.parse(localStorage.getItem(id));
    if (!user) return alert("User not found!");
    if (user.password !== pass) return alert("Wrong password!");

    localStorage.setItem("loggedInUser", id);
    alert("Login successful!");
    window.location.href = "profile.html";
  });

  // Forgot password
  document.getElementById("forgotForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("forgotEmail").value;
    const user = JSON.parse(localStorage.getItem(email));
    if (!user) return alert("No user found with that email!");

    alert(`Password reset link sent to ${email} (simulated)`);
    showLogin.click();
  });

  // Show/Hide password
  const toggleLoginPassword = document.getElementById("toggleLoginPassword");
  const loginPasswordInput = document.getElementById("loginPassword");

  toggleLoginPassword.addEventListener("click", () => {
    const type = loginPasswordInput.getAttribute("type") === "password" ? "text" : "password";
    loginPasswordInput.setAttribute("type", type);
    toggleLoginPassword.textContent = type === "password" ? "👁️" : "🙈";
  });

  // Show/Hide password for registration



  const toggleRegisterPassword = document.getElementById("toggleRegisterPassword");
  const registerPasswordInput = document.getElementById("registerPassword");

  toggleRegisterPassword.addEventListener("click", () => {
    const type = registerPasswordInput.getAttribute("type") === "password" ? "text" : "password";
    registerPasswordInput.setAttribute("type", type);
    toggleRegisterPassword.textContent = type === "password" ? "👁️" : "🙈";
  });

  const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
  const confirmPasswordInput = document.getElementById("confirmPassword");

  toggleConfirmPassword.addEventListener("click", () => {
    const type = confirmPasswordInput.getAttribute("type") === "password" ? "text" : "password";
    confirmPasswordInput.setAttribute("type", type);
    toggleConfirmPassword.textContent = type === "password" ? "👁️" : "🙈";
  });

