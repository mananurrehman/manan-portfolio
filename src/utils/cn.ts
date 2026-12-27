export function cn(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ");
}
