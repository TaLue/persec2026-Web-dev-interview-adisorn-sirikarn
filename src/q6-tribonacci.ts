export function tribonacci(start: number[], n: number): number[] {
  if (n === 0) return [];

  const result: number[] = [...start];

  while (result.length < n) {
    const len = result.length;
    const a = len >= 1 ? result[len - 1] : 0;
    const b = len >= 2 ? result[len - 2] : 0;
    const c = len >= 3 ? result[len - 3] : 0;
    result.push(a + b + c);
  }

  return result.slice(0, n);
}
