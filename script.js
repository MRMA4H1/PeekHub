// LOGIN
function login() {
  let name = document.getElementById("nameInput").value;

  if(name.trim() !== "") {
    localStorage.setItem("peekhub_user", name);
    showApp();
  }
}

// SHOW APP
function showApp() {
  let user = localStorage.getItem("peekhub_user");

  if(user) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("userName").innerText = user;
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("peekhub_user");
  location.reload();
}

// AUTO LOGIN
window.onload = function() {
  showApp();
};