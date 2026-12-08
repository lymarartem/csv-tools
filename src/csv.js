/**
 * Parses CSV text (RFC 4180, comma-separated) into an array of rows of strings.
 * Records may end with CRLF or LF; line breaks inside quoted fields are kept as is.
 *
 * @param {string} text
 * @returns {string[][]}
 * @throws {SyntaxError} on an unclosed quoted field or text after a closing quote
 */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let i = 0;

  while (i < text.length) {
    let field = '';

    if (text[i] === '"') {
      i++;
      for (;;) {
        const quote = text.indexOf('"', i);
        if (quote === -1) throw new SyntaxError('Unclosed quoted field');
        field += text.slice(i, quote);
        i = quote + 1;
        if (text[i] !== '"') break;
        field += '"';
        i++;
      }
    } else {
      const start = i;
      while (i < text.length && text[i] !== ',' && text[i] !== '\n' && !text.startsWith('\r\n', i)) {
        i++;
      }
      field = text.slice(start, i);
    }

    row.push(field);

    if (text[i] === ',') {
      i++;
      // A comma at the very end of input is followed by one empty field.
      if (i === text.length) row.push('');
    } else if (i < text.length) {
      if (text.startsWith('\r\n', i)) i += 2;
      else if (text[i] === '\n') i++;
      else throw new SyntaxError(`Unexpected character after closing quote at position ${i}`);
      rows.push(row);
      row = [];
    }
  }

  // The last record may have no trailing line break.
  if (row.length > 0) rows.push(row);

  return rows;
}
