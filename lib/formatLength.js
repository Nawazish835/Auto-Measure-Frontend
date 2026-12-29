export function formatLength(cm, unit) {
  if (cm == null) return "-";
  if (unit === "m") return `${(cm / 100).toFixed(2)} m`;
  if (unit === "in") return `${(cm / 2.54).toFixed(1)} in`;
  if (unit === "ft") {
    const totalIn = cm / 2.54;
    const ft = Math.floor(totalIn / 12);
    const inches = Math.round(totalIn % 12);
    return `${ft}' ${inches}"`;
  }
  return `${cm.toFixed(1)} cm`;
}
