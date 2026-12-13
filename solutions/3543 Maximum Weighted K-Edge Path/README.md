# [3543. K 条边路径的最大边权和 (Maximum Weighted K-Edge Path)](https://leetcode.cn/problems/maximum-weighted-k-edge-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-weighted-k-edge-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-weighted-k-edge-path/description/) | 源码：[JavaScript](./3543%20Maximum%20Weighted%20K-Edge%20Path.js) · [Go](./3543%20Maximum%20Weighted%20K-Edge%20Path.go) · [Rust](./3543%20Maximum%20Weighted%20K-Edge%20Path.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个包含 <code>n</code> 个节点（编号从 0 到 <code>n - 1</code>）的&nbsp;<strong>有向无环图（DAG）</strong>。该图由二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的有向边，边的权值为 <code>w<sub>i</sub></code>。</p>

<p>同时给你两个整数 <code>k</code> 和 <code>t</code>。</p>

<p>你的任务是确定在图中边权和&nbsp;<strong>尽可能大的&nbsp;</strong>路径，该路径需满足以下两个条件：</p>

<ul>
	<li>路径包含&nbsp;<strong>恰好</strong>&nbsp;<code>k</code> 条边；</li>
	<li>路径上的边权值之和&nbsp;<strong>严格小于</strong> <code>t</code>。</li>
</ul>

<p>返回满足条件的一个路径的&nbsp;<strong>最大&nbsp;</strong>边权和。如果不存在这样的路径，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, edges = [[0,1,1],[1,2,2]], k = 2, t = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p><img src="./images/1746838989-LicEZO-screenshot-2025-04-10-at-061326.png" style="width: 180px; height: 162px;" /></p>

<ul>
	<li>唯一包含 <code>k = 2</code> 条边的路径是 <code>0 -&gt; 1 -&gt; 2</code>，其权重和为 <code>1 + 2 = 3 &lt; t</code>。</li>
	<li>因此，最大可能的边权和为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, edges = [[0,1,2],[0,2,3]], k = 1, t = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p><img src="./images/1746838989-dlWmbI-screenshot-2025-04-10-at-061406.png" style="width: 180px; height: 164px;" /></p>

<ul>
	<li>存在两个包含 <code>k = 1</code> 条边的路径：
	<ul>
		<li><code>0 -&gt; 1</code>，权重为 <code>2 &lt; t</code>。</li>
		<li><code>0 -&gt; 2</code>，权重为 <code>3 = t</code>，不满足小于 <code>t</code> 的条件。</li>
	</ul>
	</li>
	<li>因此，最大可能的边权和为 2。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3, edges = [[0,1,6],[1,2,8]], k = 1, t = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">-1</span></p>

<p><strong>解释:</strong></p>

<p><img src="./images/1746838989-fIoKEG-screenshot-2025-04-10-at-061442.png" style="width: 180px; height: 154px;" /></p>

<ul>
	<li>存在两个包含 <code>k = 1</code> 条边的路径：
	<ul>
		<li><code>0 -&gt; 1</code>，权重为 <code>6 = t</code>，不满足严格小于 <code>t</code>。</li>
		<li><code>1 -&gt; 2</code>，权重为 <code>8 &gt; t</code>。</li>
	</ul>
	</li>
	<li>由于没有满足条件的路径，答案为 -1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>0 &lt;= edges.length &lt;= 300</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= w<sub>i</sub> &lt;= 10</code></li>
	<li><code>0 &lt;= k &lt;= 300</code></li>
	<li><code>1 &lt;= t &lt;= 600</code></li>
	<li>输入图是&nbsp;<strong>有向无环图（DAG）</strong>。</li>
	<li>不存在重复的边。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> DAG 上恰好 $k$ 条边且权和严格小于 $t$ 的最大权和。 $n$、 $k \le 300$， $t \le 600$，可按「点数 × 边数 × 当前和」记忆化。
>
> 从每个起点 DFS 或递推，状态 $(u, e, s)$ 表示在 $u$、已用 $e$ 条边、权和为 $s$ 时能否继续。取满足 $e=k$ 且 $s<t$ 的最大 $s$，不存在则 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want a $k$-edge path in a DAG whose weight sum is maximized but strictly less than $t$. With $n,k \le 300$ and $t \le 600$, a state of (vertex, edges used, sum) is small enough.
>
> DFS or iterate from every start. Among states with $e=k$ and $s<t$, take the largest $s$, or $-1$ if none exist.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、edges、边数 k 与上限 t"]) --> A{"k ≥ n?"}
    A -->|"是"| Z(["无合法路径返回 -1"])
    A -->|"否"| B["初始化位掩码数组 dp[u] 记录可达边权和"]
    B --> C["迭代 k 轮沿每条边左移 w 位并按 mask 截断"]
    C --> D["合并所有点可达位图找出小于 t 的最高位"]
    D --> E(["返回最大边权和或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3543 Maximum Weighted K-Edge Path.js](./3543%20Maximum%20Weighted%20K-Edge%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @param {number} t
 * @return {number}
 */
var maxWeight = function(n, edges, k, t) {
  if (k >= n) return -1;
  const mask = (1n << BigInt(t)) - 1n;
  let dp = new Array(n).fill(1n);

  for (let step = 0; step < k; step++) {
    const next = new Array(n).fill(0n);
    let any = false;
    for (let i = 0; i < edges.length; i++) {
      const u = edges[i][0];
      const v = edges[i][1];
      const w = edges[i][2];
      if (dp[u] !== 0n) {
        const shifted = (dp[u] << BigInt(w)) & mask;
        if (shifted !== 0n) {
          next[v] |= shifted;
          any = true;
        }
      }
    }
    if (!any) return -1;
    dp = next;
  }

  let all = 0n;
  for (let i = 0; i < n; i++) all |= dp[i];
  if (all === 0n) return -1;
  return all.toString(2).length - 1;
};
```

### Go

> 源码：[3543 Maximum Weighted K-Edge Path.go](./3543%20Maximum%20Weighted%20K-Edge%20Path.go)

```go
// @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/

import "math/bits"

func maxWeight(n int, edges [][]int, k int, t int) int {
	if k >= n || t <= 0 {
		return -1
	}

	words := (t + 63) / 64
	remBits := t % 64
	topMask := ^uint64(0)
	if remBits != 0 {
		topMask = (uint64(1) << remBits) - 1
	}

	dp := make([]uint64, n*words)
	next := make([]uint64, n*words)
	for i := 0; i < n; i++ {
		dp[i*words] = 1
	}

	for step := 0; step < k; step++ {
		clear(next)
		any := false
		for _, e := range edges {
			u, v, w := e[0], e[1], e[2]
			if w >= t {
				continue
			}
			src := dp[u*words : (u+1)*words]
			dst := next[v*words : (v+1)*words]
			wordShift := w / 64
			bitShift := w % 64
			for j := wordShift; j < words; j++ {
				val := src[j-wordShift] << bitShift
				if bitShift != 0 && j-wordShift > 0 {
					val |= src[j-wordShift-1] >> (64 - bitShift)
				}
				if j == words-1 {
					val &= topMask
				}
				if val != 0 {
					dst[j] |= val
					any = true
				}
			}
		}
		if !any {
			return -1
		}
		dp, next = next, dp
	}

	all := make([]uint64, words)
	for i := 0; i < n; i++ {
		off := i * words
		for j := 0; j < words; j++ {
			all[j] |= dp[off+j]
		}
	}
	for j := words - 1; j >= 0; j-- {
		if all[j] != 0 {
			return j*64 + bits.Len64(all[j]) - 1
		}
	}
	return -1
}
```

### Rust

> 源码：[3543 Maximum Weighted K-Edge Path.rs](./3543%20Maximum%20Weighted%20K-Edge%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/

impl Solution {
    pub fn max_weight(n: i32, edges: Vec<Vec<i32>>, k: i32, t: i32) -> i32 {
        let n = n as usize;
        let k = k as usize;
        if k >= n || t <= 0 {
            return -1;
        }
        let tu = t as usize;
        let words = (tu + 63) / 64;
        let last_bits = tu % 64;
        let top_mask = if last_bits == 0 {
            u64::MAX
        } else {
            (1u64 << last_bits) - 1
        };

        let mut dp = vec![vec![0u64; words]; n];
        for row in &mut dp {
            row[0] = 1;
        }

        for _ in 0..k {
            let mut next = vec![vec![0u64; words]; n];
            let mut any = false;
            for e in &edges {
                let u = e[0] as usize;
                let v = e[1] as usize;
                let w = e[2] as usize;
                if w >= tu {
                    continue;
                }
                let sw = w / 64;
                let sb = w % 64;
                for idx in sw..words {
                    let mut val = dp[u][idx - sw] << sb;
                    if sb > 0 && idx > sw {
                        val |= dp[u][idx - sw - 1] >> (64 - sb);
                    }
                    if idx == words - 1 {
                        val &= top_mask;
                    }
                    if val != 0 {
                        next[v][idx] |= val;
                        any = true;
                    }
                }
            }
            if !any {
                return -1;
            }
            dp = next;
        }

        let mut all = vec![0u64; words];
        for row in &dp {
            for idx in 0..words {
                all[idx] |= row[idx];
            }
        }

        for wi in (0..words).rev() {
            if all[wi] != 0 {
                return (wi * 64 + (63 - all[wi].leading_zeros() as usize)) as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3543](https://leetcode.cn/problems/maximum-weighted-k-edge-path/description/) · [LeetCode #3543](https://leetcode.com/problems/maximum-weighted-k-edge-path/description/)。
