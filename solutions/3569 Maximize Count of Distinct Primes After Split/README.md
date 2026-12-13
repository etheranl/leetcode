# [3569. 分割数组后不同质数的最大数目 (Maximize Count of Distinct Primes After Split)](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`数学`、`数论`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/) | 源码：[JavaScript](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.js) · [Go](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.go) · [Rust](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.rs)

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

### JavaScript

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

### Go

> 源码：[3569 Maximize Count of Distinct Primes After Split.go](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.go)

```go
// @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/

import "math/bits"

type idxHeap3569 struct {
	items []int
	isMax bool
}

func (h *idxHeap3569) less(i, j int) bool {
	if h.isMax {
		return h.items[i] > h.items[j]
	}
	return h.items[i] < h.items[j]
}

func (h *idxHeap3569) peek() int {
	return h.items[0]
}

func (h *idxHeap3569) push(v int) {
	h.items = append(h.items, v)
	i := len(h.items) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.less(i, p) {
			break
		}
		h.items[i], h.items[p] = h.items[p], h.items[i]
		i = p
	}
}

func (h *idxHeap3569) pop() int {
	top := h.items[0]
	last := h.items[len(h.items)-1]
	h.items = h.items[:len(h.items)-1]
	n := len(h.items)
	if n > 0 {
		h.items[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && h.less(l, best) {
				best = l
			}
			if r < n && h.less(r, best) {
				best = r
			}
			if best == i {
				break
			}
			h.items[i], h.items[best] = h.items[best], h.items[i]
			i = best
		}
	}
	return top
}

func maximumCount(nums []int, queries [][]int) []int {
	n := len(nums)
	maxVal := 2
	for _, x := range nums {
		if x > maxVal {
			maxVal = x
		}
	}
	for _, q := range queries {
		if q[1] > maxVal {
			maxVal = q[1]
		}
	}

	isPrime := make([]bool, maxVal+1)
	for i := 2; i <= maxVal; i++ {
		isPrime[i] = true
	}
	for i := 2; i*i <= maxVal; i++ {
		if isPrime[i] {
			for j := i * i; j <= maxVal; j += i {
				isPrime[j] = false
			}
		}
	}

	N := n - 1
	base := 1
	if N > 1 {
		base = 1 << bits.Len(uint(N-1))
	}
	tree := make([]int, base*2)
	lazy := make([]int, base)

	apply := func(x, delta int) {
		tree[x] += delta
		if x < base {
			lazy[x] += delta
		}
	}

	pull := func(x int) {
		for x > 1 {
			x >>= 1
			mx := tree[x<<1]
			if tree[(x<<1)|1] > mx {
				mx = tree[(x<<1)|1]
			}
			tree[x] = mx + lazy[x]
		}
	}

	rangeAdd := func(l, r, delta int) {
		L, R := l+base, r+base
		L0, R0 := L, R
		for L <= R {
			if L&1 == 1 {
				apply(L, delta)
				L++
			}
			if R&1 == 0 {
				apply(R, delta)
				R--
			}
			L >>= 1
			R >>= 1
		}
		pull(L0)
		pull(R0)
	}

	a := append([]int(nil), nums...)
	cnt := make(map[int]int)
	minHeaps := make(map[int]*idxHeap3569)
	maxHeaps := make(map[int]*idxHeap3569)
	curL := make(map[int]int)
	curR := make(map[int]int)
	distinctPrimes := 0

	ensurePrime := func(p int) {
		if _, ok := minHeaps[p]; !ok {
			minHeaps[p] = &idxHeap3569{isMax: false}
			maxHeaps[p] = &idxHeap3569{isMax: true}
			cnt[p] = 0
			curL[p] = -1
			curR[p] = -1
		}
	}

	syncPrime := func(p int) {
		c := cnt[p]
		newL, newR := -1, -1
		if c >= 2 {
			minH := minHeaps[p]
			maxH := maxHeaps[p]
			for a[minH.peek()] != p {
				minH.pop()
			}
			for a[maxH.peek()] != p {
				maxH.pop()
			}
			newL = minH.peek()
			newR = maxH.peek()
		}
		oldL := curL[p]
		oldR := curR[p]
		if newL != oldL || newR != oldR {
			if oldL != -1 {
				rangeAdd(oldL, oldR-1, -1)
			}
			if newL != -1 {
				rangeAdd(newL, newR-1, 1)
			}
			curL[p] = newL
			curR[p] = newR
		}
	}

	for i := 0; i < n; i++ {
		x := a[i]
		if isPrime[x] {
			ensurePrime(x)
			c := cnt[x]
			if c == 0 {
				distinctPrimes++
			}
			cnt[x] = c + 1
			minHeaps[x].push(i)
			maxHeaps[x].push(i)
		}
	}
	for p := range cnt {
		syncPrime(p)
	}

	res := make([]int, len(queries))
	for i, q := range queries {
		idx, newVal := q[0], q[1]
		oldVal := a[idx]
		if oldVal != newVal {
			a[idx] = newVal
			if isPrime[oldVal] {
				c := cnt[oldVal] - 1
				cnt[oldVal] = c
				if c == 0 {
					distinctPrimes--
				}
				syncPrime(oldVal)
			}
			if isPrime[newVal] {
				ensurePrime(newVal)
				c := cnt[newVal]
				if c == 0 {
					distinctPrimes++
				}
				cnt[newVal] = c + 1
				minHeaps[newVal].push(idx)
				maxHeaps[newVal].push(idx)
				syncPrime(newVal)
			}
		}
		res[i] = distinctPrimes + tree[1]
	}
	return res
}
```

### Rust

> 源码：[3569 Maximize Count of Distinct Primes After Split.rs](./3569%20Maximize%20Count%20of%20Distinct%20Primes%20After%20Split.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/

use std::collections::{BTreeSet, HashMap};

impl Solution {
    pub fn maximum_count(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut max_val = 2usize;
        for &x in &nums {
            max_val = max_val.max(x as usize);
        }
        for q in &queries {
            max_val = max_val.max(q[1] as usize);
        }

        let mut is_prime = vec![true; max_val + 1];
        is_prime[0] = false;
        is_prime[1] = false;
        let mut i = 2usize;
        while i * i <= max_val {
            if is_prime[i] {
                let mut j = i * i;
                while j <= max_val {
                    is_prime[j] = false;
                    j += i;
                }
            }
            i += 1;
        }

        struct SegTree {
            split_cnt: usize,
            base: usize,
            tree: Vec<i32>,
            lazy: Vec<i32>,
        }

        impl SegTree {
            fn new(split_cnt: usize) -> Self {
                let base = if split_cnt > 1 {
                    split_cnt.next_power_of_two()
                } else {
                    1
                };
                Self {
                    split_cnt,
                    base,
                    tree: vec![0i32; base * 2],
                    lazy: vec![0i32; base],
                }
            }

            fn apply(&mut self, x: usize, delta: i32) {
                self.tree[x] += delta;
                if x < self.base {
                    self.lazy[x] += delta;
                }
            }

            fn pull(&mut self, mut x: usize) {
                while x > 1 {
                    x >>= 1;
                    let mx = self.tree[x << 1].max(self.tree[(x << 1) | 1]);
                    self.tree[x] = mx + self.lazy[x];
                }
            }

            fn range_add(&mut self, l: usize, r: usize, delta: i32) {
                if self.split_cnt == 0 || l > r {
                    return;
                }
                let mut l = l + self.base;
                let mut r = r + self.base;
                let l0 = l;
                let r0 = r;
                while l <= r {
                    if (l & 1) == 1 {
                        self.apply(l, delta);
                        l += 1;
                    }
                    if (r & 1) == 0 {
                        self.apply(r, delta);
                        r -= 1;
                    }
                    l >>= 1;
                    r >>= 1;
                }
                self.pull(l0);
                self.pull(r0);
            }

            fn max_val(&self) -> i32 {
                if self.split_cnt > 0 { self.tree[1] } else { 0 }
            }
        }

        fn insert_pos(
            p: i32,
            idx: usize,
            pos: &mut HashMap<i32, BTreeSet<usize>>,
            seg: &mut SegTree,
            distinct: &mut i32,
        ) {
            let set = pos.entry(p).or_default();
            if set.is_empty() {
                *distinct += 1;
            } else if set.len() >= 2 {
                let l = *set.first().unwrap();
                let r = *set.last().unwrap();
                seg.range_add(l, r - 1, -1);
            }
            set.insert(idx);
            if set.len() >= 2 {
                let l = *set.first().unwrap();
                let r = *set.last().unwrap();
                seg.range_add(l, r - 1, 1);
            }
        }

        fn remove_pos(
            p: i32,
            idx: usize,
            pos: &mut HashMap<i32, BTreeSet<usize>>,
            seg: &mut SegTree,
            distinct: &mut i32,
        ) {
            if let Some(set) = pos.get_mut(&p) {
                if set.len() >= 2 {
                    let l = *set.first().unwrap();
                    let r = *set.last().unwrap();
                    seg.range_add(l, r - 1, -1);
                }
                set.remove(&idx);
                if set.is_empty() {
                    *distinct -= 1;
                    pos.remove(&p);
                } else if set.len() >= 2 {
                    let l = *set.first().unwrap();
                    let r = *set.last().unwrap();
                    seg.range_add(l, r - 1, 1);
                }
            }
        }

        let mut seg = SegTree::new(n.saturating_sub(1));
        let mut pos: HashMap<i32, BTreeSet<usize>> = HashMap::new();
        let mut distinct = 0i32;

        for (idx, &x) in nums.iter().enumerate() {
            if is_prime[x as usize] {
                insert_pos(x, idx, &mut pos, &mut seg, &mut distinct);
            }
        }

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let idx = q[0] as usize;
            let val = q[1];
            let old = nums[idx];
            if old != val {
                if is_prime[old as usize] {
                    remove_pos(old, idx, &mut pos, &mut seg, &mut distinct);
                }
                nums[idx] = val;
                if is_prime[val as usize] {
                    insert_pos(val, idx, &mut pos, &mut seg, &mut distinct);
                }
            }
            ans.push(distinct + seg.max_val());
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3569](https://leetcode.cn/problems/maximize-count-of-distinct-primes-after-split/description/) · [LeetCode #3569](https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/)。
