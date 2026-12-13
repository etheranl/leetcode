# [3287. 求出数组中最大序列值 (Find the Maximum Sequence Value of Array)](https://leetcode.cn/problems/find-the-maximum-sequence-value-of-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-sequence-value-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/) | 源码：[JavaScript](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.js) · [Go](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.go) · [Rust](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。</p>

<p>定义长度为 <code>2 * x</code>&nbsp;的序列 <code>seq</code>&nbsp;的 <strong>值</strong>&nbsp;为：</p>

<ul>
	<li><code>(seq[0] OR seq[1] OR ... OR seq[x - 1]) XOR (seq[x] OR seq[x + 1] OR ... OR seq[2 * x - 1])</code>.</li>
</ul>

<p>请你求出 <code>nums</code>&nbsp;中所有长度为 <code>2 * k</code>&nbsp;的 <span data-keyword="subsequence-array">子序列</span> 的 <strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,6,7], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>子序列&nbsp;<code>[2, 7]</code>&nbsp;的值最大，为&nbsp;<code>2 XOR 7 = 5</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,2,5,6,7], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>子序列&nbsp;<code>[4, 5, 6, 7]</code>&nbsp;的值最大，为&nbsp;<code>(4 OR 5) XOR (6 OR 7) = 2</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 400</code></li>
	<li><code>1 &lt;= nums[i] &lt; 2<sup>7</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前后缀分解 + 枚举

> **思考**
>
> 从左右各选 $k$ 个数，求两段 OR 之 XOR 的最大。 $n\le 400$、 $k\le n/2$，值 $<128$，枚举划分点后子集 OR 可用布尔 DP。
>
> $f[i][j][x]$ 表示前 $i$ 个里选 $j$ 个能否 OR 出 $x$，后缀 $g$ 对称。在切点 $i\in[k,n-k]$ 枚举能达到的 $x,y$，更新 $x\oplus y$。值域 $2^7$ 使三维布尔表可接受。

我们考虑将序列分成两部分，前 $k$ 个元素和后 $k$ 个元素，分别计算前后缀的所有可能的异或值。

定义 $f[i][j][x]$ 表示前 $i$ 个元素中取 $j$ 个元素，是否存在一个子集的异或值为 $x$，定义 $g[i][j][y]$ 表示从下标 $i$ 开始取 $j$ 个元素，是否存在一个子集的异或值为 $y$。

考虑 $f[i][j][x]$ 的转移方程，对于第 $i$ 个元素（从 $0$ 开始），我们可以选择不取，也可以选择取，因此有：

$$
f[i + 1][j][x] = f[i + 1][j][x] \lor f[i][j][x] \\
f[i + 1][j + 1][x \lor \textit{nums}[i]] = f[i + 1][j + 1][x \lor \textit{nums}[i]] \lor f[i][j][x]
$$

对于 $g[i][j][y]$ 的转移方程，同样对于第 $i$ 个元素（从 $n - 1$ 开始），我们可以选择不取，也可以选择取，因此有：

$$
g[i - 1][j][y] = g[i - 1][j][y] \lor g[i][j][y] \\
g[i - 1][j + 1][y \lor \textit{nums}[i - 1]] = g[i - 1][j + 1][y \lor \textit{nums}[i - 1]] \lor g[i][j][y]
$$

最后，我们在 $[k, n - k]$ 的范围内枚举 $i$，对于每一个 $i$，我们枚举 $x$ 和 $y$，其中 $0 \leq x, y < 2^7$，如果 $f[i][k][x]$ 和 $g[i][k][y]$ 均为真，那么我们更新答案 $\textit{ans} = \max(\textit{ans}, x \oplus y)$。

时间复杂度 $O(nmk)$，空间复杂度 $O(nmk)$。其中 $n$ 为数组长度，而 $m = 2^7$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix and Suffix Decomposition + Enumeration

> **Thinking**
>
> Pick $k$ values from a prefix and $k$ from the complementary suffix; maximize OR XOR OR. $n\le 400$, $k\le n/2$, values $<128$, so subset-OR DP at a cut is feasible.
>
> $f[i][j][x]$ is whether $j$ elements among the first $i$ can OR to $x$; $g$ is the suffix analogue. At each cut $i\in[k,n-k]$ enumerate reachable $x,y$ and update $x\oplus y$. The $2^7$ universe keeps the tables small.

We consider dividing the sequence into two parts, the first $k$ elements and the last $k$ elements, and calculate all possible XOR values for the prefixes and suffixes.

Define $f[i][j][x]$ to represent whether there exists a subset with an XOR value of $x$ by taking $j$ elements from the first $i$ elements. Define $g[i][j][y]$ to represent whether there exists a subset with an XOR value of $y$ by taking $j$ elements starting from index $i$.

Consider the transition equation for $f[i][j][x]$. For the $i$-th element (starting from $0$), we can choose to take it or not, so we have:

$$
f[i + 1][j][x] = f[i + 1][j][x] \lor f[i][j][x] \\
f[i + 1][j + 1][x \lor \textit{nums}[i]] = f[i + 1][j + 1][x \lor \textit{nums}[i]] \lor f[i][j][x]
$$

For the transition equation of $g[i][j][y]$, similarly for the $i$-th element (starting from $n - 1$), we can choose to take it or not, so we have:

$$
g[i - 1][j][y] = g[i - 1][j][y] \lor g[i][j][y] \\
g[i - 1][j + 1][y \lor \textit{nums}[i - 1]] = g[i - 1][j + 1][y \lor \textit{nums}[i - 1]] \lor g[i][j][y]
$$

Finally, we enumerate $i$ in the range $[k, n - k]$. For each $i$, we enumerate $x$ and $y$, where $0 \leq x, y < 2^7$. If both $f[i][k][x]$ and $g[i][k][y]$ are true, we update the answer $\textit{ans} = \max(\textit{ans}, x \oplus y)$.

The time complexity is $O(nmk)$, and the space complexity is $O(nmk)$, where $n$ is the length of the array, and $m = 2^7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 k"]) --> A["前缀 DP f[i][j][x] 记录前 i 个选 j 个能否 OR 出 x"]
    A --> B["后缀 DP g[i][j][y] 对称记录后段选 j 个能否 OR 出 y"]
    B --> C["枚举切分点 i ∈ [k, n-k]"]
    C --> D["枚举可达前缀 OR 值 x 与后缀 OR 值 y"]
    D --> E["若 f[i][k][x] 与 g[i][k][y] 均真，更新 max(x ^ y)"]
    E --> Z(["返回最大序列值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3287 Find the Maximum Sequence Value of Array.js](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxValue(nums, k) {
    const m = 1 << 7;
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 2
        }, ()=>Array(m).fill(false)));
    f[0][0][0] = true;
    for(let i = 0; i < n; i++){
        for(let j = 0; j <= k; j++){
            for(let x = 0; x < m; x++){
                if (f[i][j][x]) {
                    f[i + 1][j][x] = true;
                    f[i + 1][j + 1][x | nums[i]] = true;
                }
            }
        }
    }
    const g = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 2
        }, ()=>Array(m).fill(false)));
    g[n][0][0] = true;
    for(let i = n; i > 0; i--){
        for(let j = 0; j <= k; j++){
            for(let y = 0; y < m; y++){
                if (g[i][j][y]) {
                    g[i - 1][j][y] = true;
                    g[i - 1][j + 1][y | nums[i - 1]] = true;
                }
            }
        }
    }
    let ans = 0;
    for(let i = k; i <= n - k; i++){
        for(let x = 0; x < m; x++){
            if (f[i][k][x]) {
                for(let y = 0; y < m; y++){
                    if (g[i][k][y]) {
                        ans = Math.max(ans, x ^ y);
                    }
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3287 Find the Maximum Sequence Value of Array.go](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/

func maxValue(nums []int, k int) int {
	m := 1 << 7
	n := len(nums)

	f := make([][][]bool, n+1)
	for i := range f {
		f[i] = make([][]bool, k+2)
		for j := range f[i] {
			f[i][j] = make([]bool, m)
		}
	}
	f[0][0][0] = true

	for i := 0; i < n; i++ {
		for j := 0; j <= k; j++ {
			for x := 0; x < m; x++ {
				if f[i][j][x] {
					f[i+1][j][x] = true
					f[i+1][j+1][x|nums[i]] = true
				}
			}
		}
	}

	g := make([][][]bool, n+1)
	for i := range g {
		g[i] = make([][]bool, k+2)
		for j := range g[i] {
			g[i][j] = make([]bool, m)
		}
	}
	g[n][0][0] = true

	for i := n; i > 0; i-- {
		for j := 0; j <= k; j++ {
			for y := 0; y < m; y++ {
				if g[i][j][y] {
					g[i-1][j][y] = true
					g[i-1][j+1][y|nums[i-1]] = true
				}
			}
		}
	}

	ans := 0

	for i := k; i <= n-k; i++ {
		for x := 0; x < m; x++ {
			if f[i][k][x] {
				for y := 0; y < m; y++ {
					if g[i][k][y] {
						ans = max(ans, x^y)
					}
				}
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3287 Find the Maximum Sequence Value of Array.rs](./3287%20Find%20the%20Maximum%20Sequence%20Value%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/

impl Solution {
    pub fn max_value(nums: Vec<i32>, k: i32) -> i32 {
        let m = 1usize << 7;
        let n = nums.len();
        let k = k as usize;

        let mut f = vec![vec![vec![false; m]; k + 2]; n + 1];
        f[0][0][0] = true;
        for i in 0..n {
            let v = nums[i] as usize;
            for j in 0..=k {
                for x in 0..m {
                    if f[i][j][x] {
                        f[i + 1][j][x] = true;
                        f[i + 1][j + 1][x | v] = true;
                    }
                }
            }
        }

        let mut g = vec![vec![vec![false; m]; k + 2]; n + 1];
        g[n][0][0] = true;
        for i in (1..=n).rev() {
            let v = nums[i - 1] as usize;
            for j in 0..=k {
                for y in 0..m {
                    if g[i][j][y] {
                        g[i - 1][j][y] = true;
                        g[i - 1][j + 1][y | v] = true;
                    }
                }
            }
        }

        let mut ans = 0usize;
        for i in k..=(n - k) {
            for x in 0..m {
                if f[i][k][x] {
                    for y in 0..m {
                        if g[i][k][y] {
                            ans = ans.max(x ^ y);
                        }
                    }
                }
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3287](https://leetcode.cn/problems/find-the-maximum-sequence-value-of-array/description/) · [LeetCode #3287](https://leetcode.com/problems/find-the-maximum-sequence-value-of-array/description/)。
