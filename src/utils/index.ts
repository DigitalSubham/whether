export function isFresh(timestamp: Date) {
  const TEN_MIN = 10 * 60 * 1000;
  return Date.now() - new Date(timestamp).getTime() < TEN_MIN;
}
