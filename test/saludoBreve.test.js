'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { saludoBreve } = require('../src/saludoBreve.js');

test("AC-01.01.1 · saludoBreve('Ana') devuelve 'Hola, Ana'", () => {
  assert.equal(saludoBreve('Ana'), 'Hola, Ana');
});

test("AC-01.01.1 · saludoBreve('Luz') devuelve exactamente 'Hola, Luz', sin punto final ni espacios adicionales", () => {
  assert.equal(saludoBreve('Luz'), 'Hola, Luz');
});
