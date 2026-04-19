type MatchPriority = 0 | 1 | 2;

function getMatchPriority(item: string, search: string): MatchPriority {
  const itemLower = item.toLowerCase();
  const searchLower = search.toLowerCase();
  const idx = itemLower.indexOf(searchLower);

  if (idx === 0) return 0; // starts with
  if (idx === itemLower.length - searchLower.length) return 2; // ends with
  return 1; // middle
}

export function autocomplete(
  search: string,
  items: string[],
  maxResult: number
): string[] {
  const searchLower = search.toLowerCase();

  const matched = items.filter((item) =>
    item.toLowerCase().includes(searchLower)
  );

  matched.sort((a, b) => {
    const pa = getMatchPriority(a, search);
    const pb = getMatchPriority(b, search);
    if (pa !== pb) return pa - pb;

    const idxA = a.toLowerCase().indexOf(searchLower);
    const idxB = b.toLowerCase().indexOf(searchLower);
    return idxA - idxB;
  });

  return matched.slice(0, maxResult);
}
