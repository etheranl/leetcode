# [790. 多米诺和托米诺平铺 (Domino and Tromino Tiling)](https://leetcode.cn/problems/domino-and-tromino-tiling/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/domino-and-tromino-tiling/description/) · [LeetCode 英文题面](https://leetcode.com/problems/domino-and-tromino-tiling/description/) | 源码：[JavaScript](./790%20Domino%20and%20Tromino%20Tiling.js) · [Go](./790%20Domino%20and%20Tromino%20Tiling.go) · [Rust](./790%20Domino%20and%20Tromino%20Tiling.rs)

## 题目描述

<p>有两种形状的瓷砖：一种是&nbsp;<code>2 x 1</code> 的多米诺形，另一种是形如&nbsp;"L" 的托米诺形。两种形状都可以旋转。</p>

<p><img src="./images/lc-domino.jpg" style="height: 195px; width: 362px;" /></p>

<p>给定整数 n ，返回可以平铺&nbsp;<code>2 x n</code> 的面板的方法的数量。<strong>返回对</strong>&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;<strong>取模&nbsp;</strong>的值。</p>

<p>平铺指的是每个正方形都必须有瓷砖覆盖。两个平铺不同，当且仅当面板上有四个方向上的相邻单元中的两个，使得恰好有一个平铺有一个瓷砖占据两个正方形。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/lc-domino1.jpg" style="height: 226px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> n = 3
<strong>输出:</strong> 5
<strong>解释:</strong> 五种不同的方法如上所示。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> n = 1
<strong>输出:</strong> 1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 铺满 $2\times n$，可用多米诺与 L 型三格，方案对 $10^9+7$ 取模。 $n\le 1000$，按列枚举形状会重复子问题。
>
> 一列有四种填充：全满、只上、只下、全空。转移到第 $i$ 列只依赖第 $i-1$ 列这四态，对应补上一块竖/横/L。
>
> 滚动四个变量， $f[0]$ 为铺满前 $i$ 列的方案。初值空板为 $1$。

我们首先要读懂题意，题目实际上是让我们求铺满 $2\times n$ 的面板的方案数，其中面板上的每个正方形只能被一个瓷砖覆盖。

瓷砖的形状有两种，分别是 `2 x 1` 型 和 `L` 型，并且两种瓷砖都可以旋转。我们将旋转后的瓷砖分别记为 `1 x 2` 型 和 `L'` 型。

我们定义 $f[i][j]$ 表示平铺前 $2\times i$ 的面板，其中 $j$ 表示最后一列的状态。最后一列有 $4$ 种状态，分别是：

- 最后一列铺满，记为 $0$
- 最后一列只铺了上方一个瓷砖，记为 $1$
- 最后一列只铺了下方一个瓷砖，记为 $2$
- 最后一列没有铺瓷砖，记为 $3$

那么答案就是 $f[n][0]$。初始时 $f[0][0]=1$，其余 $f[0][j]=0$。

我们考虑铺到第 $i$ 列，来看看状态转移方程：

当 $j=0$ 时，最后一列铺满，可由前一列的 $0,1,2,3$ 四种状态铺上对应的瓷砖转移而来，即 $f[i-1][0]$ 铺上 `1 x 2` 型瓷砖，或者 $f[i-1][1]$ 铺上 `L'` 型瓷砖，或者 $f[i-1][2]$ 铺上 `L'` 型瓷砖，或者 $f[i-1][3]$ 铺上两块 `2 x 1` 型瓷砖。因此 $f[i][0]=\sum_{j=0}^3f[i-1][j]$。

当 $j=1$ 时，最后一列只铺了上方一个瓷砖，可由前一列的 $2,3$ 两种状态转移而来，即 $f[i-1][2]$ 铺上 `2 x 1` 型瓷砖，或者 $f[i-1][3]$ 铺上 `L` 型瓷砖。因此 $f[i][1]=f[i-1][2]+f[i-1][3]$。

当 $j=2$ 时，最后一列只铺了下方一个瓷砖，可由前一列的 $1,3$ 两种状态转移而来，即 $f[i-1][1]$ 铺上 `2 x 1` 型瓷砖，或者 $f[i-1][3]$ 铺上 `L'` 型瓷砖。因此 $f[i][2]=f[i-1][1]+f[i-1][3]$。

当 $j=3$ 时，最后一列没有铺瓷砖，可由前一列的 $0$ 一种状态转移而来。因此 $f[i][3]=f[i-1][0]$。

可以发现，状态转移方程中只涉及到前一列的状态，因此我们可以使用滚动数组优化空间复杂度。

注意，过程中的状态数值可能会很大，因此需要对 $10^9+7$ 取模。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为面板的列数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Tile a $2\times n$ board with dominos and L-trominos. $n\le 1000$; enumerating placements repeats columns.
>
> A column is full, top-only, bottom-only, or empty. Those four states at $i-1$ determine $i$ after placing a vertical, two horizontals, or an L.
>
> Roll four integers; $f[0]$ is a fully covered prefix. The empty board starts at $1$.

First, we need to understand the problem. The problem is essentially asking us to find the number of ways to tile a $2 \times n$ board, where each square on the board can only be covered by one tile.

There are two types of tiles: `2 x 1` and `L` shapes, and both types of tiles can be rotated. We denote the rotated tiles as `1 x 2` and `L'` shapes.

We define $f[i][j]$ to represent the number of ways to tile the first $2 \times i$ board, where $j$ represents the state of the last column. The last column has 4 states:

- The last column is fully covered, denoted as $0$
- The last column has only the top square covered, denoted as $1$
- The last column has only the bottom square covered, denoted as $2$
- The last column is not covered, denoted as $3$

The answer is $f[n][0]$. Initially, $f[0][0] = 1$ and the rest $f[0][j] = 0$.

We consider tiling up to the $i$-th column and look at the state transition equations:

When $j = 0$, the last column is fully covered. It can be transitioned from the previous column's states $0, 1, 2, 3$ by placing the corresponding tiles, i.e., $f[i-1][0]$ with a `1 x 2` tile, $f[i-1][1]$ with an `L'` tile, $f[i-1][2]$ with an `L'` tile, or $f[i-1][3]$ with two `2 x 1` tiles. Therefore, $f[i][0] = \sum_{j=0}^3 f[i-1][j]$.

When $j = 1$, the last column has only the top square covered. It can be transitioned from the previous column's states $2, 3$ by placing a `2 x 1` tile or an `L` tile. Therefore, $f[i][1] = f[i-1][2] + f[i-1][3]$.

When $j = 2$, the last column has only the bottom square covered. It can be transitioned from the previous column's states $1, 3$ by placing a `2 x 1` tile or an `L'` tile. Therefore, $f[i][2] = f[i-1][1] + f[i-1][3]$.

When $j = 3$, the last column is not covered. It can be transitioned from the previous column's state $0$. Therefore, $f[i][3] = f[i-1][0]$.

We can see that the state transition equations only involve the previous column's states, so we can use a rolling array to optimize the space complexity.

Note that the values of the states can be very large, so we need to take modulo $10^9 + 7$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of columns of the board.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入列数 n"]) --> A["初始化四态 DP：f = [1, 0, 0, 0]"]
    A --> B["从第 1 列循环到第 n 列"]
    B --> C["转移 g[0] = f[0]+f[1]+f[2]+f[3], g[1] = f[2]+f[3]"]
    C --> D["转移 g[2] = f[1]+f[3], g[3] = f[0] (均取模)"]
    D --> E["滚动更新 f = g"]
    E --> F{"已到第 n 列?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回铺满方案数 f[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[790 Domino and Tromino Tiling.js](./790%20Domino%20and%20Tromino%20Tiling.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/domino-and-tromino-tiling/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function numTilings(n) {
    const mod = 1_000_000_007;
    let f = [
        1,
        0,
        0,
        0
    ];
    for(let i = 1; i <= n; ++i){
        const g = Array(4);
        g[0] = (f[0] + f[1] + f[2] + f[3]) % mod;
        g[1] = (f[2] + f[3]) % mod;
        g[2] = (f[1] + f[3]) % mod;
        g[3] = f[0] % mod;
        f = g;
    }
    return f[0];
}
```

### Go

> 源码：[790 Domino and Tromino Tiling.go](./790%20Domino%20and%20Tromino%20Tiling.go)

```go
// @desc see:https://leetcode.com/problems/domino-and-tromino-tiling/description/

func numTilings(n int) int {
	f := [4]int{}
	f[0] = 1
	const mod int = 1e9 + 7
	for i := 1; i <= n; i++ {
		g := [4]int{}
		g[0] = (f[0] + f[1] + f[2] + f[3]) % mod
		g[1] = (f[2] + f[3]) % mod
		g[2] = (f[1] + f[3]) % mod
		g[3] = f[0]
		f = g
	}
	return f[0]
}
```

### Rust

> 源码：[790 Domino and Tromino Tiling.rs](./790%20Domino%20and%20Tromino%20Tiling.rs)

```rust
// @desc see:https://leetcode.com/problems/domino-and-tromino-tiling/description/

impl Solution {
    pub fn num_tilings(n: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f: [i64; 4] = [1, 0, 0, 0];
        for _ in 1..=n {
            let mut g = [0i64; 4];
            g[0] = (f[0] + f[1] + f[2] + f[3]) % MOD;
            g[1] = (f[2] + f[3]) % MOD;
            g[2] = (f[1] + f[3]) % MOD;
            g[3] = f[0] % MOD;
            f = g;
        }
        f[0] as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #790](https://leetcode.cn/problems/domino-and-tromino-tiling/description/) · [LeetCode #790](https://leetcode.com/problems/domino-and-tromino-tiling/description/)。
