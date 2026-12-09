'use strict';

/**
 * Parse CSV text into an array of rows (arrays of strings).
 * Supports quoted fields (commas, newlines, escaped "" quotes), CRLF/LF,
 * and a last line without a trailing newline.
 */
function parse(text, { delimiter = ',' } = {}) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  let touched = false; // current row has any content

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
      touched = true;
    } else if (c === delimiter) {
      row.push(field);
      field = '';
      touched = true;
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      touched = false;
    } else {
      field += c;
      touched = true;
    }
  }
  if (inQuotes) throw new Error('Unterminated quoted field');
  if (touched) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

module.exports = { parse };
