# [3796. 找到带限制序列的最大值 (Find Maximum Value in a Constrained Sequence)](https://leetcode.cn/problems/find-maximum-value-in-a-constrained-sequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-value-in-a-constrained-sequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/) | 源码：[JavaScript](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.js) · [Go](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.go) · [Rust](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，一个二维整数数组 <code>restrictions</code>，以及一个长度为 <code>n - 1</code> 的整数数组 <code>diff</code>。你的任务是构造一个长度为 <code>n</code> 的序列，记为 <code>a[0], a[1], ..., a[n - 1]</code>，使其满足以下条件：</p>

<ul>
	<li><code>a[0]</code> 为 0。</li>
	<li>序列中的所有元素都是 <strong>非负整数&nbsp;</strong>。</li>
	<li>对于每个下标 <code>i</code> (<code>0 &lt;= i &lt;= n - 2</code>)，满足 <code>abs(a[i] - a[i + 1]) &lt;= diff[i]</code>。</li>
	<li>对于每个 <code>restrictions[i] = [idx, maxVal]</code>，序列中位置 <code>idx</code> 的值不得超过 <code>maxVal</code>（即 <code>a[idx] &lt;= maxVal</code>）。</li>
</ul>

<p>你的目标是在满足上述所有条件的情况下，构造一个合法的序列并 <strong>最大化</strong> 该序列中的 <strong>最大</strong> 值。</p>

<p>返回一个整数，表示最优序列中出现的 <strong>最大</strong> 值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 10, restrictions = [[3,1],[8,1]], diff = [2,2,3,1,4,5,1,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>序列 <code>a = [0, 2, 4, 1, 2, 6, 2, 1, 1, 3]</code> 满足给定的限制条件（<code>a[3] &lt;= 1</code> 且 <code>a[8] &lt;= 1</code>）。</li>
	<li>序列中的最大值为 6。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 8, restrictions = [[3,2]], diff = [3,5,2,4,2,3,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>序列 <code>a = [0, 3, 3, 2, 6, 8, 11, 12]</code> 满足给定的限制条件（<code>a[3] &lt;= 2</code>）。</li>
	<li>序列中的最大值为 12。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= restrictions.length &lt;= n - 1</code></li>
	<li><code>restrictions[i].length == 2</code></li>
	<li><code>restrictions[i] = [idx, maxVal]</code></li>
	<li><code>1 &lt;= idx &lt; n</code></li>
	<li><code>1 &lt;= maxVal &lt;= 10<sup>6</sup></code></li>
	<li><code>diff.length == n - 1</code></li>
	<li><code>1 &lt;= diff[i] &lt;= 10</code></li>
	<li><code>restrictions[i][0]</code> 的值是唯一的。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 序列从 $0$ 出发，相邻差受 $\textit{diff}$ 限制，若干位置还有上界。先忽略上界得到各点可达的最大高度，再把限制向左右按 $\textit{diff}$ 传播，取点态最小上界；答案是这些高度的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The sequence starts at $0$, neighboring values differ by at most $\textit{diff}[i]$, and some indices have caps. We first form the unconstrained peak heights, then propagate every restriction left and right through the $\textit{diff}$ limits and take the pointwise minimum; the answer is the maximum of those heights.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、restrictions 与相邻差限制 diff"]) --> A["初始化 dp[0] = 0 其余为无穷大并应用上界"]
    A --> B["从左向右松弛 dp[i+1] = min(dp[i+1], dp[i] + diff[i])"]
    B --> C["从右向左松弛 dp[i] = min(dp[i], dp[i+1] + diff[i])"]
    C --> D["取所有位置可达高度的最大值"]
    D --> Z(["返回序列最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3796 Find Maximum Value in a Constrained Sequence.js](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/
 */

/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[]} diff
 * @return {number}
 */
var findMaxVal = function(n, restrictions, diff) {
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (const [idx, maxVal] of restrictions) {
    if (maxVal < dp[idx]) dp[idx] = maxVal;
  }
  for (let i = 0; i < n - 1; i++) {
    const cand = dp[i] + diff[i];
    if (cand < dp[i + 1]) dp[i + 1] = cand;
  }
  for (let i = n - 2; i >= 0; i--) {
    const cand = dp[i + 1] + diff[i];
    if (cand < dp[i]) dp[i] = cand;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] > ans) ans = dp[i];
  }
  return ans;
};
```

### Go

> 源码：[3796 Find Maximum Value in a Constrained Sequence.go](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/

import (
	"math"
	"slices"
)
func findMaxVal(n int, restrictions [][]int, diff []int) int {
	maxVal := make([]int, n)
	for i := range maxVal {
		maxVal[i] = math.MaxInt
	}
	for _, r := range restrictions {
		maxVal[r[0]] = r[1]
	}

	a := make([]int, n)
	for i, d := range diff {
		a[i+1] = min(a[i]+d, maxVal[i+1])
	}
	for i := n - 2; i > 0; i-- {
		a[i] = min(a[i], a[i+1]+diff[i])
	}
	return slices.Max(a)
}
```

### Rust

> 源码：[3796 Find Maximum Value in a Constrained Sequence.rs](./3796%20Find%20Maximum%20Value%20in%20a%20Constrained%20Sequence.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/

impl Solution {
    pub fn find_max_val(n: i32, restrictions: Vec<Vec<i32>>, diff: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut max_val = vec![i64::MAX; n];
        for r in restrictions {
            let idx = r[0] as usize;
            max_val[idx] = max_val[idx].min(r[1] as i64);
        }

        let mut a = vec![0i64; n];
        for (i, &d) in diff.iter().enumerate() {
            a[i + 1] = (a[i] + d as i64).min(max_val[i + 1]);
        }
        for i in (1..n - 1).rev() {
            a[i] = a[i].min(a[i + 1] + diff[i] as i64);
        }
        a.into_iter().max().unwrap() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3796](https://leetcode.cn/problems/find-maximum-value-in-a-constrained-sequence/description/) · [LeetCode #3796](https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/description/)。
