# [1458. 两个子序列的最大点积 (Max Dot Product of Two Subsequences)](https://leetcode.cn/problems/max-dot-product-of-two-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/max-dot-product-of-two-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-dot-product-of-two-subsequences/description/) | 源码：[JavaScript](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.js) · [Go](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.go) · [Rust](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.rs)

## 题目描述

<p>给你两个数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;。</p>

<p>请你返回 <code>nums1</code> 和 <code>nums2</code> 中两个长度相同的 <strong>非空</strong> 子序列的最大点积。</p>

<p>数组的非空子序列是通过删除原数组中某些元素（可能一个也不删除）后剩余数字组成的序列，但不能改变数字间相对顺序。比方说，<code>[2,3,5]</code>&nbsp;是&nbsp;<code>[1,2,3,4,5]</code>&nbsp;的一个子序列而&nbsp;<code>[1,5,3]</code>&nbsp;不是。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,1,-2,5], nums2 = [3,0,-6]
<strong>输出：</strong>18
<strong>解释：</strong>从 nums1 中得到子序列 [2,-2] ，从 nums2 中得到子序列 [3,-6] 。
它们的点积为 (2*3 + (-2)*(-6)) = 18 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [3,-2], nums2 = [2,-6,7]
<strong>输出：</strong>21
<strong>解释：</strong>从 nums1 中得到子序列 [3] ，从 nums2 中得到子序列 [7] 。
它们的点积为 (3*7) = 21 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [-1,-1], nums2 = [1,1]
<strong>输出：</strong>-1
<strong>解释：</strong>从 nums1 中得到子序列 [-1] ，从 nums2 中得到子序列 [1] 。
它们的点积为 -1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 500</code></li>
	<li><code>-1000 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>点积：</strong></p>

<pre>
定义 <code><strong>a</strong>&nbsp;= [<em>a</em><sub>1</sub>,&nbsp;<em>a</em><sub>2</sub>,…,&nbsp;<em>a</em><sub><em>n</em></sub>]</code> 和<strong> <code>b</code></strong><code>&nbsp;= [<em>b</em><sub>1</sub>,&nbsp;<em>b</em><sub>2</sub>,…,&nbsp;<em>b</em><sub><em>n</em></sub>]</code> 的点积为：

<img alt="\mathbf{a}\cdot \mathbf{b} = \sum_{i=1}^n a_ib_i = a_1b_1 + a_2b_2 + \cdots + a_nb_n " class="tex" src="./images/c329bf86e747d74f55ed2e17c36fd83f.png" />

这里的 <strong>Σ</strong> 指示总和符号。
</pre>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子序列须非空，元素可正可负， $m,n\le 500$。若按 LCS 只取正贡献会漏掉「只能选一对负数乘积」的情形。
>
> $f[i][j]$ 表示两数组前缀的最大点积：可丢掉 $\textit{nums1}[i-1]$ 或 $\textit{nums2}[j-1]$，也可强制配对，并允许丢弃此前的负前缀（ $\max(0,f[i-1][j-1])+x\cdot y$）。初值 $-\infty$ 保证至少选一对。

我们定义 $f[i][j]$ 表示 $\textit{nums1}$ 的前 $i$ 个元素和 $\textit{nums2}$ 的前 $j$ 个元素构成的两个子序列的最大点积。初始时 $f[i][j] = -\infty$。

对于 $f[i][j]$，我们有以下几种情况：

1. 不选 $\textit{nums1}[i-1]$ 或者不选 $\textit{nums2}[j-1]$，即 $f[i][j] = \max(f[i-1][j], f[i][j-1])$；
2. 选 $\textit{nums1}[i-1]$ 和 $\textit{nums2}[j-1]$，即 $f[i][j] = \max(f[i][j], \max(0, f[i-1][j-1]) + \textit{nums1}[i-1] \times \textit{nums2}[j-1])$。

最终答案即为 $f[m][n]$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Subsequences must be non-empty and values may be negative. $m,n\le 500$. Taking only positive products like LCS would miss a single negative pair.
>
> $f[i][j]$ is the best dot product of the two prefixes: drop one end, or pair them and optionally discard a negative prefix via $\max(0,f[i-1][j-1])+x\cdot y$. $-\infty$ forces at least one pair.

We define $f[i][j]$ to represent the maximum dot product of two subsequences formed by the first $i$ elements of $\textit{nums1}$ and the first $j$ elements of $\textit{nums2}$. Initially, $f[i][j] = -\infty$.

For $f[i][j]$, we have the following cases:

1. Do not select $\textit{nums1}[i-1]$ or do not select $\textit{nums2}[j-1]$, i.e., $f[i][j] = \max(f[i-1][j], f[i][j-1])$;
2. Select $\textit{nums1}[i-1]$ and $\textit{nums2}[j-1]$, i.e., $f[i][j] = \max(f[i][j], \max(0, f[i-1][j-1]) + \textit{nums1}[i-1] \times \textit{nums2}[j-1])$.

The final answer is $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of the arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["初始化 DP 表 f 为 -∞（确保子序列非空）"]
    A --> B["双重循环枚举 i = 1..m，j = 1..n"]
    B --> C["计算配对乘积 v = nums1[i-1] × nums2[j-1]"]
    C --> D["转移取最大：丢弃左端 f[i-1][j]、丢弃右端 f[i][j-1]"]
    D --> E["或配对并按需舍弃负前缀：max(0, f[i-1][j-1]) + v"]
    E --> F{"是否填完 DP 表?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1458 Max Dot Product of Two Subsequences.js](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-dot-product-of-two-subsequences/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function maxDotProduct(nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    const f = Array.from({
        length: m + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>-Infinity));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            const v = nums1[i - 1] * nums2[j - 1];
            f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
            f[i][j] = Math.max(f[i][j], Math.max(0, f[i - 1][j - 1]) + v);
        }
    }
    return f[m][n];
}
```

### Go

> 源码：[1458 Max Dot Product of Two Subsequences.go](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/max-dot-product-of-two-subsequences/description/

func maxDotProduct(nums1 []int, nums2 []int) int {
	m, n := len(nums1), len(nums2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
		for j := range f[i] {
			f[i][j] = math.MinInt32
		}
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			v := nums1[i-1] * nums2[j-1]
			f[i][j] = max(f[i-1][j], f[i][j-1])
			f[i][j] = max(f[i][j], max(0, f[i-1][j-1])+v)
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[1458 Max Dot Product of Two Subsequences.rs](./1458%20Max%20Dot%20Product%20of%20Two%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/max-dot-product-of-two-subsequences/description/

impl Solution {
    pub fn max_dot_product(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let m = nums1.len();
        let n = nums2.len();
        let mut f = vec![vec![i32::MIN; n + 1]; m + 1];

        for i in 1..=m {
            for j in 1..=n {
                let v = nums1[i - 1] * nums2[j - 1];
                f[i][j] = f[i][j].max(f[i - 1][j]).max(f[i][j - 1]);
                f[i][j] = f[i][j].max(f[i - 1][j - 1].max(0) + v);
            }
        }

        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1458](https://leetcode.cn/problems/max-dot-product-of-two-subsequences/description/) · [LeetCode #1458](https://leetcode.com/problems/max-dot-product-of-two-subsequences/description/)。
