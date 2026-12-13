# [3836. 恰好 K 个下标对的最大得分 (Maximum Score Using Exactly K Pairs)](https://leetcode.cn/problems/maximum-score-using-exactly-k-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-using-exactly-k-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/) | 源码：[JavaScript](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.js) · [Go](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.go) · [Rust](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.rs)

## 题目描述

<p>给你两个长度分别为 <code>n</code> 和 <code>m</code> 的整数数组 <code>nums1</code> 和 <code>nums2</code>，以及一个整数 <code>k</code>。</p>

<p>你必须 <strong>恰好</strong> 选择 <code>k</code> 对下标&nbsp;<code>(i<sub>1</sub>, j<sub>1</sub>), (i<sub>2</sub>, j<sub>2</sub>), ..., (i<sub>k</sub>, j<sub>k</sub>)</code>，使得：</p>

<ul>
	<li><code>0 &lt;= i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>k</sub> &lt; n</code></li>
	<li><code>0 &lt;= j<sub>1</sub> &lt; j<sub>2</sub> &lt; ... &lt; j<sub>k</sub> &lt; m</code></li>
</ul>

<p>对于每对选择的下标&nbsp;<code>(i, j)</code>，你将获得 <code>nums1[i] * nums2[j]</code> 的得分。</p>

<p>总 <strong>得分</strong> 是所有选定下标对的乘积的 <strong>总和</strong>。</p>

<p>返回一个整数，表示可以获得的 <strong>最大</strong> 总得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [1,3,2], nums2 = [4,5,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的下标对选择方案是：</p>

<ul>
	<li><code>(i<sub>1</sub>, j<sub>1</sub>) = (1, 0)</code>，得分为 <code>3 * 4 = 12</code></li>
	<li><code>(i<sub>2</sub>, j<sub>2</sub>) = (2, 1)</code>，得分为 <code>2 * 5 = 10</code></li>
</ul>

<p>总得分为 <code>12 + 10 = 22</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [-2,0,5], nums2 = [-3,4,-1,2], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">26</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的下标对选择方案是：</p>

<ul>
	<li><code>(i<sub>1</sub>, j<sub>1</sub>) = (0, 0)</code>，得分为 <code>-2 * -3 = 6</code></li>
	<li><code>(i<sub>2</sub>, j<sub>2</sub>) = (2, 1)</code>，得分为 <code>5 * 4 = 20</code></li>
</ul>

<p>总得分为 <code>6 + 20 = 26</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [-3,-2], nums2 = [1,2], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-7</span></p>

<p><strong>解释：</strong></p>

<p>最优的下标对选择方案是：</p>

<ul>
	<li><code>(i<sub>1</sub>, j<sub>1</sub>) = (0, 0)</code>，得分为 <code>-3 * 1 = -3</code></li>
	<li><code>(i<sub>2</sub>, j<sub>2</sub>) = (1, 1)</code>，得分为 <code>-2 * 2 = -4</code></li>
</ul>

<p>总得分为 <code>-3 + (-4) = -7</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length &lt;= 100</code></li>
	<li><code>1 &lt;= m == nums2.length &lt;= 100</code></li>
	<li><code>-10<sup>6</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(n, m)</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 在两个数组中各取递增下标的 $k$ 对，得分乘积之和最大。 $n,m \le 100$， $k \le \min(n,m)$，状态规模允许三维 DP。
>
> 一对必须同时消耗两侧各一个元素，且相对顺序不能回头。决策是：跳过 $\textit{nums1}$ 当前、跳过 $\textit{nums2}$ 当前，或二者配对。
>
> 令 $f[i][j][k]$ 为两侧前缀取恰好 $k$ 对的最大得分，按上述三种转移。
>
> 边界为空前缀零对得分为 $0$，其余为负无穷，答案为 $f[n][m][K]$。

我们记数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度分别为 $n$ 和 $m$，记题目中的 $k$ 为 $K$。

我们定义一个三维数组 $f$，其中 $f[i][j][k]$ 表示在 $\textit{nums1}$ 的前 $i$ 个元素和 $\textit{nums2}$ 的前 $j$ 个元素中选择恰好 $k$ 对下标对的最大得分。初始时 $f[0][0][0] = 0$，其他 $f[i][j][k]$ 的值为负无穷。

我们可以通过以下状态转移方程来计算 $f[i][j][k]$：

$$
f[i][j][k] = \max\begin{cases}
f[i-1][j][k], \\
f[i][j-1][k], \\
f[i-1][j-1][k-1] + \textit{nums1}[i-1] * \textit{nums2}[j-1]
\end{cases}
$$

其中第一种情况表示不选择 $\textit{nums1}$ 的第 $i$ 个元素，第二种情况表示不选择 $\textit{nums2}$ 的第 $j$ 个元素，第三种情况表示选择 $\textit{nums1}$ 的第 $i$ 个元素和 $\textit{nums2}$ 的第 $j$ 个元素作为一对下标对。

最终我们需要返回 $f[n][m][K]$。

时间复杂度 $O(mn \times K)$，空间复杂度 $O(mn \times K)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度，而 $K$ 是题目中的 $k$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Pick $k$ index-increasing pairs from two arrays and maximize the sum of products. $n,m \le 100$ and $k \le \min(n,m)$ fit a 3-D DP.
>
> A pair consumes one element from each side and cannot go backwards. The choices are skip $\textit{nums1}$, skip $\textit{nums2}$, or pair both.
>
> Let $f[i][j][k]$ be the best score using the two prefixes and exactly $k$ pairs, with those three transitions.
>
> The empty prefixes with zero pairs score $0$; other states start at $-\infty$. The answer is $f[n][m][K]$.

We denote the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$ as $n$ and $m$ respectively, and denote $k$ in the problem as $K$.

We define a three-dimensional array $f$, where $f[i][j][k]$ represents the maximum score of selecting exactly $k$ index pairs from the first $i$ elements of $\textit{nums1}$ and the first $j$ elements of $\textit{nums2}$. Initially, $f[0][0][0] = 0$, and all other values of $f[i][j][k]$ are negative infinity.

We can calculate $f[i][j][k]$ through the following state transition equation:

$$
f[i][j][k] = \max\begin{cases}
f[i-1][j][k], \\
f[i][j-1][k], \\
f[i-1][j-1][k-1] + \textit{nums1}[i-1] * \textit{nums2}[j-1]
\end{cases}
$$

The first case represents not selecting the $i$-th element of $\textit{nums1}$, the second case represents not selecting the $j$-th element of $\textit{nums2}$, and the third case represents selecting the $i$-th element of $\textit{nums1}$ and the $j$-th element of $\textit{nums2}$ as a pair of indices.

Finally, we need to return $f[n][m][K]$.

The time complexity is $O(mn \times K)$, and the space complexity is $O(mn \times K)$, where $n$ and $m$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$ respectively, and $K$ is $k$ in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2 与目标对数 K"]) --> A["初始化三维 DP 数组 f[i][j][t] 为负无穷且 f[0][0][0] = 0"]
    A --> B["三重循环枚举 i, j 与已配对数 t"]
    B --> C["状态转移：跳过 nums1[i]、跳过 nums2[j] 或二者配对"]
    C --> D["配对时从 f[i-1][j-1][t-1] + nums1[i]*nums2[j] 取最大"]
    D --> B
    B -->|"状态转移完毕"| Z(["返回 f[n][m][K]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3836 Maximum Score Using Exactly K Pairs.js](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function maxScore(nums1, nums2, K) {
    const n = nums1.length, m = nums2.length;
    const NEG = -1e18;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: m + 1
        }, ()=>Array(K + 1).fill(NEG)));
    f[0][0][0] = 0;
    for(let i = 0; i <= n; i++){
        for(let j = 0; j <= m; j++){
            for(let k = 0; k <= K; k++){
                if (i > 0) {
                    f[i][j][k] = Math.max(f[i][j][k], f[i - 1][j][k]);
                }
                if (j > 0) {
                    f[i][j][k] = Math.max(f[i][j][k], f[i][j - 1][k]);
                }
                if (i > 0 && j > 0 && k > 0) {
                    f[i][j][k] = Math.max(f[i][j][k], f[i - 1][j - 1][k - 1] + nums1[i - 1] * nums2[j - 1]);
                }
            }
        }
    }
    return f[n][m][K];
}
```

### Go

> 源码：[3836 Maximum Score Using Exactly K Pairs.go](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/

func maxScore(nums1 []int, nums2 []int, K int) int64 {
	n, m := len(nums1), len(nums2)
	NEG := int64(math.MinInt64 / 4)
	f := make([][][]int64, n+1)
	for i := 0; i <= n; i++ {
		f[i] = make([][]int64, m+1)
		for j := 0; j <= m; j++ {
			f[i][j] = make([]int64, K+1)
			for k := 0; k <= K; k++ {
				f[i][j][k] = NEG
			}
		}
	}
	f[0][0][0] = 0
	for i := 0; i <= n; i++ {
		for j := 0; j <= m; j++ {
			for k := 0; k <= K; k++ {
				if i > 0 {
					f[i][j][k] = max(f[i][j][k], f[i-1][j][k])
				}
				if j > 0 {
					f[i][j][k] = max(f[i][j][k], f[i][j-1][k])
				}
				if i > 0 && j > 0 && k > 0 {
					f[i][j][k] = max(
						f[i][j][k],
						f[i-1][j-1][k-1]+int64(nums1[i-1])*int64(nums2[j-1]),
					)
				}
			}
		}
	}
	return f[n][m][K]
}
```

### Rust

> 源码：[3836 Maximum Score Using Exactly K Pairs.rs](./3836%20Maximum%20Score%20Using%20Exactly%20K%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/

impl Solution {
    pub fn max_score(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> i64 {
        let n = nums1.len();
        let m = nums2.len();
        let k = k as usize;
        let neg = i64::MIN / 4;
        let mut prev = vec![vec![neg; k + 1]; m + 1];

        for i in 0..=n {
            let mut curr = vec![vec![neg; k + 1]; m + 1];
            if i == 0 {
                curr[0][0] = 0;
            }
            for j in 0..=m {
                for t in 0..=k {
                    if i > 0 {
                        curr[j][t] = curr[j][t].max(prev[j][t]);
                    }
                    if j > 0 {
                        curr[j][t] = curr[j][t].max(curr[j - 1][t]);
                    }
                    if i > 0 && j > 0 && t > 0 {
                        let prod = nums1[i - 1] as i64 * nums2[j - 1] as i64;
                        curr[j][t] = curr[j][t].max(prev[j - 1][t - 1] + prod);
                    }
                }
            }
            prev = curr;
        }

        prev[m][k]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3836](https://leetcode.cn/problems/maximum-score-using-exactly-k-pairs/description/) · [LeetCode #3836](https://leetcode.com/problems/maximum-score-using-exactly-k-pairs/description/)。
