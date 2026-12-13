# [1035. 不相交的线 (Uncrossed Lines)](https://leetcode.cn/problems/uncrossed-lines/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/uncrossed-lines/description/) · [LeetCode 英文题面](https://leetcode.com/problems/uncrossed-lines/description/) | 源码：[JavaScript](./1035%20Uncrossed%20Lines.js) · [Go](./1035%20Uncrossed%20Lines.go) · [Rust](./1035%20Uncrossed%20Lines.rs)

## 题目描述

<p>在两条独立的水平线上按给定的顺序写下 <code>nums1</code> 和 <code>nums2</code> 中的整数。</p>

<p>现在，可以绘制一些连接两个数字 <code>nums1[i]</code>&nbsp;和 <code>nums2[j]</code>&nbsp;的直线，这些直线需要同时满足：</p>

<ul>
	<li>&nbsp;<code>nums1[i] == nums2[j]</code></li>
	<li>且绘制的直线不与任何其他连线（非水平线）相交。</li>
</ul>

<p>请注意，连线即使在端点也不能相交：每个数字只能属于一条连线。</p>

<p>以这种方法绘制线条，并返回可以绘制的最大连线数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/142.png" style="width: 400px; height: 286px;" />
<pre>
<strong>输入：</strong>nums1 = <span id="example-input-1-1">[1,4,2]</span>, nums2 = <span id="example-input-1-2">[1,2,4]</span>
<strong>输出：</strong><span id="example-output-1">2</span>
<strong>解释：</strong>可以画出两条不交叉的线，如上图所示。 
但无法画出第三条不相交的直线，因为从 nums1[1]=4 到 nums2[2]=4 的直线将与从 nums1[2]=2 到 nums2[1]=2 的直线相交。
</pre>

<div>
<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = <span id="example-input-2-1">[2,5,1,2,5]</span>, nums2 = <span id="example-input-2-2">[10,5,2,1,5,2]</span>
<strong>输出：</strong><span id="example-output-2">3</span>
</pre>

<div>
<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = <span id="example-input-3-1">[1,3,7,1,7,5]</span>, nums2 = <span id="example-input-3-2">[1,9,2,5,1]</span>
<strong>输出：</strong><span id="example-output-3">2</span></pre>

<p>&nbsp;</p>
</div>
</div>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 500</code></li>
	<li><code>1 &lt;= nums1[i], nums2[j] &lt;= 2000</code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 连线不能交叉，等价于在两序列中取一组下标严格递增的相等对，即最长公共子序列。 $m,n\le 500$，适合 $O(mn)$ 的二维 DP。
>
> 令 $f[i][j]$ 为两序列前缀的最大连线数：末元素相等则来自 $f[i-1][j-1]+1$，否则取少用一侧的较优值。
>
> 填完表格后 $f[m][n]$ 即为答案。

我们定义 $f[i][j]$ 表示 $\textit{nums1}$ 前 $i$ 个数和 $\textit{nums2}$ 前 $j$ 个数的最大连线数。初始时 $f[i][j] = 0$，答案即为 $f[m][n]$。

当 $\textit{nums1}[i-1] = \textit{nums2}[j-1]$ 时，我们可以在 $\textit{nums1}$ 的前 $i-1$ 个数和 $\textit{nums2}$ 的前 $j-1$ 个数的基础上增加一条连线，此时 $f[i][j] = f[i-1][j-1] + 1$。

当 $\textit{nums1}[i-1] \neq \textit{nums2}[j-1]$ 时，我们要么在 $\textit{nums1}$ 的前 $i-1$ 个数和 $\textit{nums2}$ 的前 $j$ 个数的基础上求解，要么在 $\textit{nums1}$ 的前 $i$ 个数和 $\textit{nums2}$ 的前 $j-1$ 个数的基础上求解，取两者的最大值，即 $f[i][j] = \max(f[i-1][j], f[i][j-1])$。

最后返回 $f[m][n]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Non-crossing equal pairs are a common subsequence, so the problem is LCS. $m,n\le 500$ admits an $O(mn)$ table.
>
> $f[i][j]$ is the best score of the two prefixes: equal last elements take $f[i-1][j-1]+1$, otherwise the better of dropping one side.
>
> The answer is $f[m][n]$.

We define $f[i][j]$ to represent the maximum number of connections between the first $i$ numbers of $\textit{nums1}$ and the first $j$ numbers of $\textit{nums2}$. Initially, $f[i][j] = 0$, and the answer is $f[m][n]$.

When $\textit{nums1}[i-1] = \textit{nums2}[j-1]$, we can add a connection based on the first $i-1$ numbers of $\textit{nums1}$ and the first $j-1$ numbers of $\textit{nums2}$. In this case, $f[i][j] = f[i-1][j-1] + 1$.

When $\textit{nums1}[i-1] \neq \textit{nums2}[j-1]$, we either solve based on the first $i-1$ numbers of $\textit{nums1}$ and the first $j$ numbers of $\textit{nums2}$, or solve based on the first $i$ numbers of $\textit{nums1}$ and the first $j-1$ numbers of $\textit{nums2}$, taking the maximum of the two. That is, $f[i][j] = \max(f[i-1][j], f[i][j-1])$.

Finally, return $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["初始化 DP 表 f[m+1][n+1] 为 0"]
    A --> B["双层循环遍历 i ∈ [1,m], j ∈ [1,n]"]
    B --> C{"nums1[i-1] 等于 nums2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1] + 1"]
    C -->|"否"| E["f[i][j] = max(f[i-1][j], f[i][j-1])"]
    D --> B
    E --> B
    B -->|"填表完成"| Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1035 Uncrossed Lines.js](./1035%20Uncrossed%20Lines.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/uncrossed-lines/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxUncrossedLines = function (nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    const f = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (nums1[i - 1] === nums2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
            } else {
                f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
            }
        }
    }
    return f[m][n];
};
```

### Go

> 源码：[1035 Uncrossed Lines.go](./1035%20Uncrossed%20Lines.go)

```go
// @desc see:https://leetcode.com/problems/uncrossed-lines/description/

func maxUncrossedLines(nums1 []int, nums2 []int) int {
	m, n := len(nums1), len(nums2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if nums1[i-1] == nums2[j-1] {
				f[i][j] = f[i-1][j-1] + 1
			} else {
				f[i][j] = max(f[i-1][j], f[i][j-1])
			}
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[1035 Uncrossed Lines.rs](./1035%20Uncrossed%20Lines.rs)

```rust
// @desc see:https://leetcode.com/problems/uncrossed-lines/description/

use std::mem;

impl Solution {
    pub fn max_uncrossed_lines(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut cache = vec![0; nums2.len()];

        for num_1 in nums1 {
            let mut top_left = 0;
            let mut left = 0;

            for (target, &num_2) in cache.iter_mut().zip(&nums2) {
                left = if num_2 == num_1 {
                    top_left + 1
                } else {
                    left.max(*target)
                };

                top_left = mem::replace(target, left);
            }
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1035](https://leetcode.cn/problems/uncrossed-lines/description/) · [LeetCode #1035](https://leetcode.com/problems/uncrossed-lines/description/)。
