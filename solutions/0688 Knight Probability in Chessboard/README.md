# [688. 骑士在棋盘上的概率 (Knight Probability in Chessboard)](https://leetcode.cn/problems/knight-probability-in-chessboard/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/knight-probability-in-chessboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/knight-probability-in-chessboard/description/) | 源码：[JavaScript](./688%20Knight%20Probability%20in%20Chessboard.js) · [Go](./688%20Knight%20Probability%20in%20Chessboard.go) · [Rust](./688%20Knight%20Probability%20in%20Chessboard.rs)

## 题目描述

<p>在一个&nbsp;<code>n x n</code>&nbsp;的国际象棋棋盘上，一个骑士从单元格 <code>(row, column)</code>&nbsp;开始，并尝试进行 <code>k</code> 次移动。行和列是 <strong>从 0 开始</strong> 的，所以左上单元格是 <code>(0,0)</code> ，右下单元格是 <code>(n - 1, n - 1)</code> 。</p>

<p>象棋骑士有8种可能的走法，如下图所示。每次移动在基本方向上是两个单元格，然后在正交方向上是一个单元格。</p>

<p><img src="./images/knight.png" style="height: 300px; width: 300px;" /></p>

<p>每次骑士要移动时，它都会随机从8种可能的移动中选择一种(即使棋子会离开棋盘)，然后移动到那里。</p>

<p>骑士继续移动，直到它走了 <code>k</code> 步或离开了棋盘。</p>

<p>返回 <em>骑士在棋盘停止移动后仍留在棋盘上的概率</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> n = 3, k = 2, row = 0, column = 0
<strong>输出:</strong> 0.0625
<strong>解释:</strong> 有两步(到(1,2)，(2,1))可以让骑士留在棋盘上。
在每一个位置上，也有两种移动可以让骑士留在棋盘上。
骑士留在棋盘上的总概率是0.0625。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> n = 1, k = 0, row = 0, column = 0
<strong>输出:</strong> 1.00000
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 25</code></li>
	<li><code>0 &lt;= k &lt;= 100</code></li>
	<li><code>0 &lt;= row, column &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 骑士走 $k$ 步仍在 $n\times n$ 棋盘上的概率。每步 $8$ 向，搜索树为 $8^k$， $k$ 可达 $100$。
>
> $f[h][i][j]$ 表示从 $(i,j)$ 再走 $h$ 步仍在棋上的概率。 $h=0$ 为 $1$；否则对八个合法落点累加 $f[h-1]/8$。答案为 $f[k][\textit{row}][\textit{column}]$。

我们定义 $f[h][i][j]$ 表示骑士从 $(i, j)$ 位置出发，走了 $h$ 步以后还留在棋盘上的概率。那么最终答案就是 $f[k][\textit{row}][\textit{column}]$。

当 $h=0$ 时，骑士一定在棋盘上，概率为 $1$，即 $f[0][i][j]=1$。

当 $h \gt 0$ 时，骑士在 $(i, j)$ 位置上的概率可以由其上一步的 $8$ 个位置上的概率转移得到，即：

$$
f[h][i][j] = \sum_{x, y} f[h - 1][x][y] \times \frac{1}{8}
$$

其中 $(x, y)$ 是从 $(i, j)$ 位置可以走到的 $8$ 个位置中的一个。

最终答案即为 $f[k][\textit{row}][\textit{column}]$。

时间复杂度 $O(kn^2)$，空间复杂度 $O(kn^2)$。其中 $k$ 和 $n$ 分别是给定的步数和棋盘大小。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The probability a knight stays on an $n\times n$ board after $k$ moves. An $8^k$ search is impossible for $k\le 100$.
>
> $f[h][i][j]$ is the chance of staying after $h$ more moves from $(i,j)$. Base $h=0$ is $1$; otherwise average $f[h-1]$ over the eight in-bound landings.

We define $f[h][i][j]$ to represent the probability that the knight remains on the board after taking $h$ steps starting from position $(i, j)$. The final answer is $f[k][\textit{row}][\textit{column}]$.

When $h=0$, the knight is definitely on the board, so the probability is $1$, i.e., $f[0][i][j]=1$.

When $h \gt 0$, the probability that the knight is at position $(i, j)$ can be derived from the probabilities of the $8$ possible positions it could have come from in the previous step, i.e.,

$$
f[h][i][j] = \sum_{x, y} f[h - 1][x][y] \times \frac{1}{8}
$$

where $(x, y)$ is one of the $8$ positions the knight can move to from $(i, j)$.

The final answer is $f[k][\textit{row}][\textit{column}]$.

The time complexity is $O(kn^2)$, and the space complexity is $O(kn^2)$, where $k$ and $n$ are the given number of steps and the size of the board, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋盘阶数 n, 步数 k 与起点 (row, col)"]) --> A["初始化 0 步概率 f[0][i][j] = 1"]
    A --> B{"遍历步数 h 从 1 到 k?"}
    B -->|"否"| Z(["返回留在棋盘上的概率 f[k][row][col]"])
    B -->|"是"| C["遍历棋盘每个格点 (i, j)"]
    C --> D["枚举骑士 8 个方向落点 (x, y)"]
    D --> E["对未越界落点累加 f[h][i][j] += f[h - 1][x][y] / 8"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[688 Knight Probability in Chessboard.js](./688%20Knight%20Probability%20in%20Chessboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/knight-probability-in-chessboard/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} row
 * @param {number} column
 * @return {number}
 */
function knightProbability(n, k, row, column) {
    const f = Array.from({
        length: k + 1
    }, ()=>Array.from({
            length: n
        }, ()=>Array(n).fill(0)));
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            f[0][i][j] = 1;
        }
    }
    const dirs = [
        -2,
        -1,
        2,
        1,
        -2,
        1,
        2,
        -1,
        -2
    ];
    for(let h = 1; h <= k; ++h){
        for(let i = 0; i < n; ++i){
            for(let j = 0; j < n; ++j){
                for(let p = 0; p < 8; ++p){
                    const x = i + dirs[p];
                    const y = j + dirs[p + 1];
                    if (x >= 0 && x < n && y >= 0 && y < n) {
                        f[h][i][j] += f[h - 1][x][y] / 8;
                    }
                }
            }
        }
    }
    return f[k][row][column];
}
```

### Go

> 源码：[688 Knight Probability in Chessboard.go](./688%20Knight%20Probability%20in%20Chessboard.go)

```go
// @desc see:https://leetcode.com/problems/knight-probability-in-chessboard/description/

func knightProbability(n int, k int, row int, column int) float64 {
	f := make([][][]float64, k+1)
	for h := range f {
		f[h] = make([][]float64, n)
		for i := range f[h] {
			f[h][i] = make([]float64, n)
			for j := range f[h][i] {
				f[0][i][j] = 1
			}
		}
	}
	dirs := [9]int{-2, -1, 2, 1, -2, 1, 2, -1, -2}
	for h := 1; h <= k; h++ {
		for i := 0; i < n; i++ {
			for j := 0; j < n; j++ {
				for p := 0; p < 8; p++ {
					x, y := i+dirs[p], j+dirs[p+1]
					if x >= 0 && x < n && y >= 0 && y < n {
						f[h][i][j] += f[h-1][x][y] / 8
					}
				}
			}
		}
	}
	return f[k][row][column]
}
```

### Rust

> 源码：[688 Knight Probability in Chessboard.rs](./688%20Knight%20Probability%20in%20Chessboard.rs)

```rust
// @desc see:https://leetcode.com/problems/knight-probability-in-chessboard/description/

impl Solution {
    pub fn knight_probability(n: i32, k: i32, row: i32, column: i32) -> f64 {
        let n = n as usize;
        let k = k as usize;

        let mut f = vec![vec![vec![0.0; n]; n]; k + 1];

        for i in 0..n {
            for j in 0..n {
                f[0][i][j] = 1.0;
            }
        }

        let dirs = [-2, -1, 2, 1, -2, 1, 2, -1, -2];

        for h in 1..=k {
            for i in 0..n {
                for j in 0..n {
                    for p in 0..8 {
                        let x = i as isize + dirs[p];
                        let y = j as isize + dirs[p + 1];

                        if x >= 0 && x < n as isize && y >= 0 && y < n as isize {
                            let x = x as usize;
                            let y = y as usize;
                            f[h][i][j] += f[h - 1][x][y] / 8.0;
                        }
                    }
                }
            }
        }

        f[k][row as usize][column as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #688](https://leetcode.cn/problems/knight-probability-in-chessboard/description/) · [LeetCode #688](https://leetcode.com/problems/knight-probability-in-chessboard/description/)。
