const loginUsers = {
  validUser: {
    username: "testuser@example.com",
    password: "Password123"
  },
  invalidUser: {
    username: "wronguser@example.com",
    password: "wrongpass"
  },
  emptyCredentials: {
    username: "",
    password: ""
  }
};

const errorMessages = {
  invalidEmail: "Invalid email format",
  invalidCredentials: "Invalid credentials",
  requiredFields: "Email and password are required"
};

module.exports = { loginUsers, errorMessages };