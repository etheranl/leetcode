# [2596. 检查骑士巡视方案 (Check Knight Tour Configuration)](https://leetcode.cn/problems/check-knight-tour-configuration/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/check-knight-tour-configuration/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-knight-tour-configuration/description/) | 源码：[JavaScript](./2596%20Check%20Knight%20Tour%20Configuration.js) · [Go](./2596%20Check%20Knight%20Tour%20Configuration.go) · [Rust](./2596%20Check%20Knight%20Tour%20Configuration.rs)

## 题目描述

<p>骑士在一张 <code>n x n</code> 的棋盘上巡视。在&nbsp;<strong>有效&nbsp;</strong>的巡视方案中，骑士会从棋盘的 <strong>左上角</strong> 出发，并且访问棋盘上的每个格子 <strong>恰好一次</strong> 。</p>

<p>给你一个 <code>n x n</code> 的整数矩阵 <code>grid</code> ，由范围 <code>[0, n * n - 1]</code> 内的不同整数组成，其中 <code>grid[row][col]</code> 表示单元格 <code>(row, col)</code> 是骑士访问的第 <code>grid[row][col]</code> 个单元格。骑士的行动是从下标 <strong>0</strong> 开始的。</p>

<p>如果 <code>grid</code> 表示了骑士的有效巡视方案，返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>注意</strong>，骑士行动时可以垂直移动两个格子且水平移动一个格子，或水平移动两个格子且垂直移动一个格子。下图展示了骑士从某个格子出发可能的八种行动路线。<br />
<img alt="" src="./images/1694590028-CTMBQL-image.png" style="width: 350px; height: 350px;" /></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1694590044-AmhkRb-image.png" style="width: 251px; height: 251px;" />
<pre>
<strong>输入：</strong>grid = [[0,11,16,5,20],[17,4,19,10,15],[12,1,8,21,6],[3,18,23,14,9],[24,13,2,7,22]]
<strong>输出：</strong>true
<strong>解释：</strong>grid 如上图所示，可以证明这是一个有效的巡视方案。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/1694590057-FIMBAG-image.png" style="width: 151px; height: 151px;" />
<pre>
<strong>输入：</strong>grid = [[0,3,6],[5,8,1],[2,7,4]]
<strong>输出：</strong>false
<strong>解释：</strong>grid 如上图所示，考虑到骑士第 7 次行动后的位置，第 8 次行动是无效的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>3 &lt;= n &lt;= 7</code></li>
	<li><code>0 &lt;= grid[row][col] &lt; n * n</code></li>
	<li><code>grid</code> 中的所有整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 判断网格是否为骑士从 $(0,0)$ 出发、按 $0,1,\ldots,n^2-1$ 的巡游。 $n\le 7$，把每个步数的坐标记下后检查相邻步是否为日字即可。起点必须是 $0$。

我们先用数组 $\textit{pos}$ 记录骑士访问的每个格子的坐标，然后遍历 $\textit{pos}$ 数组，检查相邻两个格子的坐标差是否为 $(1, 2)$ 或 $(2, 1)$ 即可。若不满足，则返回 $\textit{false}$。

否则遍历结束后，返回 $\textit{true}$

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为棋盘的边长。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Decide whether the grid is a knight's tour from $(0,0)$ in order $0,1,\ldots,n^2-1$. $n\le 7$, so record each step's coordinates and test that consecutive cells differ by a $(1,2)$ leap. The start cell must hold $0$.

We first use an array $\textit{pos}$ to record the coordinates of each cell visited by the knight, then traverse the $\textit{pos}$ array and check if the coordinate difference between two adjacent cells is $(1, 2)$ or $(2, 1)$. If not, return $\textit{false}$.

Otherwise, after the traversal, return $\textit{true}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the chessboard.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A{"起点 grid[0][0] ≠ 0?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C["遍历网格记录各步数坐标 pos[step]"]
    C --> D["依次检查相邻步坐标差 (dx, dy)"]
    D --> E{"{|dx|, |dy|} = {1, 2}?"}
    E -->|"否"| B
    E -->|"是"| F{"所有步数检查完毕?"}
    F -->|"否"| D
    F -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2596 Check Knight Tour Configuration.js](./2596%20Check%20Knight%20Tour%20Configuration.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-knight-tour-configuration/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
function checkValidGrid(grid) {
    if (grid[0][0] !== 0) {
        return false;
    }
    const n = grid.length;
    const pos = Array.from(new Array(n * n), ()=>new Array(2).fill(0));
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            pos[grid[i][j]] = [
                i,
                j
            ];
        }
    }
    for(let i = 1; i < n * n; ++i){
        const p1 = pos[i - 1];
        const p2 = pos[i];
        const dx = Math.abs(p1[0] - p2[0]);
        const dy = Math.abs(p1[1] - p2[1]);
        const ok = dx === 1 && dy === 2 || dx === 2 && dy === 1;
        if (!ok) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[2596 Check Knight Tour Configuration.go](./2596%20Check%20Knight%20Tour%20Configuration.go)

```go
// @desc see:https://leetcode.com/problems/check-knight-tour-configuration/description/

func checkValidGrid(grid [][]int) bool {
	if grid[0][0] != 0 {
		return false
	}
	n := len(grid)
	type pair struct{ x, y int }
	pos := make([]pair, n*n)
	for i, row := range grid {
		for j, x := range row {
			pos[x] = pair{i, j}
		}
	}
	for i := 1; i < n*n; i++ {
		p1, p2 := pos[i-1], pos[i]
		dx := abs(p1.x - p2.x)
		dy := abs(p1.y - p2.y)
		ok := (dx == 2 && dy == 1) || (dx == 1 && dy == 2)
		if !ok {
			return false
		}
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2596 Check Knight Tour Configuration.rs](./2596%20Check%20Knight%20Tour%20Configuration.rs)

```rust
// @desc see:https://leetcode.com/problems/check-knight-tour-configuration/description/

impl Solution {
    fn decode_position(position: u8) -> (i8, i8) {
        let position = position as i8;

        (position >> 4, position & 0b_0000_1111)
    }

    pub fn check_valid_grid(grid: Vec<Vec<i32>>) -> bool {
        let n = grid.len();
        let mut buffer = [0_u8; 49];

        (0..).step_by(16).zip(grid).for_each(|(y, row)| {
            (y..)
                .zip(row)
                .for_each(|(x, value)| buffer[value.cast_unsigned() as usize] = x);
        });

        let mut iter = buffer[..n * n].iter().copied().map(Self::decode_position);

        iter.next().is_none_or(|mut prev| {
            prev == (0, 0)
                && iter.all(|position| {
                    let diff = (position.0 - prev.0, position.1 - prev.1);

                    prev = position;

                    matches!(diff.0 * diff.1, -2 | 2)
                })
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2596](https://leetcode.cn/problems/check-knight-tour-configuration/description/) · [LeetCode #2596](https://leetcode.com/problems/check-knight-tour-configuration/description/)。
