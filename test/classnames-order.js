// Run with node test/classnames-order.js after building the plugin.
const assert = require('node:assert/strict');
const { Linter } = require('eslint');
const rule = require('../dist/rules/classnames-order').default;

const linter = new Linter();
linter.defineRule('classnames-order', rule);
const config = {
  parserOptions: { ecmaVersion: 2020, ecmaFeatures: { jsx: true } },
  rules: { 'classnames-order': 'error' },
};

function sort(classes) {
  return linter.verifyAndFix(`<div className='${classes}' />`, config);
}

const plain = sort('hover:p-2 hover:m-2');
assert.equal(plain.output, "<div className='hover:m-2 hover:p-2' />");
assert.deepEqual(plain.messages, []);
assert.equal(sort('hover:m-2 hover:p-2').fixed, false);

const grouped = sort('hover:(p-2 m-2)');
assert.equal(grouped.output, "<div className='hover:(m-2 p-2)' />");
assert.deepEqual(grouped.messages, []);
