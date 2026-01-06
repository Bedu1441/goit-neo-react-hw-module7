export const selectContacts = (state) => state.contacts.items;
export const selectNameFilter = (state) => state.filters.name;

export const selectFilteredContacts = (state) => {
  const items = selectContacts(state);
  const filter = selectNameFilter(state).toLowerCase().trim();

  if (!filter) return items;

  return items.filter((c) => c.name.toLowerCase().includes(filter));
};
