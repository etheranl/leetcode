# [1714. 数组中特殊等间距元素的和 (Sum Of Special Evenly-Spaced Elements In Array) 🔒](https://leetcode.cn/problems/sum-of-special-evenly-spaced-elements-in-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-special-evenly-spaced-elements-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/) | 源码：[JavaScript](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.js) · [Go](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.go) · [Rust](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.rs)

## 题目描述

<p>给定一个<strong>索引从 0 开始</strong>的整数类型数组 <code>nums</code> ，包含 <code>n</code> 个非负整数。</p>

<p>另外给定一个（包含查询指令的）数组 <code>queries</code> ，其中 <code>queries[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>。 第 <code>i</code> 个查询指令的答案是 <code>nums[j]</code> 中满足该条件的所有元素的和： <code>x<sub>i</sub> &lt;= j &lt; n</code> 且 <code>(j - x<sub>i</sub>)</code> 能被 <code>y<sub>i</sub></code> 整除。</p>

<p>返回一个数组<em> </em><code>answer</code>，其中<em>  </em><code>answer.length == queries.length</code> 且 <code>answer[i]</code> 是第 <code>i</code> 个查询指令的答案对 <code>10<sup>9 </sup>+ 7</code> 取模。</p>

<p> </p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> nums = [0,1,2,3,4,5,6,7], queries = [[0,3],[5,1],[4,2]]
<strong>输出:</strong> [9,18,10]
<strong>解释:</strong> 每次查询的答案如下：
1) 符合查询条件的索引 j 有 0、 3 和 6。 nums[0] + nums[3] + nums[6] = 9
2) 符合查询条件的索引 j 有 5、 6 和 7。 nums[5] + nums[6] + nums[7] = 18
3) 符合查询条件的索引 j 有 4 和 6。 nums[4] + nums[6] = 10
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> nums = [100,200,101,201,102,202,103,203], queries = [[0,7]]
<strong>输出:</strong> [303]
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 1.5 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= x<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= y<sub>i</sub> &lt;= 5 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分块

> **思考**
>
> 询问形如从 $x$ 起每隔 $y$ 求和。若每次暴力沿步长累加， $q\le 1.5\times 10^5$、 $n\le 5\times 10^4$ 在步长很小时会退化到接近 $O(nq)$。
>
> 步长大时路径短，直接求和即可；步长小时路径长，应预处理后缀和。以 $\sqrt{n}$ 为界把两种情形分开。
>
> $\textit{suf}[i][j]$ 表示从 $j$ 起步长为 $i$ 的后缀和。 $y\le\sqrt{n}$ 时查表，否则按步长扫描。整体 $O((n+q) \sqrt{n})$。

这道题是一道比较典型的分块题目，对于步长较大的查询，我们可以直接暴力求解；对于步长较小的查询，我们可以预处理出每个位置的后缀和，然后直接查询。

本题中，我们将步长较大的查询的步长限制为 $\sqrt{n}$，这样就可以保证每个查询的时间复杂度为 $O(\sqrt{n})$。

我们定义一个二维数组 $\textit{suf}$，其中 $\textit{suf}[i][j]$ be 表示从位置 $j$ 开始，步长为 $i$ 的后缀和。那么对于每个查询 $[x, y]$，我们可以分为两种情况：

- 如果 $y \le \sqrt{n}$，那么我们可以直接查询 $\textit{suf}[y][x]$；
- 如果 $y \gt \sqrt{n}$，那么我们可以直接暴力求解。

时间复杂度 $O((n + m) \sqrt{n})$，空间复杂度 $O(n \sqrt{n})$。其中 $n$ 是数组的长度，而 $m$ 是查询的个数。

## Solution Explanation (English)

### Solution 1: Block Decomposition

> **Thinking**
>
> Each query sums every $y$-th element starting at $x$. Walking the stride per query is too slow when $q\le 1.5\times 10^5$ and $n\le 5\times 10^4$, especially for small $y$.
>
> Large strides are short and can be summed on the fly; small strides are long and should be precomputed. Split at $\sqrt{n}$.
>
> $\textit{suf}[i][j]$ is the suffix sum from $j$ with stride $i$. Look it up when $y\le\sqrt{n}$; otherwise scan. The total is $O((n+q) \sqrt{n})$.

This problem is a typical block decomposition problem. For queries with a large step size, we can directly brute force the solution; for queries with a small step size, we can preprocess the suffix sum of each position and then directly query.

In this problem, we limit the step size of the large step size query to $\sqrt{n}$, which can ensure that the time complexity of each query is $O(\sqrt{n})$.

We define a two-dimensional array $\textit{suf}$, where $\textit{suf}[i][j]$ represents the suffix sum starting from position $j$ with a step size of $i$. Then for each query $[x, y]$, we can divide it into two cases:

- If $y \le \sqrt{n}$, then we can directly query $\textit{suf}[y][x]$;
- If $y > \sqrt{n}$, then we can directly brute force the solution.

The time complexity is $O((n + m) \sqrt{n})$, and the space complexity is $O(n \sqrt{n})$, where $n$ is the length of the array, and $m$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["设分块阈值 m = floor(sqrt(n))"]
    A --> B["预处理步长 i ≤ m 的后缀和表 suf[i][j]"]
    B --> C["遍历每个询问 [x, y]"]
    C --> D{"步长 y ≤ m?"}
    D -->|"是"| E["直接 O(1) 查表得 suf[y][x]"]
    D -->|"否"| F["从 x 起按步长 y 暴力跳跃累加并取模"]
    E --> C
    F --> C
    C --> Z(["返回所有询问的结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1714 Sum Of Special Evenly-Spaced Elements In Array.js](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/
 */

function solve(nums, queries) {
    const n = nums.length;
    const m = Math.floor(Math.sqrt(n));
    const mod = 10 ** 9 + 7;
    const suf = Array(m + 1).fill(0).map(()=>Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = n - 1; j >= 0; --j){
            suf[i][j] = (suf[i][Math.min(n, j + i)] + nums[j]) % mod;
        }
    }
    const ans = [];
    for (const [x, y] of queries){
        if (y <= m) {
            ans.push(suf[y][x]);
        } else {
            let s = 0;
            for(let i = x; i < n; i += y){
                s = (s + nums[i]) % mod;
            }
            ans.push(s);
        }
    }
    return ans;
}
```

### Go

> 源码：[1714 Sum Of Special Evenly-Spaced Elements In Array.go](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/

func solve(nums []int, queries [][]int) (ans []int) {
	n := len(nums)
	m := int(math.Sqrt(float64(n)))
	const mod int = 1e9 + 7
	suf := make([][]int, m+1)
	for i := range suf {
		suf[i] = make([]int, n+1)
		for j := n - 1; j >= 0; j-- {
			suf[i][j] = (suf[i][min(n, j+i)] + nums[j]) % mod
		}
	}
	for _, q := range queries {
		x, y := q[0], q[1]
		if y <= m {
			ans = append(ans, suf[y][x])
		} else {
			s := 0
			for i := x; i < n; i += y {
				s = (s + nums[i]) % mod
			}
			ans = append(ans, s)
		}
	}
	return
}
```

### Rust

> 源码：[1714 Sum Of Special Evenly-Spaced Elements In Array.rs](./1714%20Sum%20Of%20Special%20Evenly-Spaced%20Elements%20In%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/

impl Solution {
    pub fn solve(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let m = (n as f64).sqrt() as usize;
        let mut suf = vec![vec![0i64; n + 1]; m + 1];
        for step in 1..=m {
            for j in (0..n).rev() {
                suf[step][j] = (suf[step][(j + step).min(n)] + nums[j] as i64) % MOD;
            }
        }
        queries
            .into_iter()
            .map(|q| {
                let x = q[0] as usize;
                let y = q[1] as usize;
                if y <= m {
                    suf[y][x] as i32
                } else {
                    let mut s = 0i64;
                    let mut i = x;
                    while i < n {
                        s = (s + nums[i] as i64) % MOD;
                        i += y;
                    }
                    s as i32
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1714](https://leetcode.cn/problems/sum-of-special-evenly-spaced-elements-in-array/description/) · [LeetCode #1714](https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/)。
