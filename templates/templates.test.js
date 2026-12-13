'use strict';

const assert = require('assert');
const { BinaryHeap } = require('./heap');
const { DSU } = require('./dsu');
const { FenwickTree } = require('./fenwick');
const { SegmentTree, LazySegmentTree } = require('./segtree');
const { Trie, BinaryTrie } = require('./trie');
const { kmpSearch, zFunction, RollingHash } = require('./string');
const { dijkstra, topoSort, tarjanBridges, BinaryLiftingLCA } = require('./graph');
const { modPow, gcd, lcm, sievePrimes, Combinatorics } = require('./math');
const { lowerBound, upperBound, firstTrue, lastTrue } = require('./binary-search');
const { nextGreaterIndices, slidingWindowMax } = require('./monotonic');

// BinaryHeap
{
  const h = new BinaryHeap((a, b) => a - b);
  [5, 1, 4, 2, 3].forEach((x) => h.push(x));
  const out = [];
  while (!h.isEmpty()) out.push(h.pop());
  assert.deepStrictEqual(out, [1, 2, 3, 4, 5]);
}

// DSU
{
  const dsu = new DSU(5);
  assert.strictEqual(dsu.union(0, 1), true);
  assert.strictEqual(dsu.union(1, 2), true);
  assert.strictEqual(dsu.union(0, 2), false);
  assert.strictEqual(dsu.connected(0, 2), true);
  assert.strictEqual(dsu.components, 3);
}

// FenwickTree
{
  const bit = new FenwickTree(5);
  [2, 1, 3, 4, 5].forEach((v, i) => bit.add(i + 1, v));
  assert.strictEqual(bit.rangeSum(2, 4), 8);
  assert.strictEqual(bit.lowerBound(6), 3);
}

// SegmentTree & LazySegmentTree
{
  const st = new SegmentTree([1, 3, 5, 7, 9], (a, b) => Math.max(a, b), -Infinity);
  assert.strictEqual(st.query(1, 3), 7);
  st.update(2, 12);
  assert.strictEqual(st.query(1, 3), 12);

  const lst = new LazySegmentTree(6);
  lst.rangeAdd(1, 4, 3);
  lst.rangeAdd(2, 5, 2);
  assert.strictEqual(lst.rangeQuery(0, 5), 20);
  assert.strictEqual(lst.rangeQuery(2, 4), 15);
}

// Trie & BinaryTrie
{
  const t = new Trie();
  t.insert('apple');
  assert.strictEqual(t.search('apple'), true);
  assert.strictEqual(t.search('app'), false);
  assert.strictEqual(t.startsWith('app'), true);

  const bt = new BinaryTrie();
  [3, 10, 5, 25, 2, 8].forEach((x) => bt.insert(x));
  assert.strictEqual(bt.maxXor(5), 28);
}

// String algorithms
{
  assert.deepStrictEqual(kmpSearch('ababcababa', 'aba'), [0, 5, 7]);
  assert.deepStrictEqual([...zFunction('aabxaab')], [0, 1, 0, 0, 3, 1, 0]);
  const rh = new RollingHash('abcabc');
  assert.strictEqual(rh.get(0, 3), rh.get(3, 6));
  assert.notStrictEqual(rh.get(0, 2), rh.get(1, 3));
}

// Graph algorithms
{
  const adj = [[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []];
  assert.deepStrictEqual([...dijkstra(4, adj, 0)], [0, 3, 1, 4]);
  assert.deepStrictEqual(topoSort(4, [[0, 1], [0, 2], [1, 3], [2, 3]]), [0, 1, 2, 3]);
  assert.deepStrictEqual(topoSort(2, [[0, 1], [1, 0]]), []);
  assert.deepStrictEqual(tarjanBridges(4, [[0, 1], [1, 2], [2, 0], [1, 3]]), [[1, 3]]);
  const lca = new BinaryLiftingLCA(5, [[0, 1], [0, 2], [1, 3], [1, 4]]);
  assert.strictEqual(lca.lca(3, 4), 1);
  assert.strictEqual(lca.lca(3, 2), 0);
}

// Math
{
  assert.strictEqual(modPow(2, 10), 1024n);
  assert.strictEqual(gcd(48, 18), 6);
  assert.strictEqual(lcm(12, 18), 36);
  assert.deepStrictEqual(sievePrimes(20), [2, 3, 5, 7, 11, 13, 17, 19]);
  const comb = new Combinatorics(20);
  assert.strictEqual(comb.nCr(10, 3), 120);
}

// Binary search & Monotonic
{
  assert.strictEqual(lowerBound([1, 2, 2, 4], 2), 1);
  assert.strictEqual(upperBound([1, 2, 2, 4], 2), 3);
  assert.strictEqual(firstTrue(1, 1e12, (x) => x * x >= 1e18), 1e9);
  assert.strictEqual(lastTrue(1, 100, (x) => x * x <= 50), 7);
  assert.deepStrictEqual([...nextGreaterIndices([2, 1, 2, 4, 3])], [3, 2, 3, -1, -1]);
  assert.deepStrictEqual(slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7]);
}

console.log('ALL TEMPLATE TESTS PASSED');
