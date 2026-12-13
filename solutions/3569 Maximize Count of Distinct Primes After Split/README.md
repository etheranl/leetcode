# [3569. 分割数组后不同质数的最大数目 (Maximize Count of Distinct Primes After Split)](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`数学`、`数论`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/) · [源码文件](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.js)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组 <code>nums</code>，以及一个二维整数数组 <code>queries</code>，其中 <code>queries[i] = [idx, val]</code>。</p>

<p>对于每个查询：</p>

<ol>
	<li>更新 <code>nums[idx] = val</code>。</li>
	<li>选择一个满足&nbsp;<code>1 &lt;= k &lt; n</code>&nbsp;的整数 <code>k</code>&nbsp;，将数组分为非空前缀 <code>nums[0..k-1]</code> 和后缀 <code>nums[k..n-1]</code>，使得每部分中&nbsp;<strong>不同&nbsp;</strong>质数的数量之和 <strong>最大</strong> 。</li>
</ol>

<p><strong data-end="513" data-start="504">注意：</strong>每次查询对数组的更改将持续到后续的查询中。</p>

<p>返回一个数组，包含每个查询的结果，按给定的顺序排列。</p>

<p>质数是大于 1 的自然数，只有 1 和它本身两个因数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,3,1,2], queries = [[1,2],[3,3]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[3,4]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>初始时 <code>nums = [2, 1, 3, 1, 2]</code>。</li>
	<li>在第一次查询后，<code>nums = [2, 2, 3, 1, 2]</code>。将 <code>nums</code> 分为 <code>[2]</code> 和 <code>[2, 3, 1, 2]</code>。<code>[2]</code> 包含 1 个不同的质数，<code>[2, 3, 1, 2]</code> 包含 2 个不同的质数。所以此查询的答案是 <code>1 + 2 = 3</code>。</li>
	<li>在第二次查询后，<code>nums = [2, 2, 3, 3, 2]</code>。将 <code>nums</code> 分为 <code>[2, 2, 3]</code> 和 <code>[3, 2]</code>，其答案为 <code>2 + 2 = 4</code>。</li>
	<li>最终输出为 <code>[3, 4]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,4], queries = [[0,1]]</span></p>

<p><strong>输出:</strong> <span class="example-io">[0]</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>初始时 <code>nums = [2, 1, 4]</code>。</li>
	<li>在第一次查询后，<code>nums = [1, 1, 4]</code>。此时数组中没有质数，因此此查询的答案为 0。</li>
	<li>最终输出为 <code>[0]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= queries[i][0] &lt; nums.length</code></li>
	<li><code>1 &lt;= queries[i][1] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次修改后要最大化「前缀不同质数个数 + 后缀不同质数个数」。一个质数若同时出现在两侧会被算两次，只在一侧则一次。
>
> $n$、 $q$ 达 $5 \cdot 10^4$，需动态维护每个质数出现的最左、最右位置。分裂点 $k$ 的贡献可由这些端点用线段树（或分治）维护「跨过 $k$ 的质数能贡献 $1$ 还是 $2$」。修改后更新该质数的端点并查询全局最大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After each update we want to maximize distinct primes in a prefix plus those in the complementary suffix. A prime that occurs on both sides counts twice; on one side, once.
>
> $n,q \le 5 \cdot 10^4$, so keep the leftmost and rightmost index of every prime. The gain of a split $k$ depends on whether those endpoints straddle $k$, which a segment tree (or divide-and-conquer structure) can store. An update refreshes one prime’s endpoints and queries the global maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与修改查询 queries"]) --> A["筛质数并用有序表维护各质数下标集"]
    A --> B["线段树区间加维护跨端点质数额外贡献"]
    B --> C["读取修改先撤销旧质数端点区间贡献"]
    C --> D["更新元素并加入新质数端点区间贡献"]
    D --> E["查询全局分割点最大不同质数和"]
    E --> Z(["返回每次修改后的最大值"])
```

## 代码实现 / Implementation

> 源码：[3569 Maximize Count of Distinct Primes After Split.js](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumCount = function(nums, queries) {
  const n = nums.length;
  let maxVal = 2;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][1] > maxVal) maxVal = queries[i][1];
  }

  const isPrime = new Uint8Array(maxVal + 1).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= maxVal; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= maxVal; j += i) isPrime[j] = 0;
    }
  }

  const N = n - 1;
  const base = N > 1 ? 1 << (32 - Math.clz32(N - 1)) : 1;
  const tree = new Int32Array(base * 2);
  const lazy = new Int32Array(base);

  const apply = (x, delta) => {
    tree[x] += delta;
    if (x < base) lazy[x] += delta;
  };

  const pull = (x) => {
    while (x > 1) {
      x >>= 1;
      const mx = tree[x << 1] > tree[(x << 1) | 1] ? tree[x << 1] : tree[(x << 1) | 1];
      tree[x] = mx + lazy[x];
    }
  };

  const rangeAdd = (l, r, delta) => {
    let L = l + base;
    let R = r + base;
    const L0 = L;
    const R0 = R;
    while (L <= R) {
      if (L & 1) apply(L++, delta);
      if ((R & 1) === 0) apply(R--, delta);
      L >>= 1;
      R >>= 1;
    }
    pull(L0);
    pull(R0);
  };

  const a = Int32Array.from(nums);
  const cnt = new Map();
  const minHeaps = new Map();
  const maxHeaps = new Map();
  const curL = new Map();
  const curR = new Map();
  let distinctPrimes = 0;

  const ensurePrime = (p) => {
    if (!minHeaps.has(p)) {
      minHeaps.set(p, new Heap((x, y) => x - y));
      maxHeaps.set(p, new Heap((x, y) => y - x));
      cnt.set(p, 0);
      curL.set(p, -1);
      curR.set(p, -1);
    }
  };

  const syncPrime = (p) => {
    const c = cnt.get(p) || 0;
    let newL = -1;
    let newR = -1;
    if (c >= 2) {
      const minH = minHeaps.get(p);
      const maxH = maxHeaps.get(p);
      while (a[minH.peek()] !== p) minH.pop();
      while (a[maxH.peek()] !== p) maxH.pop();
      newL = minH.peek();
      newR = maxH.peek();
    }
    const oldL = curL.get(p);
    const oldR = curR.get(p);
    if (newL !== oldL || newR !== oldR) {
      if (oldL !== -1) rangeAdd(oldL, oldR - 1, -1);
      if (newL !== -1) rangeAdd(newL, newR - 1, 1);
      curL.set(p, newL);
      curR.set(p, newR);
    }
  };

  for (let i = 0; i < n; i++) {
    const x = a[i];
    if (isPrime[x]) {
      ensurePrime(x);
      const c = cnt.get(x);
      if (c === 0) distinctPrimes++;
      cnt.set(x, c + 1);
      minHeaps.get(x).push(i);
      maxHeaps.get(x).push(i);
    }
  }
  for (const p of cnt.keys()) syncPrime(p);

  const res = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const idx = queries[i][0];
    const newVal = queries[i][1];
    const oldVal = a[idx];
    if (oldVal !== newVal) {
      a[idx] = newVal;
      if (isPrime[oldVal]) {
        const c = cnt.get(oldVal) - 1;
        cnt.set(oldVal, c);
        if (c === 0) distinctPrimes--;
        syncPrime(oldVal);
      }
      if (isPrime[newVal]) {
        ensurePrime(newVal);
        const c = cnt.get(newVal);
        if (c === 0) distinctPrimes++;
        cnt.set(newVal, c + 1);
        minHeaps.get(newVal).push(idx);
        maxHeaps.get(newVal).push(idx);
        syncPrime(newVal);
      }
    }
    res[i] = distinctPrimes + tree[1];
  }
  return res;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3569](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/) · [LeetCode #3569](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/)。
