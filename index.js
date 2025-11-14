function signup(userName) {
  let users = ["sri", "varshini", "admin"];
  if (users.includes(userName)) {
    return "User Already Registered, Please Login";
  } else {
    users.push(userName);
    return "Signup Successful, Please Login";
  }
}

console.log(signup("sri"));       // User Already Registered, Please Login
console.log(signup("newUser"));   // Signup Successful, Please Login
function login(userName, password) {
  let users = ["sri", "varshini", "admin"];
  if (!users.includes(userName)) {
    return "User Not Found, Please Signup";
  } else if (password === "Emp@123") {
    return "Login Successful...";
  } else {
    return "Wrong Password....";
  }
}

console.log(login("sri", "Emp@123"));     // Login Successful...
console.log(login("sri", "wrongPass"));   // Wrong Password....
console.log(login("guest", "Emp@123"));   // User Not Found, Please Signup
