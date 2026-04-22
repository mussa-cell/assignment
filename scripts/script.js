let loginBtn = document.getElementById('loginBtn');

function login() {
  let user = document.getElementById('user').value;
  let password = document.getElementById('password').value;

  if(user == "controller" && password == "admin1234"){
    window.location = "pages/controller.php";
  }
  else if(user =="customer" && password == "1234"){
    window.location = "pages/sales.php";
  }
  else{
    alert("Invalid credentials. Check your username and password. or if your`re a developer check script.js for the correct credentials.  ");  
  }

  console.log(user);
  console.log(password);
}

loginBtn.addEventListener('click', login);   