// react-router gives every page opened by a full load the same key, "default",
// and since 7.14.1 it applies the scroll position saved under that key. Without
// a key of its own, a newly opened page starts where the previous one was left.
export function giveHistoryEntryItsOwnKey() {
  const [navigation] = performance.getEntriesByType("navigation");
  const isNewVisit = navigation?.type === "navigate";
  const entryState = window.history.state;

  // A link to the page already open is a new visit, but keeps the old state.
  if (entryState?.key && !isNewVisit) return;

  const key = `load-${performance.timeOrigin}`;
  window.history.replaceState({ ...entryState, key }, "");
}
