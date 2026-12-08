import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv } from '../src/csv.js';

test('quoted field with commas inside', () => {
  assert.deepEqual(parseCsv('a,"b,c",d\n'), [['a', 'b,c', 'd']]);
});

test('escaped quotes', () => {
  assert.deepEqual(parseCsv('"say ""hi""","""",""\n'), [['say "hi"', '"', '']]);
});

test('line breaks inside a quoted field', () => {
  assert.deepEqual(parseCsv('"one\ntwo","three\r\nfour"\n'), [['one\ntwo', 'three\r\nfour']]);
});

test('CRLF line endings', () => {
  assert.deepEqual(parseCsv('a,b\r\nc,d\r\n'), [['a', 'b'], ['c', 'd']]);
});

test('LF line endings', () => {
  assert.deepEqual(parseCsv('a,b\nc,d\n'), [['a', 'b'], ['c', 'd']]);
});

test('last line without a line break', () => {
  assert.deepEqual(parseCsv('a,b\nc,d'), [['a', 'b'], ['c', 'd']]);
  assert.deepEqual(parseCsv('a,"b"'), [['a', 'b']]);
});

test('empty fields and empty input', () => {
  assert.deepEqual(parseCsv(''), []);
  assert.deepEqual(parseCsv(',a,\n'), [['', 'a', '']]);
  assert.deepEqual(parseCsv('a,'), [['a', '']]);
});

test('malformed quoting throws', () => {
  assert.throws(() => parseCsv('"abc'), SyntaxError);
  assert.throws(() => parseCsv('"abc"d'), SyntaxError);
});
