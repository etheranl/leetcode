# [3656. 判断是否存在简单图 (Determine if a Simple Graph Exists) 🔒](https://leetcode.cn/problems/determine-if-a-simple-graph-exists/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-if-a-simple-graph-exists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/) | 源码：[JavaScript](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.js) · [Go](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.go) · [Rust](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>degrees</code>，其中&nbsp;<code>degrees[i]</code>&nbsp;表示第 <code>i</code> 个顶点的期望度数。</p>

<p>你的任务是确定是否存在一个&nbsp;<strong>恰好</strong> 具有这些顶点度数的 <strong>无向简单</strong> 图。</p>

<p>一个 <strong>简单</strong> 图没有自环或同一对顶点之间的平行边。</p>

<p>如果存在这样的图，返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>degrees = [3,1,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-08-13-at-24347-am.png" style="width: 200px; height: 132px;" /></p>

<p>一个可能的无向简单图是：</p>

<ul>
	<li>边：<code>(0, 1), (0, 2), (0, 3), (2, 3)</code></li>
	<li>度数：<code>deg(0) = 3</code>，<code>deg(1) = 1</code>，<code>deg(2) = 2</code>，<code>deg(3) = 2</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>degrees = [1,3,3,1]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>degrees[1] = 3</code> 和&nbsp;<code>degrees[2] = 3</code> 意味着它们必须连接到所有其他顶点。</li>
	<li>这需要&nbsp;<code>degrees[0]</code> 和&nbsp;<code>degrees[3]</code>&nbsp;至少是 2，但它们都等于 1，这违反了需求。</li>
	<li>因此，答案是&nbsp;<code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == degrees.length &lt;= 10<sup>​​​​​​​5</sup></code></li>
	<li><code>0 &lt;= degrees[i] &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 给定度数序列，判断是否存在简单无向图。Havel–Hakimi 反复将最大度 $d$ 与其后 $d$ 个顶点连边，但 $n\le 10^5$ 时每次排序过慢。
>
> Erdős–Gállai 定理把判定写成若干前缀不等式，再加度数和为偶数。排序后用前缀和在 $O(n)$ 内验证。
>
> 先检查 $\sum \deg$ 为偶数且每个度数不超过 $n-1$，再按定理比较第 $k$ 大度之和与右边的截断和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We are given a degree sequence and must decide whether a simple undirected graph exists. Havel–Hakimi resorts after every step and is too slow for $n\le 10^5$.
>
> The Erdős–Gállai theorem replaces that loop by prefix inequalities together with an even degree sum. After sorting, prefix sums verify the inequalities in linear time.
>
> Reject an odd sum or a degree above $n-1$, then compare the sum of the $k$ largest degrees with the truncated right-hand side of the theorem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入度数数组 degrees"]) --> A["求总度数 total, 降序排列度数序列 d"]
    A --> B{"total 为偶数且最大度 ≤ n - 1?"}
    B -->|"否"| C(["返回 false"])
    B -->|"是"| D["枚举 k = 1 到 n 维护前缀和 lhs"]
    D --> E["用截断后缀和验证 Erdos-Gallai 不等式"]
    E --> F{"所有 k 均满足不等式?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3656 Determine if a Simple Graph Exists.js](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/
 */

var simpleGraphExists = function(degrees) {
  let total = 0;
  for (let i = 0; i < degrees.length; i++) total += degrees[i];
  if (total % 2 !== 0) return false;

  const d = degrees.slice().sort((a, b) => b - a);
  const n = d.length;
  let lhs = 0;
  let suffix1 = total;
  let suffix2 = 0;
  let i = n - 1;

  for (let k = 1; k <= n; k++) {
    lhs += d[k - 1];
    suffix1 -= d[k - 1];
    while (i >= 0 && d[i] < k) {
      suffix2 += d[i];
      i--;
    }
    const rhs = k * (k - 1) + (i - k + 1 > 0 ? (i - k + 1) * k + suffix2 : suffix1);
    if (lhs > rhs) return false;
  }
  return true;
};
```

### Go

> 源码：[3656 Determine if a Simple Graph Exists.go](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.go)

```go
// @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/

import "slices"

func simpleGraphExists(degrees []int) bool {
	var total int64
	for _, deg := range degrees {
		total += int64(deg)
	}
	if total%2 != 0 {
		return false
	}

	d := slices.Clone(degrees)
	slices.SortFunc(d, func(a, b int) int {
		if b < a {
			return -1
		}
		if b > a {
			return 1
		}
		return 0
	})

	n := len(d)
	var lhs, suffix2 int64
	suffix1 := total
	i := n - 1

	for k := 1; k <= n; k++ {
		lhs += int64(d[k-1])
		suffix1 -= int64(d[k-1])
		for i >= 0 && d[i] < k {
			suffix2 += int64(d[i])
			i--
		}
		k64 := int64(k)
		rhs := k64 * (k64 - 1)
		if i-k+1 > 0 {
			rhs += int64(i-k+1)*k64 + suffix2
		} else {
			rhs += suffix1
		}
		if lhs > rhs {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3656 Determine if a Simple Graph Exists.rs](./3656%20Determine%20if%20a%20Simple%20Graph%20Exists.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/

impl Solution {
    pub fn simple_graph_exists(degrees: Vec<i32>) -> bool {
        let total: i64 = degrees.iter().map(|&x| x as i64).sum();
        if total % 2 != 0 {
            return false;
        }
        let mut d: Vec<i64> = degrees.into_iter().map(|x| x as i64).collect();
        d.sort_unstable_by(|a, b| b.cmp(a));
        let n = d.len();
        let mut lhs = 0i64;
        let mut suffix1 = total;
        let mut suffix2 = 0i64;
        let mut i = n as isize - 1;

        for k in 1..=n {
            let k64 = k as i64;
            lhs += d[k - 1];
            suffix1 -= d[k - 1];
            while i >= 0 && d[i as usize] < k64 {
                suffix2 += d[i as usize];
                i -= 1;
            }
            let rem = i - (k as isize) + 1;
            let rhs = k64 * (k64 - 1)
                + if rem > 0 {
                    rem as i64 * k64 + suffix2
                } else {
                    suffix1
                };
            if lhs > rhs {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3656](https://leetcode.cn/problems/determine-if-a-simple-graph-exists/description/) · [LeetCode #3656](https://leetcode.com/problems/determine-if-a-simple-graph-exists/description/)。
