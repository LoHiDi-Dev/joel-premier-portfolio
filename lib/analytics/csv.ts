function escapeCsv(value: string): string {
  const sanitized = value.replace(/^[=+\-@]+/, "");
  if (/[",\n]/.test(sanitized)) {
    return `"${sanitized.replace(/"/g, '""')}"`;
  }
  return sanitized;
}

export function toCsv(headers: string[], rows: Array<Array<string | number | null | undefined>>): string {
  const lines = [
    headers.map((header) => escapeCsv(header)).join(","),
    ...rows.map((row) =>
      row.map((cell) => escapeCsv(cell == null ? "" : String(cell))).join(","),
    ),
  ];
  return `${lines.join("\n")}\n`;
}
