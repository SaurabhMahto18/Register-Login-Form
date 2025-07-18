// Get the currently logged in username
const loggedInUsername = localStorage.getItem("loggedInUser");

if (!loggedInUsername) {
  alert("No user logged in.");
  window.location.href = "index.html";
} else {
  const user = JSON.parse(localStorage.getItem(loggedInUsername));

  if (user) {
    // Show user data
    document.getElementById("usernameDisplay").textContent = user.firstName;

    document.getElementById("userDetails").innerHTML = `
      <p><strong>Full Name:</strong> ${user.firstName} ${user.lastName}</p>
      <p><strong>DOB:</strong> ${user.dob}</p>
      <p><strong>Gender:</strong> ${user.gender}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Username:</strong> ${user.username}</p>
    `;
  } else {
    alert("User data not found.");
    window.location.href = "index.html";
  }
}

// Handle logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  const username = localStorage.getItem("loggedInUser");

  if (username) {
    // Remove user object from localStorage
    localStorage.removeItem(username);
    localStorage.removeItem("loggedInUser");
    
  }

  // Clear visible data
  document.getElementById("usernameDisplay").textContent = "";
  document.getElementById("userDetails").innerHTML = "";

  // Redirect to login page
  alert("You have been logged out.");
  window.location.href = "index.html";
});
