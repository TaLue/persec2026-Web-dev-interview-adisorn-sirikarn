/**
 * Q2: Natural Sort
 * เรียง array of string โดยเปรียบเทียบส่วนตัวอักษรแบบ lexicographic
 * และส่วนตัวเลขแบบ numeric (เช่น TH2 < TH19)
 */

function splitIntoChunks(s: string): Array<string | number> {
  const parts = s.match(/[a-zA-Z]+|\d+/g) ?? [];
  return parts.map((part) => (/^\d+$/.test(part) ? Number(part) : part));
}

export function naturalSort(arr: string[]): string[] {
  return [...arr].sort((a, b) => {
    const chunksA = splitIntoChunks(a);
    const chunksB = splitIntoChunks(b);
    const len = Math.min(chunksA.length, chunksB.length);

    for (let i = 0; i < len; i++) {
      const ca = chunksA[i];
      const cb = chunksB[i];

      if (typeof ca === "number" && typeof cb === "number") {
        if (ca !== cb) return ca - cb;
      } else {
        const sa = String(ca).toLowerCase();
        const sb = String(cb).toLowerCase();
        if (sa < sb) return -1;
        if (sa > sb) return 1;
      }
    }

    return chunksA.length - chunksB.length;
  });
}
