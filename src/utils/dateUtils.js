export function formatDate(isoString) {
  const date = new Date(isoString);

  const day = String(date.getDate()).padStart(2, "0");
  const monthName = date.toLocaleString("id-ID", { month: "long" });
  const year = date.getFullYear();

  return `${day} ${monthName} ${year}`;
}

export function isoToInputDate(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
