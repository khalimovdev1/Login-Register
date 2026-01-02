// Show Password 
function showPassword() {
  const icon = document.querySelector(".toggle_password");
  let passInp = document.getElementById("pass_inp");


  if (passInp.type === "password") {
    passInp.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } 
  else {
    passInp.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}
