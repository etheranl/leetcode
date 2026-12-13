'use strict';

const LINK = 'const link = (vals) => { const nodes = vals.map((v) => new ListNode(v)); nodes.forEach((n, i) => { n.next = nodes[i + 1] || null; }); return nodes; };';

const NEXT_TREE = `(target, [arr]) => {
  globalThis._Node = function (val, left, right, next) {
    this.val = val === undefined ? null : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
    this.next = next === undefined ? null : next;
  };
  let root = null;
  if (arr.length && arr[0] !== null) {
    root = new _Node(arr[0]);
    const q = [root];
    for (let qi = 0, i = 1; qi < q.length && i < arr.length; qi++) {
      if (i < arr.length && arr[i] !== null) { q[qi].left = new _Node(arr[i]); q.push(q[qi].left); }
      i++;
      if (i < arr.length && arr[i] !== null) { q[qi].right = new _Node(arr[i]); q.push(q[qi].right); }
      i++;
    }
  }
  const out = [];
  for (let level = target(root); level;) {
    let below = null;
    for (let n = level; n; n = n.next) {
      out.push(n.val);
      if (!below) below = n.left || n.right;
    }
    out.push('#');
    level = below;
  }
  return out;
}`;

const GRAPH = `(target, [adj]) => {
  globalThis._Node = function (val, neighbors) {
    this.val = val === undefined ? 0 : val;
    this.neighbors = neighbors === undefined ? [] : neighbors;
  };
  const nodes = adj.map((_, i) => new _Node(i + 1));
  adj.forEach((ns, i) => { nodes[i].neighbors = ns.map((v) => nodes[v - 1]); });
  const r = target(nodes[0] || null);
  if (!r) return [];
  const seen = new Map([[r.val, r]]), queue = [r], originals = new Set(nodes);
  for (let qi = 0; qi < queue.length; qi++) {
    if (originals.has(queue[qi])) return 'NOT A DEEP COPY';
    for (const nb of queue[qi].neighbors) {
      if (!seen.has(nb.val)) { seen.set(nb.val, nb); queue.push(nb); }
    }
  }
  return [...seen.keys()].sort((x, y) => x - y).map((v) => seen.get(v).neighbors.map((nb) => nb.val));
}`;

const RANDOM_LIST = `(target, [arr]) => {
  globalThis._Node = function (val, next, random) { this.val = val; this.next = next; this.random = random; };
  const nodes = arr.map(([v]) => new _Node(v, null, null));
  nodes.forEach((n, i) => { n.next = nodes[i + 1] || null; n.random = arr[i][1] === null ? null : nodes[arr[i][1]]; });
  const copies = [];
  for (let n = target(nodes[0] || null); n; n = n.next) copies.push(n);
  if (copies.some((n) => nodes.includes(n))) return 'NOT A DEEP COPY';
  return copies.map((n) => [n.val, n.random ? copies.indexOf(n.random) : null]);
}`;

const CYCLE = `(target, [arr, pos]) => {
  ${LINK}
  const nodes = link(arr);
  if (pos >= 0 && nodes.length) nodes[nodes.length - 1].next = nodes[pos];
  return target(nodes[0] || null);
}`;

const CYCLE_ENTRY = `(target, [arr, pos]) => {
  ${LINK}
  const nodes = link(arr);
  if (pos >= 0 && nodes.length) nodes[nodes.length - 1].next = nodes[pos];
  const r = target(nodes[0] || null);
  return r ? 'tail connects to node index ' + nodes.indexOf(r) : 'no cycle';
}`;

const INTERSECT = `(target, [intersectVal, a, b, skipA, skipB]) => {
  ${LINK}
  const na = link(a), nb = link(intersectVal ? b.slice(0, skipB) : b);
  const joint = intersectVal ? na[skipA] : null;
  if (joint && nb.length) nb[nb.length - 1].next = joint;
  const r = target(na[0] || null, nb.length ? nb[0] : joint);
  if (!r) return 'No intersection';
  return r === joint ? "Intersected at '" + r.val + "'" : 'WRONG NODE';
}`;

const LCA = `(target, [arr, p, q]) => {
  const root = __lc.toTree(arr);
  const find = (v) => {
    const stack = [root];
    while (stack.length) {
      const n = stack.pop();
      if (!n) continue;
      if (n.val === v) return n;
      stack.push(n.left, n.right);
    }
    return null;
  };
  const r = target(root, find(p), find(q));
  return r ? r.val : null;
}`;

const DELETE_NODE = `(target, [arr, v]) => {
  const head = __lc.toList(arr);
  let node = head;
  while (node && node.val !== v) node = node.next;
  target(node);
  return __lc.fromList(head);
}`;

const FIRST_BAD = { entry: 'solution', run: '(target, [n, bad]) => target((v) => v >= bad)(n)' };

const PEEKING = {
  design: true,
  run: `(target, [names, argv]) => {
    const arr = argv[0][0];
    let i = 0;
    const it = new target({ hasNext: () => i < arr.length, next: () => arr[i++] });
    const out = [null];
    for (let k = 1; k < names.length; k++) {
      const r = it[names[k]](...argv[k]);
      out.push(r === undefined ? null : r);
    }
    return out;
  }`,
};

const CODEC_TREE = { entry: 'serialize', run: '(target, [arr]) => __lc.fromTree(deserialize(target(__lc.toTree(arr))))' };

const NESTED = `globalThis.NestedInteger = function () {
    let value = null;
    const list = [];
    this.isInteger = () => value !== null;
    this.getInteger = () => value;
    this.setInteger = (v) => { value = v; };
    this.add = (elem) => { list.push(elem); };
    this.getList = () => list;
  };
  const toNested = (x) => {
    const ni = new NestedInteger();
    if (typeof x === 'number') ni.setInteger(x);
    else for (const y of x) ni.add(toNested(y));
    return ni;
  };
  const fromNested = (ni) => (ni.isInteger() ? ni.getInteger() : ni.getList().map(fromNested));`;

const NESTED_ITERATOR = {
  entry: 'NestedIterator',
  run: `(target, [arr]) => {
  ${NESTED}
  const it = new target(arr.map(toNested));
  const out = [];
  while (it.hasNext()) out.push(it.next());
  return out;
}`,
};

const MINI_PARSER = `(target, [s]) => {
  ${NESTED}
  return fromNested(target(s));
}`;

const GUESS = '(target, [n, pick]) => { globalThis.guess = (num) => (num > pick ? -1 : num < pick ? 1 : 0); return target(n); }';

const NARY_DEF = `globalThis._Node = function (val, children) { this.val = val; this.children = children; };
  const toNary = (arr) => {
    if (!arr.length) return null;
    const root = new _Node(arr[0], []), queue = [root];
    for (let i = 2, qi = 0; i < arr.length; i++) {
      if (arr[i] === null) { qi++; continue; }
      const node = new _Node(arr[i], []);
      queue[qi].children.push(node);
      queue.push(node);
    }
    return root;
  };`;

const NARY = `(target, [arr]) => {
  ${NARY_DEF}
  return target(toNary(arr));
}`;

const QUAD_LIB = `globalThis._Node = function (val, isLeaf, topLeft, topRight, bottomLeft, bottomRight) {
    this.val = val;
    this.isLeaf = isLeaf;
    this.topLeft = topLeft;
    this.topRight = topRight;
    this.bottomLeft = bottomLeft;
    this.bottomRight = bottomRight;
  };
  const fromQuad = (arr) => {
    const make = (e) => (e ? new _Node(e[1] === 1, e[0] === 1, null, null, null, null) : null);
    const root = make(arr[0]), queue = root ? [root] : [];
    for (let qi = 0, i = 1; qi < queue.length && i < arr.length; qi++) {
      const kids = [0, 1, 2, 3].map(() => make(i < arr.length ? arr[i++] : null));
      [queue[qi].topLeft, queue[qi].topRight, queue[qi].bottomLeft, queue[qi].bottomRight] = kids;
      for (const kid of kids) if (kid) queue.push(kid);
    }
    return root;
  };
  const toQuad = (root) => {
    const out = [], queue = [root];
    for (let qi = 0; qi < queue.length; qi++) {
      const n = queue[qi];
      if (!n) { out.push(null); continue; }
      out.push([n.isLeaf ? 1 : 0, n.val ? 1 : 0]);
      queue.push(n.topLeft, n.topRight, n.bottomLeft, n.bottomRight);
    }
    while (out.length && out[out.length - 1] === null) out.pop();
    return out;
  };`;

const QUAD = `(target, [grid]) => {
  ${QUAD_LIB}
  return toQuad(target(grid));
}`;

const QUAD_OR = `(target, [a, b]) => {
  ${QUAD_LIB}
  return toQuad(target(fromQuad(a), fromQuad(b)));
}`;

const TINY_URL = { entry: 'encode', run: '(target, [url]) => decode(target(url))' };

const MULTILEVEL = `(target, [arr]) => {
  globalThis._Node = function (val, prev, next, child) { this.val = val; this.prev = prev; this.next = next; this.child = child; };
  let i = 0, head = null, parentLevel = null;
  while (i < arr.length) {
    let nulls = 0;
    while (i < arr.length && arr[i] === null) { nulls++; i++; }
    const nodes = [];
    while (i < arr.length && arr[i] !== null) nodes.push(new _Node(arr[i++], null, null, null));
    if (!nodes.length) break;
    nodes.forEach((n, k) => { if (k) { n.prev = nodes[k - 1]; nodes[k - 1].next = n; } });
    if (!head) head = nodes[0]; else parentLevel[nulls - 1].child = nodes[0];
    parentLevel = nodes;
  }
  const out = [];
  for (let n = target(head), p = null; n; p = n, n = n.next) {
    if (n.child || n.prev !== p) return 'BAD LINKS';
    out.push(n.val);
  }
  return out;
}`;

const RAND10 = {
  run: `(target, [n]) => {
  globalThis.rand7 = () => 1 + Math.floor(Math.random() * 7);
  for (let i = 0; i < Math.max(n, 2000); i++) {
    const v = target();
    if (!Number.isInteger(v) || v < 1 || v > 10) return 'out of range: ' + v;
  }
  return 'valid';
}`,
  expect: 'valid',
};

const EMP_IMP = {
  entry: 'GetImportance',
  run: `(target, [emps, id]) => target(emps.map(([eid, importance, subordinates]) => ({ id: eid, importance, subordinates })), id)`,
};

const GUESS_WORD = `(target, [secret, words, allowed]) => {
  const set = new Set(words);
  let calls = 0, found = false;
  const master = {
    guess(w) {
      calls++;
      if (!set.has(w)) return -1;
      let m = 0;
      for (let i = 0; i < 6; i++) if (w[i] === secret[i]) m++;
      if (m === 6) found = true;
      return m;
    },
  };
  target(words.slice(), master);
  return found && calls <= allowed ? 'You guessed the secret word correctly.' : 'Either you took too many guesses, or you did not find the secret word.';
}`;

const DIST_K = `(target, [arr, tv, k]) => {
  const root = __lc.toTree(arr);
  const stack = [root];
  let node = null;
  while (stack.length) {
    const n = stack.pop();
    if (!n) continue;
    if (n.val === tv) { node = n; break; }
    stack.push(n.left, n.right);
  }
  return target(root, node, k);
}`;

const MOUNTAIN = `(target, [arr, tv]) => {
  let calls = 0;
  const ma = {
    get(i) {
      if (++calls > 100) throw new Error('exceeded 100 get() calls');
      return arr[i];
    },
    length() { return arr.length; },
  };
  return target(tv, ma);
}`;

const CUSTOM_EQ = `(target, [fid, z]) => {
  const fns = { 1: (x, y) => x + y, 2: (x, y) => x * y };
  return target({ f: fns[fid] || ((x, y) => x + y) }, z);
}`;

const CLONE_TARGET = `(target, [arr, tv]) => {
  const orig = __lc.toTree(arr), cloned = __lc.toTree(arr);
  const origSet = new Set();
  let t = null;
  const s = [orig];
  while (s.length) {
    const n = s.pop();
    if (!n) continue;
    origSet.add(n);
    if (n.val === tv) t = n;
    s.push(n.left, n.right);
  }
  const r = target(orig, cloned, t);
  if (!r || origSet.has(r)) return 'NOT IN CLONED';
  return r.val;
}`;

module.exports = {
  116: NEXT_TREE,
  117: NEXT_TREE,
  133: GRAPH,
  138: RANDOM_LIST,
  141: CYCLE,
  142: CYCLE_ENTRY,
  160: INTERSECT,
  235: LCA,
  236: LCA,
  237: DELETE_NODE,
  278: FIRST_BAD,
  284: PEEKING,
  297: CODEC_TREE,
  341: NESTED_ITERATOR,
  374: GUESS,
  380: { random: ['getRandom'] },
  381: { random: ['getRandom'] },
  382: { random: ['getRandom'] },
  384: { random: ['shuffle'] },
  385: MINI_PARSER,
  398: { random: ['pick'] },
  427: QUAD,
  429: NARY,
  430: MULTILEVEL,
  449: CODEC_TREE,
  470: RAND10,
  478: { random: ['randPoint'] },
  497: { random: ['pick'] },
  519: { random: ['flip'] },
  528: { random: ['pickIndex'] },
  535: TINY_URL,
  558: QUAD_OR,
  559: NARY,
  589: NARY,
  590: NARY,
  690: EMP_IMP,
  710: { random: ['pick'] },
  843: GUESS_WORD,
  863: DIST_K,
  1095: MOUNTAIN,
  1237: CUSTOM_EQ,
  1379: CLONE_TARGET,
};
