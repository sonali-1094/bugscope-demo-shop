function login(password) {
  return typeof password === "string" && password.trim().length > 0;
}
