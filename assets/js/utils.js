export function formatDateToFrench(dateString) {
  if (!dateString || dateString === "N/A") return "Date inconnue";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  const day = String(parsed.getDate()).padStart(2, "0");
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const year = parsed.getFullYear();
  return `${day}/${month}/${year}`;
}

export function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
