export function getImageUrl(person) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}`;
}
