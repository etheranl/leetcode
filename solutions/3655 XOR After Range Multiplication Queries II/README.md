# [3655. 区间乘法查询后的异或 II (XOR After Range Multiplication Queries II)](https://leetcode.cn/problems/xor-after-range-multiplication-queries-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`分治`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/xor-after-range-multiplication-queries-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/) | 源码：[JavaScript](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.js) · [Go](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.go) · [Rust](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个大小为 <code>q</code> 的二维整数数组 <code>queries</code>，其中 <code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>, v<sub>i</sub>]</code>。</p>

<p>对于每个查询，需要按以下步骤依次执行操作：</p>

<ul>
	<li>设定 <code>idx = l<sub>i</sub></code>。</li>
	<li>当 <code>idx &lt;= r<sub>i</sub></code> 时：
	<ul>
		<li>更新：<code>nums[idx] = (nums[idx] * v<sub>i</sub>) % (10<sup>9</sup> + 7)</code>。</li>
		<li>将 <code>idx += k<sub>i</sub></code>。</li>
	</ul>
	</li>
</ul>

<p>在处理完所有查询后，返回数组 <code>nums</code> 中所有元素的&nbsp;<strong>按位异或&nbsp;</strong>结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], queries = [[0,2,1,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>唯一的查询 <code>[0, 2, 1, 4]</code> 将下标&nbsp;0 到下标&nbsp;2 的每个元素乘以 4。</li>
	<li>数组从 <code>[1, 1, 1]</code> 变为 <code>[4, 4, 4]</code>。</li>
	<li>所有元素的异或为 <code>4 ^ 4 ^ 4 = 4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,1,5,4], queries = [[1,4,2,3],[0,2,1,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">31</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第一个查询 <code>[1, 4, 2, 3]</code> 将下标&nbsp;1 和 3 的元素乘以 3，数组变为 <code>[2, 9, 1, 15, 4]</code>。</li>
	<li>第二个查询 <code>[0, 2, 1, 2]</code> 将下标&nbsp;0、1 和 2 的元素乘以 2，数组变为 <code>[4, 18, 2, 15, 4]</code>。</li>
	<li>所有元素的异或为 <code>4 ^ 18 ^ 2 ^ 15 ^ 4 = 31</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= q == queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>, k<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;= v<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n,q\le 10^5$，再按 I 的方式模拟，小步长询问会退化成平方。步长大于 $\sqrt{n}$ 的询问次数少，仍可直接乘；小步长须批量处理。
>
> 对 $k\le B$ 的询问，按余数 $l\bmod k$ 落到一条等差数列上，在下标 $t=(i-\textit{res})/k$ 处做乘 $v$，并在区间右端之后乘逆元，形成差分。
>
> 每个 $(k,\textit{res})$ 上排序合并同位置的因子，再扫一遍该等差数列把前缀乘积施加到 $\textit{nums}$。最后对数组求异或。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $n,q\le 10^5$, simulating every query as in I becomes quadratic on small strides. Queries with $k>\sqrt{n}$ stay few and may still multiply in place; small $k$ must be batched.
>
> A query with $k\le B$ lies on the arithmetic progression of residue $l\bmod k$. Multiply by $v$ at $t=(i-\textit{res})/k$ and by the modular inverse just after the right end, i.e. a difference on that progression.
>
> For each $(k,\textit{res})$, merge factors at the same $t$, scan the progression, and apply the prefix product to $\textit{nums}$. XOR the array at the end.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["取步长阈值 B = floor(sqrt(n))"]
    A --> B{"当前查询步长 k 大于 B?"}
    B -->|"是"| C["直接按步长 k 原地乘 v mod M"]
    B -->|"否"| D["按 (k, l mod k) 桶记录起点乘 v 与终点后乘 v^-1"]
    C --> E{"还有剩余查询?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| F["各桶扫前缀乘积施加到 nums 并求全体异或"]
    F --> Z(["返回最终异或值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3655 XOR After Range Multiplication Queries II.js](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function(nums, queries) {
  const MOD = 1000000007;
  const MOD_BIG = 1000000007n;
  const n = nums.length;
  const arr = Int32Array.from(nums);
  const B = Math.floor(Math.sqrt(n));
  const buckets = Array.from({ length: B + 1 }, () => []);

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    const l = q[0];
    const r = q[1];
    const k = q[2];
    const v = q[3];
    if (v === 1) continue;
    if (k > B) {
      for (let idx = l; idx <= r; idx += k) {
        arr[idx] = (arr[idx] * v) % MOD;
      }
    } else {
      buckets[k].push(q);
    }
  }

  const invCache = new Int32Array(100001);
  const getInv = (v) => {
    if (invCache[v] !== 0) return invCache[v];
    let base = BigInt(v);
    let exp = MOD_BIG - 2n;
    let res = 1n;
    while (exp > 0n) {
      if (exp & 1n) res = (res * base) % MOD_BIG;
      base = (base * base) % MOD_BIG;
      exp >>= 1n;
    }
    const ans = Number(res);
    invCache[v] = ans;
    return ans;
  };

  const diff = new Int32Array(n);
  for (let k = 1; k <= B; k++) {
    const list = buckets[k];
    if (list.length === 0) continue;
    diff.fill(1);
    for (let i = 0; i < list.length; i++) {
      const q = list[i];
      const l = q[0];
      const r = q[1];
      const v = q[3];
      diff[l] = (diff[l] * v) % MOD;
      const next = l + (Math.floor((r - l) / k) + 1) * k;
      if (next < n) {
        diff[next] = Number((BigInt(diff[next]) * BigInt(getInv(v))) % MOD_BIG);
      }
    }
    for (let i = k; i < n; i++) {
      const prev = diff[i - k];
      if (prev !== 1) {
        diff[i] = diff[i] === 1 ? prev : Number((BigInt(diff[i]) * BigInt(prev)) % MOD_BIG);
      }
    }
    for (let i = 0; i < n; i++) {
      if (diff[i] !== 1) {
        arr[i] = Number((BigInt(arr[i]) * BigInt(diff[i])) % MOD_BIG);
      }
    }
  }

  let xr = 0;
  for (let i = 0; i < n; i++) {
    xr ^= arr[i];
  }
  return xr;
};
```

### Go

> 源码：[3655 XOR After Range Multiplication Queries II.go](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.go)

```go
// @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/

func xorAfterQueries(nums []int, queries [][]int) int {
	const mod = 1_000_000_007
	n := len(nums)
	B := int(math.Sqrt(float64(n))) + 1
	events := make([][][][2]int, B+1)
	for k := 1; k <= B; k++ {
		events[k] = make([][][2]int, k)
	}
	qpow := func(a, e int) int {
		res := 1
		a %= mod
		for ; e > 0; e >>= 1 {
			if e&1 == 1 {
				res = res * a % mod
			}
			a = a * a % mod
		}
		return res
	}
	for _, q := range queries {
		l, r, k, v := q[0], q[1], q[2], q[3]
		if k > B {
			for idx := l; idx <= r; idx += k {
				nums[idx] = nums[idx] * v % mod
			}
		} else {
			res := l % k
			t1 := (l - res) / k
			t2 := (r - res) / k
			events[k][res] = append(events[k][res], [2]int{t1, v})
			if t2+1 <= (n-1-res)/k {
				events[k][res] = append(events[k][res], [2]int{t2 + 1, qpow(v, mod-2)})
			}
		}
	}
	for k := 1; k <= B; k++ {
		for res := 0; res < k; res++ {
			ev := events[k][res]
			if len(ev) == 0 {
				continue
			}
			sort.Slice(ev, func(i, j int) bool { return ev[i][0] < ev[j][0] })
			comp := make([][2]int, 0, len(ev))
			for _, p := range ev {
				if len(comp) > 0 && comp[len(comp)-1][0] == p[0] {
					comp[len(comp)-1][1] = comp[len(comp)-1][1] * p[1] % mod
				} else {
					comp = append(comp, p)
				}
			}
			cur, ptr, t := 1, 0, 0
			for idx := res; idx < n; idx, t = idx+k, t+1 {
				for ptr < len(comp) && comp[ptr][0] == t {
					cur = cur * comp[ptr][1] % mod
					ptr++
				}
				nums[idx] = nums[idx] * cur % mod
			}
		}
	}
	xr := 0
	for _, x := range nums {
		xr ^= x
	}
	return xr
}
```

### Rust

> 源码：[3655 XOR After Range Multiplication Queries II.rs](./3655%20XOR%20After%20Range%20Multiplication%20Queries%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/

impl Solution {
    pub fn xor_after_queries(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut nums: Vec<i64> = nums.into_iter().map(|x| x as i64).collect();
        let n = nums.len();
        let b = (n as f64).sqrt() as usize + 1;

        let mut events = vec![Vec::new(); b + 1];
        for k in 1..=b {
            events[k] = vec![Vec::new(); k];
        }

        let qpow = |mut a: i64, mut e: i64| -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while e > 0 {
                if (e & 1) == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                e >>= 1;
            }
            res
        };

        for q in queries {
            let (l, r, k, v) = (q[0] as usize, q[1] as usize, q[2] as usize, q[3] as i64);
            if k > b {
                let mut idx = l;
                while idx <= r {
                    nums[idx] = nums[idx] * v % MOD;
                    idx += k;
                }
            } else {
                let res = l % k;
                let t1 = (l - res) / k;
                let t2 = (r - res) / k;
                events[k][res].push((t1, v));
                if t2 + 1 <= (n - 1 - res) / k {
                    events[k][res].push((t2 + 1, qpow(v, MOD - 2)));
                }
            }
        }

        for k in 1..=b {
            for res in 0..k {
                let ev = &mut events[k][res];
                if ev.is_empty() {
                    continue;
                }
                ev.sort_unstable_by_key(|p| p.0);
                let mut comp: Vec<(usize, i64)> = Vec::with_capacity(ev.len());
                for &(t, v) in ev.iter() {
                    if let Some(last) = comp.last_mut() {
                        if last.0 == t {
                            last.1 = last.1 * v % MOD;
                            continue;
                        }
                    }
                    comp.push((t, v));
                }
                let mut cur = 1i64;
                let mut ptr = 0usize;
                let mut t = 0usize;
                let mut idx = res;
                while idx < n {
                    while ptr < comp.len() && comp[ptr].0 == t {
                        cur = cur * comp[ptr].1 % MOD;
                        ptr += 1;
                    }
                    nums[idx] = nums[idx] * cur % MOD;
                    idx += k;
                    t += 1;
                }
            }
        }

        nums.into_iter().fold(0i32, |acc, x| acc ^ (x as i32))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3655](https://leetcode.cn/problems/xor-after-range-multiplication-queries-ii/description/) · [LeetCode #3655](https://leetcode.com/problems/xor-after-range-multiplication-queries-ii/description/)。
