let signupName = document.getElementById("signupName");
let signupEmail = document.getElementById("signupEmail");
let signupPass  = document.getElementById("signupPass");
let signupBtn   = document.getElementById("signupBtn");

signupBtn.addEventListener("click", () => {
  const name  = signupName.value.trim();
  const email = signupEmail.value.trim();
  const pass  = signupPass.value.trim();

  if (!name || !email || !pass) {
    alert("Please fill all fields!");
    return;
  }

  
  const user = { name, email, pass };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful!");


  window.location.href = "login.html";
});
