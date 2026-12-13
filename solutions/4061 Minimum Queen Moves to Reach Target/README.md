# [4061. 皇后到达目标格子的最少移动步数 (Minimum Queen Moves to Reach Target)](https://leetcode.cn/problems/minimum-queen-moves-to-reach-target/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-queen-moves-to-reach-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/) | 源码：[JavaScript](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.js) · [Go](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.go) · [Rust](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.rs)

## 题目描述

<p>一个 <code>8 x 8</code> 的空棋盘，其行和列的<strong>下标从 1 开始</strong>。</p>

<p>给你一个数组 <code>source = [sr, sc]</code> 表示&nbsp;<strong>皇后&nbsp;</strong>的初始位置，以及一个数组 <code>target = [tr, tc]</code> 表示目标位置。</p>

<p>在一步移动中，皇后可以在棋盘范围内，沿着单条&nbsp;<strong>行&nbsp;</strong>、&nbsp;<strong>列&nbsp;</strong>或&nbsp;<strong>对角线&nbsp;</strong>移动一个或多个方格。</p>

<p>返回皇后移动到&nbsp;<strong>恰好&nbsp;</strong>落在 <code>target</code> 位置所需的&nbsp;<strong>最小&nbsp;</strong>移动次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [8,1], target = [1,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/111.png" style="width: 300px; height: 303px;" /></strong></p>

<p>单次对角线移动即可让皇后直接从 <code>(8, 1)</code> 移动到 <code>(1, 8)</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [4,2], target = [1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1e602ed4-c525-4be4-a6a9-6804cb7d2a55.png" style="width: 300px; height: 305px;" />​​​​​​​</p>

<p>皇后先从 <code>(4, 2)</code> 移动到 <code>(4, 3)</code>，然后从 <code>(4, 3)</code> 移动到 <code>(1, 3)</code>，共用 2 步移动到达目标位置。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = [1,1], target = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>皇后已经处于目标位置，因此不需要任何移动。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong>​​​​​​​</p>

<ul>
	<li><code>source == [sr, sc]</code></li>
	<li><code>target == [tr, tc]</code></li>
	<li><code>1 &lt;= sr, sc, tr, tc &lt;= 8</code></li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 棋盘只有 $8\times 8$，从起点出发做 BFS 也能求出最短路。皇后一步可以落到同一行、同一列或同一条对角线上的任意格子，分支很多，但步数只可能是 $0$、 $1$ 或 $2$。
>
> 起点和终点不同时，先沿行走到 $(s_r, t_c)$，再沿列走到 $(t_r, t_c)$。两步一定到达，而且棋盘上没有棋子阻挡。
>
> 中间格和两端重合时，起点与终点已经同行或同列，一步就能到达。因此只需判断位置是否相同，以及是否同行、同列或同对角线。

起点 $(s_r, s_c)$ 与终点 $(t_r, t_c)$ 相同时，答案是 $0$。

皇后一步可以沿同一行、同一列或同一条对角线移动任意格。 $s_r=t_r$、 $s_c=t_c$ 或 $|s_r-t_r|=|s_c-t_c|$ 时，一步就能落到终点，答案是 $1$。

其余情形分两步。先从 $(s_r, s_c)$ 走到 $(s_r, t_c)$，再从 $(s_r, t_c)$ 走到 $(t_r, t_c)$。此时既不同行也不同列，中间格与起点、终点都不相同。棋盘为空，所以这两步总是合法，答案是 $2$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> The board is only $8\times 8$, so a BFS from the source also finds the shortest path. One queen move reaches any square on the same row, column, or diagonal, and the distance can only be $0$, $1$, or $2$.
>
> When the two squares differ, move along the row to $(s_r, t_c)$ and then along the column to $(t_r, t_c)$. Two moves always arrive, and the board is empty.
>
> If that intermediate square coincides with either end, the source and the target already share a row or a column, so one move is enough. It remains only to test equality, a shared row or column, and a shared diagonal.

The answer is $0$ when $(s_r, s_c)$ and $(t_r, t_c)$ are the same square.

A queen moves any number of squares along one row, one column, or one diagonal. The answer is $1$ when $s_r=t_r$, $s_c=t_c$, or $|s_r-t_r|=|s_c-t_c|$.

Every remaining pair takes two moves. Go from $(s_r, s_c)$ to $(s_r, t_c)$, then from $(s_r, t_c)$ to $(t_r, t_c)$. The squares share neither a row nor a column, so the intermediate square differs from both ends. The board is empty, and both moves are legal. The answer is $2$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入起点 source 与终点 target"]) --> A{"起点与终点坐标相同?"}
    A -->|"是"| Z1(["返回 0 步"])
    A -->|"否"| B{"同行、同列或同对角线?"}
    B -->|"是"| Z2(["返回 1 步直接到达"])
    B -->|"否"| Z3(["返回 2 步经行列交点到达"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4061 Minimum Queen Moves to Reach Target.js](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/
 */

/**
 * @param {number[]} source
 * @param {number[]} target
 * @return {number}
 */
function minQueenMoves(source, target) {
    const [sr, sc] = source;
    const [tr, tc] = target;
    if (sr === tr && sc === tc) {
        return 0;
    }
    if (sr === tr || sc === tc || Math.abs(sr - tr) === Math.abs(sc - tc)) {
        return 1;
    }
    return 2;
}
```

### Go

> 源码：[4061 Minimum Queen Moves to Reach Target.go](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.go)

```go
// @desc see:https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/

func minQueenMoves(source []int, target []int) int {
	sr, sc := source[0], source[1]
	tr, tc := target[0], target[1]
	if sr == tr && sc == tc {
		return 0
	}
	if sr == tr || sc == tc || abs(sr-tr) == abs(sc-tc) {
		return 1
	}
	return 2
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[4061 Minimum Queen Moves to Reach Target.rs](./4061%20Minimum%20Queen%20Moves%20to%20Reach%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/

impl Solution {
    pub fn min_queen_moves(source: Vec<i32>, target: Vec<i32>) -> i32 {
        let [x_1, y_1] = <[_; 2]>::try_from(source).ok().unwrap();
        let [x_2, y_2] = <[_; 2]>::try_from(target).ok().unwrap();

        #[expect(clippy::suspicious_operation_groupings, reason = "by design")]
        if x_1 == x_2 {
            if y_1 == y_2 {
                return 0;
            }
        } else if y_1 != y_2 && x_1.abs_diff(x_2) != y_1.abs_diff(y_2) {
            return 2;
        }

        1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4061](https://leetcode.cn/problems/minimum-queen-moves-to-reach-target/description/) · [LeetCode #4061](https://leetcode.com/problems/minimum-queen-moves-to-reach-target/description/)。
