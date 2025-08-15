//return formatter string for UI
export default function formatter(num) {
  if (num == 0) return "00";
  if (num < 10) return "0" + String(num);
  return String(num);
}
