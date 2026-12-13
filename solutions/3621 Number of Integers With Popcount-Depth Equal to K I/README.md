# [3621. 位计数深度为 K 的整数数目 I (Number of Integers With Popcount-Depth Equal to K I)](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/) | 源码：[JavaScript](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.js) · [Go](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.go) · [Rust](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>对于任意正整数 <code>x</code>，定义以下序列：</p>

<ul>
	<li><code>p<sub>0</sub> = x</code></li>
	<li><code>p<sub>i+1</sub> = popcount(p<sub>i</sub>)</code>，对于所有 <code>i &gt;= 0</code>，其中 <code>popcount(y)</code> 是 <code>y</code> 的二进制表示中 1 的数量。</li>
</ul>

<p>这个序列最终会达到值 1。</p>

<p><code>x</code> 的 <strong>popcount-depth</strong>&nbsp;（位计数深度）定义为使得 <code>p<sub>d</sub> = 1</code> 的&nbsp;<strong>最小&nbsp;</strong>整数 <code>d &gt;= 0</code>。</p>

<p>例如，如果 <code>x = 7</code>（二进制表示 <code>"111"</code>）。那么，序列是：<code>7 → 3 → 2 → 1</code>，所以 7 的 popcount-depth 是 3。</p>

<p>你的任务是确定范围 <code>[1, n]</code> 中 popcount-depth&nbsp;<strong>恰好&nbsp;</strong>等于 <code>k</code> 的整数数量。</p>

<p>返回这些整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 4, k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>在范围 <code>[1, 4]</code> 中，以下整数的 popcount-depth 恰好等于 1：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">x</th>
			<th align="center" style="border: 1px solid black;">二进制</th>
			<th align="left" style="border: 1px solid black;">序列</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>"10"</code></td>
			<td align="left" style="border: 1px solid black;"><code>2 → 1</code></td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;"><code>"100"</code></td>
			<td align="left" style="border: 1px solid black;"><code>4 → 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 7, k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>在范围 <code>[1, 7]</code> 中，以下整数的 popcount-depth 恰好等于 2：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">x</th>
			<th style="border: 1px solid black;">二进制</th>
			<th style="border: 1px solid black;">序列</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;"><code>"11"</code></td>
			<td style="border: 1px solid black;"><code>3 → 2 → 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;"><code>"101"</code></td>
			<td style="border: 1px solid black;"><code>5 → 2 → 1</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;"><code>"110"</code></td>
			<td style="border: 1px solid black;"><code>6 → 2 → 1</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
	<li><code>0 &lt;= k &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> popcount-depth 是反复将 $x$ 变为 $\textit{popcount}(x)$ 直至 $1$ 的次数。 $n$ 的上界很大，不能枚举 $[1,n]$。
>
> depth 至多为数次，因为一次 popcount 后值不超过位数。数位 DP 可统计「不超过 $n$ 且二进制中 $1$ 的个数为 $c$」的整数个数，再把 $c$ 的 depth 与 $k$ 对齐。
>
> 预处理每个可能位数 $c$ 的 depth；对 $k=0$ 单独处理 $1$。按 $n$ 的二进制做数位 DP，累加所有满足 $\textit{depth}(c)=k-1$ 的 $c$（因为再做一次 popcount 后 depth 加一）。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Popcount-depth is the number of times $x$ is replaced by $\textit{popcount}(x)$ until it becomes $1$. $n$ is too large to iterate $[1,n]$.
>
> The depth is tiny because one popcount collapses $x$ to its bit length. Digit DP counts integers $\le n$ with a given number $c$ of ones; those $c$ are then matched against $k$.
>
> Precompute $\textit{depth}(c)$ for every feasible popcount. Handle $k=0$ as the singleton $1$. A binary digit DP over $n$ sums every $c$ with $\textit{depth}(c)=k-1$, since one more popcount raises the depth by one.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 n 与目标深度 k"]) --> A["预处理组合数 C[i][j] 与 1..52 的深度表 DEPTH"]
    A --> B{"k 等于 0?"}
    B -->|"是"| Z(["仅数字 1 满足 返回 1"])
    B -->|"否"| C["枚举满足 DEPTH[c] == k 的二进制 1 个数 c"]
    C --> D["按 n 的二进制位做数位 DP 统计 ≤ n 且含 c 个 1 的数"]
    D --> E["累加所有合法 c 对应的计数"]
    E --> F(["若 k == 1 扣除数字 1 后返回总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3621 Number of Integers With Popcount-Depth Equal to K I.js](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/
 */

const MAX_BITS_3621 = 52;
const NCR_3621 = Array.from({ length: MAX_BITS_3621 + 1 }, () => new Array(MAX_BITS_3621 + 1).fill(0));
for (let i = 0; i <= MAX_BITS_3621; i++) {
  for (let j = 0; j <= i; j++) {
    NCR_3621[i][j] = j === 0 || j === i ? 1 : NCR_3621[i - 1][j] + NCR_3621[i - 1][j - 1];
  }
}
const DEPTH_3621 = new Uint8Array(MAX_BITS_3621 + 1);
for (let i = 2; i <= MAX_BITS_3621; i++) {
  let x = i;
  let pc = 0;
  while (x > 0) {
    x &= x - 1;
    pc++;
  }
  DEPTH_3621[i] = DEPTH_3621[pc] + 1;
}

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var popcountDepth = function(n, k) {
  if (k === 0) return 1;
  const bin = n.toString(2);
  const len = bin.length;
  if (k === 1) return len - 1;

  const count = (c) => {
    let res = 0;
    let cnt = 0;
    for (let i = 0; i < len; i++) {
      if (bin.charCodeAt(i) === 49) {
        const rem = len - 1 - i;
        const need = c - cnt;
        if (need >= 0 && need <= rem) {
          res += NCR_3621[rem][need];
        }
        cnt++;
      }
    }
    if (cnt === c) res++;
    return res;
  };

  let ans = 0;
  for (let c = 2; c <= len; c++) {
    if (DEPTH_3621[c] === k - 1) {
      ans += count(c);
    }
  }
  return ans;
};
```

### Go

> 源码：[3621 Number of Integers With Popcount-Depth Equal to K I.go](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.go)

```go
// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/

import (
	"math/bits"
	"strconv"
)

func popcountDepth(n int64, k int) int64 {
	if k == 0 {
		return 1
	}
	bin := strconv.FormatInt(n, 2)
	length := len(bin)
	if k == 1 {
		return int64(length - 1)
	}

	var ncr [65][65]int64
	for i := 0; i <= 64; i++ {
		for j := 0; j <= i; j++ {
			if j == 0 || j == i {
				ncr[i][j] = 1
			} else {
				ncr[i][j] = ncr[i-1][j] + ncr[i-1][j-1]
			}
		}
	}

	var depth [65]int
	for i := 2; i <= 64; i++ {
		depth[i] = depth[bits.OnesCount(uint(i))] + 1
	}

	count := func(c int) int64 {
		var res int64
		cnt := 0
		for i := 0; i < length; i++ {
			if bin[i] == '1' {
				rem := length - 1 - i
				need := c - cnt
				if need >= 0 && need <= rem {
					res += ncr[rem][need]
				}
				cnt++
			}
		}
		if cnt == c {
			res++
		}
		return res
	}

	var ans int64
	for c := 2; c <= length; c++ {
		if depth[c] == k-1 {
			ans += count(c)
		}
	}
	return ans
}
```

### Rust

> 源码：[3621 Number of Integers With Popcount-Depth Equal to K I.rs](./3621%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/

impl Solution {
    pub fn popcount_depth(n: i64, k: i32) -> i64 {
        if k == 0 {
            return 1;
        }
        let len = (64 - n.leading_zeros()) as usize;
        if k == 1 {
            return (len - 1) as i64;
        }

        const MAX_BITS: usize = 64;
        let mut ncr = [[0i64; MAX_BITS + 1]; MAX_BITS + 1];
        for i in 0..=MAX_BITS {
            for j in 0..=i {
                ncr[i][j] = if j == 0 || j == i {
                    1
                } else {
                    ncr[i - 1][j] + ncr[i - 1][j - 1]
                };
            }
        }

        let mut depth = [0i32; MAX_BITS + 1];
        for i in 2..=MAX_BITS {
            depth[i] = depth[i.count_ones() as usize] + 1;
        }

        let count = |c: usize| -> i64 {
            let mut res = 0i64;
            let mut cnt = 0usize;
            for rem in (0..len).rev() {
                if ((n >> rem) & 1) == 1 {
                    if c >= cnt {
                        let need = c - cnt;
                        if need <= rem {
                            res += ncr[rem][need];
                        }
                    }
                    cnt += 1;
                }
            }
            if cnt == c {
                res += 1;
            }
            res
        };

        let mut ans = 0i64;
        for c in 2..=len {
            if depth[c] == k - 1 {
                ans += count(c);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3621](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/) · [LeetCode #3621](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/)。
