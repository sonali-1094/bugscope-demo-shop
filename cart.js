function total(price, discount) {
  return Math.max(0, Number((price - discount).toFixed(2)));
}
