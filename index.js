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
