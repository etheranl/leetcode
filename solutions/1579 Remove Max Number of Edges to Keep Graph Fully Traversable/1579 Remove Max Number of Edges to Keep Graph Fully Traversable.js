/**
 * @desc see:https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxNumEdgesToRemove = function(n, edges) {
  const alice = new UnionFind(n + 1);
  const bob = new UnionFind(n + 1);
  let removableEdges = 0;

  for (const [type, u, v] of edges) {
    if (type === 3) {
      const usedAlice = alice.union(u, v);
      const usedBob = bob.union(u, v);
      if (!usedAlice && !usedBob) {
        removableEdges++;
      }
    }
  }

  for (const [type, u, v] of edges) {
    if (type === 1) {
      if (!alice.union(u, v)) {
        removableEdges++;
      }
    } else if (type === 2) {
      if (!bob.union(u, v)) {
        removableEdges++;
      }
    }
  }

  return alice.components === 2 && bob.components === 2 ? removableEdges : -1;
};

class UnionFind {
  constructor(size) {
    this.parent = Array(size).fill().map((_, i) => i);
    this.rank = Array(size).fill(0);
    this.components = size;
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);
    if (rootX === rootY) return false;
    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    this.components--;
    return true;
  }
}
