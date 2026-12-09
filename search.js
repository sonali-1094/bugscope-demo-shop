function search(query, items) {
  return items.filter(item => String(item).includes(String(query)));
}
