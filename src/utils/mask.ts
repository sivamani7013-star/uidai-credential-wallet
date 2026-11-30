
export function maskSensitiveValue(value: string): string {
  const visibleCharacters = Math.min(4, [...value].filter((character) => /[a-z0-9]/i.test(character)).length);
  let remainingToMask = [...value].filter((character) => /[a-z0-9]/i.test(character)).length - visibleCharacters;
  return [...value].map((character) => {
    if (!/[a-z0-9]/i.test(character)) return character;
    if (remainingToMask > 0) { remainingToMask -= 1; return '•'; }
    return character;
  }).join('');
}
