export function formatCooldown(seconds) {
  const total = Math.max(0, Math.ceil(seconds));

  if (total >= 3600) {
    const hours = Math.floor(total / 3600);

    const minutes = Math.floor((total % 3600) / 60);

    return `${hours}h ${minutes}m`;
  }

  if (total >= 60) {
    const minutes = Math.floor(total / 60);
    const remaining = total % 60;

    return `${minutes}m ${remaining}s`;
  }

  return `${total}s`;
}
