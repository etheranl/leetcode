# [3935. 插入后第 K 大更新的幂 I (Power Update After K-th Largest Insertion I) 🔒](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`数学`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/) | 源码：[JavaScript](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.js) · [Go](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.go) · [Rust](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>p</code>。</p>

<p>同时给定一个二维整数数组&nbsp;<code>queries</code>，其中每个&nbsp;<code>queries[i] = [val<sub>i</sub>, k<sub>i</sub>]</code>&nbsp;并且 <strong>相邻</strong> 的两个&nbsp;<code>k<sub>i</sub></code>&nbsp;之间的差总是 <strong>小于</strong> 10。</p>

<p>对于每次查询：</p>

<ul>
	<li>将&nbsp;<code>val<sub>i</sub></code>&nbsp;插入到&nbsp;<code>nums</code>。</li>
	<li>令&nbsp;<code>x</code>&nbsp;为当前&nbsp;<code>nums</code>&nbsp;中第&nbsp;<code>k<sub>i</sub></code>&nbsp;个 <strong>最大</strong> 的元素<b>。</b></li>
	<li>将 <code>p</code>&nbsp;<strong>更新</strong> 为&nbsp;<code>p<sup>x</sup> % (10<sup>9</sup> + 7)</code>。</li>
</ul>

<p>返回数组&nbsp;<code>ans</code>，其中&nbsp;<code>ans[i]</code>&nbsp;表示在第 <code>i</code> 次查询后&nbsp;<code>p</code>&nbsp;的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2], p = 4, queries = [[3,1],[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[64,4096]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>val<sub>i</sub></code></th>
			<th>当前<br />
			<code>nums</code></th>
			<th><code>k<sub>i</sub></code></th>
			<th>第&nbsp;<code>k<sub>i</sub></code><br />
			大</th>
			<th>p</th>
			<th>新的&nbsp;<code>p = p<sup>k</sup> % (10<sup>9</sup> + 7)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>3</td>
			<td>[2, 3]</td>
			<td>1</td>
			<td>3</td>
			<td>4</td>
			<td>4<sup>3</sup> % (10<sup>9</sup> + 7) = 64</td>
		</tr>
		<tr>
			<td>1</td>
			<td>1</td>
			<td>[2, 3, 1]</td>
			<td>2</td>
			<td>2</td>
			<td>64</td>
			<td>64<sup>2</sup> % (10<sup>9</sup> + 7) = 4096</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [64, 4096]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,5], p = 6, queries = [[4,3],[7,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[1296,220296870]</span></p>

<p><strong>解释：</strong></p>

<div class="example-block">
<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>val<sub>i</sub></code></th>
			<th>当前<br />
			<code>nums</code></th>
			<th><code>k<sub>i</sub></code></th>
			<th>第&nbsp;<code>k<sub>i</sub></code><br />
			大</th>
			<th><code>p</code></th>
			<th>新的&nbsp;<code>p = p<sup>k</sup> % (10<sup>9</sup> + 7)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>4</td>
			<td>[7, 5, 4]</td>
			<td>3</td>
			<td>4</td>
			<td>6</td>
			<td>6<sup>4</sup> % (10<sup>9</sup> + 7) = 1296</td>
		</tr>
		<tr>
			<td>1</td>
			<td>7</td>
			<td>[7, 5, 4, 7]</td>
			<td>2</td>
			<td>7</td>
			<td>1296</td>
			<td>1296<sup>7</sup> % (10<sup>9</sup> + 7) = 220296870</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [1296, 220296870]</code>。</p>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 × 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= p &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 2 × 10<sup>4</sup></code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= n + i + 1</code></li>
	<li>对于&nbsp;<code>i &gt; 0</code>，有 <code>|k<sub>i</sub> - k<sub>i - 1</sub>| &lt; 10</code></li>
</ul>

## 解题思路（中文）

### 方法一：两个有序集合

> **思考**
>
> 询问中 $k$ 在相邻两次之间变化不超过 $10$，适合把「当前第 $k$ 大所在的一侧」做成滑动窗口。用两个有序集合 $l$、 $r$ 分割数组： $r$ 始终保存最大的 $k$ 个元素。
>
> 插入新值后先放进 $r$，再按 $|r|$ 与 $k$ 的关系在两侧之间搬运最小/最大元素，使 $r[0]$ 恰为第 $k$ 大，再快速幂更新 $p$。
>
> 相邻 $k$ 变化很小，摊还搬运次数有限。

我们用两个有序集合 $l$ 和 $r$ 来维护当前的数组 $\textit{nums}$，其中 $l$ 中的元素都不大于 $r$ 中的元素，并且 $r$ 中的元素个数等于 $k_i$。

对于每次查询，我们将 $\textit{val}_i$ 插入到 $r$ 中，然后将 $r$ 中最小的元素移动到 $l$ 中，直到 $r$ 中的元素个数等于 $k_i$。此时， $r$ 中最小的元素就是当前 $\textit{nums}$ 中第 $k_i$ 个最大的元素，我们利用快速幂算法将 $p$ 更新为 $p^x \bmod (10^9 + 7)$，并将更新后的 $p$ 加入答案数组中。

时间复杂度 $O((n + m) \log (n + m))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Sorted Sets

> **Thinking**
>
> Adjacent queries change $k$ by less than $10$, so the side that holds the current $k$-th largest can be maintained as a sliding window. Two sorted sets $l$ and $r$ split the values so that $r$ always stores the $k$ largest.
>
> A new value enters $r$, then elements move between the two sides until $|r|=k$; $r[0]$ is the $k$-th largest and $p$ is updated by modular exponentiation.
>
> Because $k$ barely moves, the amortized number of transfers stays small.

We use two sorted sets, $l$ and $r$, to maintain the current array $\textit{nums}$. All elements in $l$ are less than or equal to those in $r$, and the number of elements in $r$ is equal to $k_i$.

For each query, we insert $\textit{val}_i$ into $r$, then move the smallest element in $r$ to $l$ until the size of $r$ becomes $k_i$. At this point, the smallest element in $r$ is the $k_i$-th largest element in the current $\textit{nums}$. We then use fast exponentiation to update $p$ as $p^x \bmod (10^9 + 7)$, and append the updated $p$ to the answer array.

The time complexity is $O((n + m) \log (n + m))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、p 与含浮动 k 的查询"]) --> A["离散化所有元素值"]
    A --> B["维护两个有序集合 l 与 r 且 r 存最大 k 个"]
    B --> C["插入新元素至 r 并按新 k 值平衡两集合大小"]
    C --> D["取 r 中最小元素作为当前第 k 大 x"]
    D --> E["快速幂更新 p = p^x mod 10^9+7"]
    E --> C
    C -->|"处理完毕"| Z(["返回最终结果 p"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3935 Power Update After K-th Largest Insertion I.js](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/
 */

var powerUpdate = function(nums, p, queries) {
  const all = new Array(nums.length + queries.length);
  for (let i = 0; i < nums.length; i++) all[i] = nums[i];
  for (let i = 0; i < queries.length; i++) all[nums.length + i] = queries[i][0];
  all.sort((a, b) => a - b);

  const vals = [];
  const rank = new Map();
  for (let i = 0; i < all.length; i++) {
    if (i === 0 || all[i] !== all[i - 1]) {
      vals.push(all[i]);
      rank.set(all[i], vals.length);
    }
  }

  const m = vals.length;
  const bit = new Int32Array(m + 1);
  const add = (idx, delta) => {
    for (; idx <= m; idx += idx & -idx) bit[idx] += delta;
  };
  let maxBit = 1;
  while ((maxBit << 1) <= m) maxBit <<= 1;

  for (let i = 0; i < nums.length; i++) {
    add(rank.get(nums[i]), 1);
  }

  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0) {
      if (e & 1) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1;
    }
    return res;
  };

  let total = nums.length;
  let curP = BigInt(p) % MOD;
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const val = queries[i][0], k = queries[i][1];
    add(rank.get(val), 1);
    total++;
    let rem = total - k + 1;
    let idx = 0;
    for (let step = maxBit; step > 0; step >>= 1) {
      const next = idx + step;
      if (next <= m && bit[next] < rem) {
        idx = next;
        rem -= bit[next];
      }
    }
    curP = modPow(curP, vals[idx]);
    ans[i] = Number(curP);
  }
  return ans;
};
```

### Go

> 源码：[3935 Power Update After K-th Largest Insertion I.go](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.go)

```go
// @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/

func powerUpdate(nums []int, p int, queries [][]int) []int {
	l := redblacktree.New[int, int]()
	r := redblacktree.New[int, int]()

	merge := func(st *redblacktree.Tree[int, int], x, v int) {
		c, _ := st.Get(x)

		if c+v == 0 {
			st.Remove(x)
		} else {
			st.Put(x, c+v)
		}
	}

	sz1, sz2 := 0, len(nums)

	for _, x := range nums {
		merge(r, x, 1)
	}

	const mod int = 1e9 + 7

	qpow := func(a, b int) int {
		ans := 1

		for b > 0 {
			if b&1 == 1 {
				ans = ans * a % mod
			}

			a = a * a % mod
			b >>= 1
		}

		return ans
	}

	ans := make([]int, 0, len(queries))

	for _, q := range queries {
		val, k := q[0], q[1]

		merge(r, val, 1)
		sz2++

		node := r.Left()

		merge(r, node.Key, -1)
		sz2--

		merge(l, node.Key, 1)
		sz1++

		for sz2 < k {
			node = l.Right()

			merge(l, node.Key, -1)
			sz1--

			merge(r, node.Key, 1)
			sz2++
		}

		for sz2 > k {
			node = r.Left()

			merge(r, node.Key, -1)
			sz2--

			merge(l, node.Key, 1)
			sz1++
		}

		x := r.Left().Key

		p = qpow(p, x)

		ans = append(ans, p)
	}

	return ans
}
```

### Rust

> 源码：[3935 Power Update After K-th Largest Insertion I.rs](./3935%20Power%20Update%20After%20K-th%20Largest%20Insertion%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn power_update(nums: Vec<i32>, p: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;

        fn add_count(map: &mut BTreeMap<i32, i32>, x: i32, delta: i32) {
            let entry = map.entry(x).or_insert(0);
            *entry += delta;
            if *entry == 0 {
                map.remove(&x);
            }
        }

        fn qpow(mut a: i64, mut b: i64) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while b > 0 {
                if b & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                b >>= 1;
            }
            ans
        }

        let mut left: BTreeMap<i32, i32> = BTreeMap::new();
        let mut right: BTreeMap<i32, i32> = BTreeMap::new();
        let mut sz2 = nums.len();
        for x in nums {
            add_count(&mut right, x, 1);
        }

        let mut cur_p = p as i64;
        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let val = q[0];
            let k = q[1] as usize;

            add_count(&mut right, val, 1);
            sz2 += 1;

            let min_r = *right.keys().next().unwrap();
            add_count(&mut right, min_r, -1);
            sz2 -= 1;
            add_count(&mut left, min_r, 1);

            while sz2 < k {
                let max_l = *left.keys().next_back().unwrap();
                add_count(&mut left, max_l, -1);
                add_count(&mut right, max_l, 1);
                sz2 += 1;
            }

            while sz2 > k {
                let min_r = *right.keys().next().unwrap();
                add_count(&mut right, min_r, -1);
                sz2 -= 1;
                add_count(&mut left, min_r, 1);
            }

            let x = *right.keys().next().unwrap() as i64;
            cur_p = qpow(cur_p, x);
            ans.push(cur_p as i32);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3935](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-i/description/) · [LeetCode #3935](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-i/description/)。
