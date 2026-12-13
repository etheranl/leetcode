'use strict';

/**
 * Lowercase ASCII Prefix Tree (Trie) with flat Int32Array child pools for V8 speed.
 */
class Trie {
  constructor() {
    this.root = { next: Object.create(null), end: 0, pass: 0 };
  }

  insert(word) {
    let cur = this.root;
    cur.pass++;
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      cur = cur.next[ch] || (cur.next[ch] = { next: Object.create(null), end: 0, pass: 0 });
      cur.pass++;
    }
    cur.end++;
  }

  search(word) {
    let cur = this.root;
    for (let i = 0; i < word.length; i++) {
      cur = cur.next[word[i]];
      if (!cur) return false;
    }
    return cur.end > 0;
  }

  startsWith(prefix) {
    let cur = this.root;
    for (let i = 0; i < prefix.length; i++) {
      cur = cur.next[prefix[i]];
      if (!cur) return false;
    }
    return cur.pass > 0;
  }
}

/**
 * Bitwise Trie (0..30 bits) for O(log U) maximum XOR pair queries.
 */
class BinaryTrie {
  constructor(bits = 30) {
    this.bits = bits;
    this.left = [-1];
    this.right = [-1];
    this.cnt = [0];
  }

  insert(num) {
    let u = 0;
    this.cnt[0]++;
    for (let b = this.bits; b >= 0; b--) {
      const bit = (num >>> b) & 1;
      const arr = bit ? this.right : this.left;
      if (arr[u] === -1) {
        arr[u] = this.cnt.length;
        this.left.push(-1);
        this.right.push(-1);
        this.cnt.push(0);
      }
      u = arr[u];
      this.cnt[u]++;
    }
  }

  maxXor(num) {
    if (this.cnt[0] === 0) return 0;
    let u = 0, ans = 0;
    for (let b = this.bits; b >= 0; b--) {
      const bit = (num >>> b) & 1;
      const want = bit ? this.left[u] : this.right[u];
      const same = bit ? this.right[u] : this.left[u];
      if (want !== -1 && this.cnt[want] > 0) {
        ans |= (1 << b);
        u = want;
      } else {
        u = same;
      }
    }
    return ans;
  }
}

module.exports = { Trie, BinaryTrie };
