'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parse } = require('../src/parse');

test('simple rows', () => {
  assert.deepEqual(parse('a,b,c\n1,2,3\n'), [['a', 'b', 'c'], ['1', '2', '3']]);
});

test('quoted field with commas', () => {
  assert.deepEqual(parse('"a,b",c\n'), [['a,b', 'c']]);
});

test('escaped quotes', () => {
  assert.deepEqual(parse('"he said ""hi""",x\n'), [['he said "hi"', 'x']]);
});

test('newline inside quoted field', () => {
  assert.deepEqual(parse('"line1\nline2",b\nc,d\n'), [['line1\nline2', 'b'], ['c', 'd']]);
  assert.deepEqual(parse('"l1\r\nl2",b\r\n'), [['l1\r\nl2', 'b']]);
});

test('CRLF line endings', () => {
  assert.deepEqual(parse('a,b\r\n1,2\r\n'), [['a', 'b'], ['1', '2']]);
});

test('LF line endings', () => {
  assert.deepEqual(parse('a,b\n1,2\n'), [['a', 'b'], ['1', '2']]);
});

test('last line without trailing newline', () => {
  assert.deepEqual(parse('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(parse('a,b\r\n1,"x"'), [['a', 'b'], ['1', 'x']]);
});

test('empty fields and empty input', () => {
  assert.deepEqual(parse('a,,c\n,\n'), [['a', '', 'c'], ['', '']]);
  assert.deepEqual(parse(''), []);
  assert.deepEqual(parse('""'), [['']]);
});

test('unterminated quote throws', () => {
  assert.throws(() => parse('"abc'), /Unterminated/);
});
