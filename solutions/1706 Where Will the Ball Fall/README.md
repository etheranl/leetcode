# [1706. 球会落何处 (Where Will the Ball Fall)](https://leetcode.cn/problems/where-will-the-ball-fall/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/where-will-the-ball-fall/description/) · [LeetCode 英文题面](https://leetcode.com/problems/where-will-the-ball-fall/description/) | 源码：[JavaScript](./1706%20Where%20Will%20the%20Ball%20Fall.js) · [Go](./1706%20Where%20Will%20the%20Ball%20Fall.go) · [Rust](./1706%20Where%20Will%20the%20Ball%20Fall.rs)

## 题目描述

<p>用一个大小为 <code>m x n</code> 的二维网格 <code>grid</code> 表示一个箱子。你有 <code>n</code> 颗球。箱子的顶部和底部都是开着的。</p>

<p>箱子中的每个单元格都有一个对角线挡板，跨过单元格的两个角，可以将球导向左侧或者右侧。</p>

<ul>
	<li>将球导向右侧的挡板跨过左上角和右下角，在网格中用 <code>1</code> 表示。</li>
	<li>将球导向左侧的挡板跨过右上角和左下角，在网格中用 <code>-1</code> 表示。</li>
</ul>

<p>在箱子每一列的顶端各放一颗球。每颗球都可能卡在箱子里或从底部掉出来。如果球恰好卡在两块挡板之间的 "V" 形图案，或者被一块挡导向到箱子的任意一侧边上，就会卡住。</p>

<p>返回一个大小为 <code>n</code> 的数组 <code>answer</code> ，其中 <code>answer[i]</code> 是球放在顶部的第 <code>i</code> 列后从底部掉出来的那一列对应的下标，如果球卡在盒子里，则返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/ball.jpg" style="width: 500px; height: 385px;" /></strong></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1,-1,-1],[1,1,1,-1,-1],[-1,-1,-1,1,1],[1,1,1,1,-1],[-1,-1,-1,-1,-1]]
<strong>输出：</strong>[1,-1,-1,-1,-1]
<strong>解释：</strong>示例如图：
b0 球开始放在第 0 列上，最终从箱子底部第 1 列掉出。
b1 球开始放在第 1 列上，会卡在第 2、3 列和第 1 行之间的 "V" 形里。
b2 球开始放在第 2 列上，会卡在第 2、3 列和第 0 行之间的 "V" 形里。
b3 球开始放在第 3 列上，会卡在第 2、3 列和第 0 行之间的 "V" 形里。
b4 球开始放在第 4 列上，会卡在第 2、3 列和第 1 行之间的 "V" 形里。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[-1]]
<strong>输出：</strong>[-1]
<strong>解释：</strong>球被卡在箱子左侧边上。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1,1,1,1],[-1,-1,-1,-1,-1,-1],[1,1,1,1,1,1],[-1,-1,-1,-1,-1,-1]]
<strong>输出：</strong>[0,1,2,3,4,-1]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 <= m, n <= 100</code></li>
	<li><code>grid[i][j]</code> 为 <code>1</code> 或 <code>-1</code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论 + DFS

> **思考**
>
> 每列顶端放一球，挡板将球导向左或右。网格规模有限，可对每颗球独立模拟下落。
>
> 卡住的情形只有四类：贴边且挡板把球推出网格，或相邻两格形成 $V$ 形。除此以外，球沿挡板斜向进入下一行。
>
> 用 $\textit{dfs}(i,j)$ 表示从 $(i,j)$ 出发的出口列：先判卡住返回 $-1$，否则递归到 $(i+1,j\pm 1)$；到达第 $m$ 行则返回当前列。

我们可以使用 DFS 来模拟球的运动过程，设计一个函数 $\textit{dfs}(i, j)$，表示球从第 $i$ 行第 $j$ 列出发，最终会落在第几列。对于以下情况，球会卡住：

1. 球位于最左一列，并且球所在的单元格单元格挡板将球导向左侧
1. 球位于最右一列，并且此单元格挡板将球导向右侧
1. 球所在的单元格挡板将球导向右侧，并且球右侧相邻单元格挡板将球导向左侧
1. 球所在的单元格挡板将球导向左侧，并且球左侧相邻单元格挡板将球导向右侧

如果满足以上任意一种情况，我们就可以判断球会卡住，返回 $-1$。否则，我们就可以继续递归地寻找球的下一个位置。最后，如果球到了最后一行，我们就可以返回当前列的编号。

时间复杂度 $O(mn)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是数组 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Case Analysis + DFS

> **Thinking**
>
> A ball is dropped from every top cell and boards steer it left or right. The grid is small enough to simulate each ball independently.
>
> A ball gets stuck in four cases: it is on the border and the board pushes it out, or two neighbouring boards form a $V$. Otherwise it slides diagonally to the next row.
>
> Let $\textit{dfs}(i,j)$ be the exit column from $(i,j)$: return $-1$ if stuck, otherwise recurse to $(i+1,j\pm 1)$. Reaching row $m$ returns the current column.

We can use DFS to simulate the movement of the ball. Design a function $\textit{dfs}(i, j)$, which represents the column where the ball will fall when it starts from row $i$ and column $j$. The ball will get stuck in the following cases:

1. The ball is in the leftmost column, and the cell's diagonal directs the ball to the left.
2. The ball is in the rightmost column, and the cell's diagonal directs the ball to the right.
3. The cell's diagonal directs the ball to the right, and the adjacent cell to the right directs the ball to the left.
4. The cell's diagonal directs the ball to the left, and the adjacent cell to the left directs the ball to the right.

If any of the above conditions are met, we can determine that the ball will get stuck and return $-1$. Otherwise, we can continue to recursively find the next position of the ball. Finally, if the ball reaches the last row, we can return the current column index.

The time complexity is $O(mn)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入挡板网格 grid"]) --> A["对每一列顶部小球调用 dfs(0, col)"]
    A --> B{"到达底部 i == m?"}
    B -->|"是"| C(["返回当前出口列 j"])
    B -->|"否"| D{"挡板向哪侧倾斜且是否卡住?"}
    D -->|"触边界或形成 V 型"| E(["返回 -1"])
    D -->|"可向右导流"| F["递归 dfs(i + 1, j + 1)"]
    D -->|"可向左导流"| G["递归 dfs(i + 1, j - 1)"]
    F --> Z(["汇总每列的结果数组"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1706 Where Will the Ball Fall.js](./1706%20Where%20Will%20the%20Ball%20Fall.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/where-will-the-ball-fall/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findBall = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dfs = (i, j) => {
        if (i === m) {
            return j;
        }
        if (grid[i][j] === 1) {
            if (j === n - 1 || grid[i][j + 1] === -1) {
                return -1;
            }
            return dfs(i + 1, j + 1);
        } else {
            if (j === 0 || grid[i][j - 1] === 1) {
                return -1;
            }
            return dfs(i + 1, j - 1);
        }
    };
    return Array.from({ length: n }, (_, j) => dfs(0, j));
};
```

### Go

> 源码：[1706 Where Will the Ball Fall.go](./1706%20Where%20Will%20the%20Ball%20Fall.go)

```go
// @desc see:https://leetcode.com/problems/where-will-the-ball-fall/description/

func findBall(grid [][]int) (ans []int) {
	m, n := len(grid), len(grid[0])
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i == m {
			return j
		}
		if j == 0 && grid[i][j] == -1 {
			return -1
		}
		if j == n-1 && grid[i][j] == 1 {
			return -1
		}
		if grid[i][j] == 1 && grid[i][j+1] == -1 {
			return -1
		}
		if grid[i][j] == -1 && grid[i][j-1] == 1 {
			return -1
		}
		if grid[i][j] == 1 {
			return dfs(i+1, j+1)
		}
		return dfs(i+1, j-1)
	}
	for j := 0; j < n; j++ {
		ans = append(ans, dfs(0, j))
	}
	return
}
```

### Rust

> 源码：[1706 Where Will the Ball Fall.rs](./1706%20Where%20Will%20the%20Ball%20Fall.rs)

```rust
// @desc see:https://leetcode.com/problems/where-will-the-ball-fall/description/

impl Solution {
    fn dfs(grid: &Vec<Vec<i32>>, i: usize, j: usize) -> i32 {
        if i == grid.len() {
            return j as i32;
        }
        if grid[i][j] == 1 {
            if j == grid[0].len() - 1 || grid[i][j + 1] == -1 {
                return -1;
            }
            Self::dfs(grid, i + 1, j + 1)
        } else {
            if j == 0 || grid[i][j - 1] == 1 {
                return -1;
            }
            Self::dfs(grid, i + 1, j - 1)
        }
    }

    pub fn find_ball(grid: Vec<Vec<i32>>) -> Vec<i32> {
        let m = grid.len();
        let n = grid[0].len();
        let mut ans = vec![0; n];
        for i in 0..n {
            ans[i] = Self::dfs(&grid, 0, i);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1706](https://leetcode.cn/problems/where-will-the-ball-fall/description/) · [LeetCode #1706](https://leetcode.com/problems/where-will-the-ball-fall/description/)。
