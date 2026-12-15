import { useSyncExternalStore } from "react";

// The Network Information API exists only in Chromium browsers; elsewhere Save-Data reads as off.
const connection = navigator.connection;

function subscribeToSaveData(onChange) {
  if (!connection) {
    return () => {};
  }
  connection.addEventListener("change", onChange);
  return () => connection.removeEventListener("change", onChange);
}

function getPrefersSaveData() {
  return connection?.saveData === true;
}

export function usePrefersSaveData() {
  return useSyncExternalStore(subscribeToSaveData, getPrefersSaveData);
}
