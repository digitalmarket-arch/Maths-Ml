// Reads the tables of plan/glossary.md. Used by the glossary test and by the Hindi test.

// Splits one table line into its cells. "\|" inside a cell is a real bar.
export function cells(line) {
  return line.trim().slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.replaceAll('\\|', '|').trim());
}

// The rows of every table in one part («A» to «H»), without the head rows.
export function planTable(text, part) {
  const start = text.indexOf(`\n## ${part}. `);
  const end = text.indexOf('\n## ', start + 1);
  const lines = text.slice(start, end === -1 ? undefined : end).split('\n');
  const rows = [];
  lines.forEach((line, i) => {
    const isRule = (l) => /^\|(\s*:?-+:?\s*\|)+$/.test(l ?? '');
    if (line.startsWith('|') && !isRule(line) && !isRule(lines[i + 1])) rows.push(cells(line));
  });
  return rows;
}
