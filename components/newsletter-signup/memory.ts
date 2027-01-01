// Remembers things in the browser. Some browsers block this, so there's a backup
// that lasts until the page is reloaded.
const backup = new Map<string, string>();

// "visit" lasts until the tab is closed. "always" stays after that.
type Duration = "visit" | "always";

function getStorage(duration: Duration) {
  return duration === "visit" ? sessionStorage : localStorage;
}

export function remember(duration: Duration, key: string, value: string) {
  backup.set(key, value);
  try {
    getStorage(duration).setItem(key, value);
  } catch {
    // The backup has it.
  }
}

export function recall(duration: Duration, key: string) {
  try {
    return getStorage(duration).getItem(key) ?? backup.get(key);
  } catch {
    return backup.get(key);
  }
}
