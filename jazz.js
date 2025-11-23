const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  if(!email || !pass){
    alert("Please fill all fields!");
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("user"));
  if(!savedUser){
    alert("Please signup first!");
    return;
  }

  if(email === savedUser.email && pass === savedUser.pass){
    localStorage.setItem("loggedInName", savedUser.name);
    alert("Login successful!");
    window.location.href = "feed.html"; // redirect to feed
  } else {
    alert("Invalid Email or Password!");
  }
});
