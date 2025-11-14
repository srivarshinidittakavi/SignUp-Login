function signup(userName) {
  let users = ["sri", "varshini", "admin"];
  if (users.includes(userName)) {
    return "User Already Registered, Please Login";
  } else {
    users.push(userName);
    return "Signup Successful, Please Login";
  }
}

console.log(signup("sri"));       
console.log(signup("newUser"));   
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

console.log(login("sri", "Emp@123"));     
console.log(login("sri", "wrongPass"));   
console.log(login("guest", "Emp@123"));   
