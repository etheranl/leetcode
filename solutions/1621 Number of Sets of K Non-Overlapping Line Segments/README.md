# [1621. 大小为 K 的不重叠线段的数目 (Number of Sets of K Non-Overlapping Line Segments)](https://leetcode.cn/problems/number-of-sets-of-k-non-overlapping-line-segments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-sets-of-k-non-overlapping-line-segments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/description/) | 源码：[JavaScript](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.js) · [Go](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.go) · [Rust](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.rs)

## 题目描述

<p>给你一维空间的 <code>n</code> 个点，其中第 <code>i</code> 个点（编号从 <code>0</code> 到 <code>n-1</code>）位于 <code>x = i</code> 处，请你找到 <strong>恰好</strong> <code>k</code> <strong>个不重叠</strong> 线段且每个线段至少覆盖两个点的方案数。线段的两个端点必须都是 <strong>整数坐标</strong> 。这 <code>k</code> 个线段不需要全部覆盖全部 <code>n</code> 个点，且它们的端点 <strong>可以 </strong>重合。</p>

<p>请你返回 <code>k</code> 个不重叠线段的方案数。由于答案可能很大，请将结果对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1.png" style="width: 179px; height: 222px;" />
<pre>
<b>输入：</b>n = 4, k = 2
<b>输出：</b>5
<strong>解释：
</strong>如图所示，两个线段分别用红色和蓝色标出。
上图展示了 5 种不同的方案 {(0,2),(2,3)}，{(0,1),(1,3)}，{(0,1),(2,3)}，{(1,2),(2,3)}，{(0,1),(1,2)} 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 3, k = 1
<b>输出：</b>3
<strong>解释：</strong>总共有 3 种不同的方案 {(0,1)}, {(0,2)}, {(1,2)} 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>n = 30, k = 7
<b>输出：</b>796297179
<strong>解释：</strong>画 7 条线段的总方案数为 3796297200 种。将这个数对 10<sup>9</sup> + 7 取余得到 796297179 。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>n = 5, k = 3
<b>输出：</b>7
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<b>输入：</b>n = 3, k = 2
<b>输出：</b>1</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 1000</code></li>
	<li><code>1 <= k <= n-1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 题目要求在 $n$ 个点上画出恰好 $k$ 条互不重叠（端点可以重合）的线段。若直接枚举每条线段的两个端点，即使 $n,k\le 1000$，组合量也会迅速膨胀，还要额外保证线段从左到右有序且不相交。
>
> 线段只能沿数轴依次排列，因此可以按点从左到右决策，并把状态按「当前点是不是某条线段的右端点」拆开。记 $f[i][j]$ 为前 $i$ 个点已画 $j$ 条且不以 $i$ 为右端， $g[i][j]$ 为以 $i$ 为右端。
>
> 这样转移到 $i$ 只依赖 $i-1$ 的两类状态：不以 $i$ 结束时，直接继承前 $i-1$ 个点上的 $j$ 条方案；以 $i$ 结束时，既可以把停在 $i-1$ 的那条线段再延长一格，也可以在 $i-1$ 与 $i$ 之间新开一条长度为 $1$ 的线段。

记 $f[i][j]$ 表示使用前 $i$ 个点构造了 $j$ 条线段，且最后一条线段的右端点不为 $i$ 的方案数；记 $g[i][j]$ 表示使用前 $i$ 个点构造了 $j$ 条线段，且最后一条线段的右端点为 $i$ 的方案数。初始时 $f[1][0]=1$。

考虑 $f[i][j]$，由于第 $j$ 条线段的右端点不为 $i$，因此前 $i-1$ 个点已经构造了 $j$ 条线段，有：

$$
f[i][j] = f[i-1][j] + g[i - 1][j]
$$

考虑 $g[i][j]$，第 $j$ 条线段的右端点为 $i$。此时有两种来源，需要累加：将原先以 $i-1$ 为右端点的第 $j$ 条线段延长到 $i$（长度大于 $1$）；或者在前 $i-1$ 个点上已有 $j-1$ 条线段的基础上，新开一条覆盖 $i-1$ 与 $i$ 的线段（长度为 $1$）。当 $j=0$ 时不存在右端点，故第二项不计入。因此当 $j \ge 1$ 时有：

$$
g[i][j] = g[i - 1][j] + f[i - 1][j - 1] + g[i - 1][j - 1]
$$

答案为 $f[n][k]+g[n][k]$。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We need exactly $k$ non-overlapping segments on $n$ points, and adjacent segments may share an endpoint. Enumerating both endpoints of every segment blows up even for $n,k\le 1000$, and we would still have to keep the segments ordered and disjoint.
>
> Segments lie on a line, so we can process points from left to right and split the state by whether the current point is the right endpoint of some segment. Let $f[i][j]$ be the ways to place $j$ segments on the first $i$ points without ending at $i$, and $g[i][j]$ the ways that do end at $i$.
>
> Transitions then use only the two kinds of state at $i-1$: if we do not end at $i$, we inherit every placement of $j$ segments; if we do, we either extend a segment that already ended at $i-1$, or start a new length-$1$ segment covering $i-1$ and $i$.

Let $f[i][j]$ be the number of ways to build $j$ segments using the first $i$ points such that the last segment does not end at $i$, and let $g[i][j]$ be the number of ways where the last segment does end at $i$. Initially $f[1][0]=1$.

For $f[i][j]$, the $j$-th segment does not end at $i$, so the first $i-1$ points already contain $j$ segments:

$$
f[i][j] = f[i-1][j] + g[i - 1][j]
$$

For $g[i][j]$, the $j$-th segment ends at $i$. There are two sources, which we add together: extend a $j$-th segment that already ended at $i-1$ (length greater than $1$), or start a new segment covering $i-1$ and $i$ after placing $j-1$ segments on the first $i-1$ points (length $1$). When $j=0$ there is no right endpoint, so the second source is omitted. Thus for $j \ge 1$:

$$
g[i][j] = g[i - 1][j] + f[i - 1][j - 1] + g[i - 1][j - 1]
$$

The answer is $f[n][k]+g[n][k]$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与线段数 k"]) --> A["定义 f[i][j] 不以 i 结尾, g[i][j] 以 i 结尾"]
    A --> B["初始化边界 f[1][0] = 1"]
    B --> C["遍历 i = 2..n 与 j = 0..k"]
    C --> D["f[i][j] = f[i-1][j] + g[i-1][j]"]
    D --> E["g[i][j] = g[i-1][j] + f[i-1][j-1] + g[i-1][j-1]"]
    E --> F{"所有状态转移完成?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 (f[n][k] + g[n][k]) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1621 Number of Sets of K Non-Overlapping Line Segments.js](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function numberOfSets(n, k) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(0));
    const g = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(0));
    f[1][0] = 1;
    for(let i = 2; i <= n; ++i){
        for(let j = 0; j <= k; ++j){
            f[i][j] = (f[i - 1][j] + g[i - 1][j]) % mod;
            g[i][j] = g[i - 1][j];
            if (j) {
                g[i][j] = (g[i][j] + f[i - 1][j - 1]) % mod;
                g[i][j] = (g[i][j] + g[i - 1][j - 1]) % mod;
            }
        }
    }
    return (f[n][k] + g[n][k]) % mod;
}
```

### Go

> 源码：[1621 Number of Sets of K Non-Overlapping Line Segments.go](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.go)

```go
// @desc see:https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/description/

func numberOfSets(n int, k int) int {
	const mod int = 1e9 + 7
	f := make([][]int, n+1)
	g := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
		g[i] = make([]int, k+1)
	}
	f[1][0] = 1
	for i := 2; i <= n; i++ {
		for j := 0; j <= k; j++ {
			f[i][j] = (f[i-1][j] + g[i-1][j]) % mod
			g[i][j] = g[i-1][j]
			if j > 0 {
				g[i][j] = (g[i][j] + f[i-1][j-1]) % mod
				g[i][j] = (g[i][j] + g[i-1][j-1]) % mod
			}
		}
	}
	return (f[n][k] + g[n][k]) % mod
}
```

### Rust

> 源码：[1621 Number of Sets of K Non-Overlapping Line Segments.rs](./1621%20Number%20of%20Sets%20of%20K%20Non-Overlapping%20Line%20Segments.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/description/

impl Solution {
    pub fn number_of_sets(n: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let k = k as usize;
        let mut f = vec![vec![0i64; k + 1]; n + 1];
        let mut g = vec![vec![0i64; k + 1]; n + 1];
        f[1][0] = 1;
        for i in 2..=n {
            for j in 0..=k {
                f[i][j] = (f[i - 1][j] + g[i - 1][j]) % MOD;
                g[i][j] = g[i - 1][j];
                if j > 0 {
                    g[i][j] = (g[i][j] + f[i - 1][j - 1]) % MOD;
                    g[i][j] = (g[i][j] + g[i - 1][j - 1]) % MOD;
                }
            }
        }
        ((f[n][k] + g[n][k]) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1621](https://leetcode.cn/problems/number-of-sets-of-k-non-overlapping-line-segments/description/) · [LeetCode #1621](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/description/)。
