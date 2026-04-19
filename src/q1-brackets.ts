export function isValidBrackets(s: string): boolean {
  const stack: string[] = [];
  const closeToOpen: Record<string, string> = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  const openings = new Set(["(", "[", "{"]);

  for (const char of s) {
    if (openings.has(char)) {
      stack.push(char);
    } else if (closeToOpen[char] !== undefined) {
      if (stack.pop() !== closeToOpen[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}
