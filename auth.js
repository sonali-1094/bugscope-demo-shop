function login(password) {
  return typeof password === "string" && password.length > 0;
}
