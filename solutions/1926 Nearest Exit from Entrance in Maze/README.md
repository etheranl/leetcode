# [1926. 迷宫中离入口最近的出口 (Nearest Exit from Entrance in Maze)](https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/description/) | 源码：[JavaScript](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.js) · [Go](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.go) · [Rust](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的迷宫矩阵 <code>maze</code> （<strong>下标从 0 开始</strong>），矩阵中有空格子（用 <code>'.'</code> 表示）和墙（用 <code>'+'</code> 表示）。同时给你迷宫的入口 <code>entrance</code> ，用 <code>entrance = [entrance<sub>row</sub>, entrance<sub>col</sub>]</code> 表示你一开始所在格子的行和列。</p>

<p>每一步操作，你可以往 <strong>上</strong>，<strong>下</strong>，<strong>左</strong> 或者 <strong>右</strong> 移动一个格子。你不能进入墙所在的格子，你也不能离开迷宫。你的目标是找到离 <code>entrance</code> <strong>最近</strong> 的出口。<strong>出口</strong> 的含义是 <code>maze</code> <strong>边界</strong> 上的 <strong>空格子</strong>。<code>entrance</code> 格子 <strong>不算</strong> 出口。</p>

<p>请你返回从 <code>entrance</code> 到最近出口的最短路径的 <strong>步数</strong> ，如果不存在这样的路径，请你返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/nearest1-grid.jpg" style="width: 333px; height: 253px;">
<pre><b>输入：</b>maze = [["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], entrance = [1,2]
<b>输出：</b>1
<b>解释：</b>总共有 3 个出口，分别位于 (1,0)，(0,2) 和 (2,3) 。
一开始，你在入口格子 (1,2) 处。
- 你可以往左移动 2 步到达 (1,0) 。
- 你可以往上移动 1 步到达 (0,2) 。
从入口处没法到达 (2,3) 。
所以，最近的出口是 (0,2) ，距离为 1 步。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/nearesr2-grid.jpg" style="width: 253px; height: 253px;">
<pre><b>输入：</b>maze = [["+","+","+"],[".",".","."],["+","+","+"]], entrance = [1,0]
<b>输出：</b>2
<b>解释：</b>迷宫中只有 1 个出口，在 (1,2) 处。
(1,0) 不算出口，因为它是入口格子。
初始时，你在入口与格子 (1,0) 处。
- 你可以往右移动 2 步到达 (1,2) 处。
所以，最近的出口为 (1,2) ，距离为 2 步。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/nearest3-grid.jpg" style="width: 173px; height: 93px;">
<pre><b>输入：</b>maze = [[".","+"]], entrance = [0,0]
<b>输出：</b>-1
<b>解释：</b>这个迷宫中没有出口。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>maze.length == m</code></li>
	<li><code>maze[i].length == n</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>maze[i][j]</code> 要么是 <code>'.'</code> ，要么是 <code>'+'</code> 。</li>
	<li><code>entrance.length == 2</code></li>
	<li><code>0 &lt;= entrance<sub>row</sub> &lt; m</code></li>
	<li><code>0 &lt;= entrance<sub>col</sub> &lt; n</code></li>
	<li><code>entrance</code> 一定是空格子。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 最近出口是无权网格最短路。DFS 或按路径长度排序都不如按层扩展稳定。入口本身若在边界上也不算出口。
>
> 从入口 BFS，把走过的空格改为墙以免再入队。首次走到边界空格时的层数即为答案；队列空则不可达。
>
> 层内先弹出再扩四邻，保证步数按距离递增。

我们可以从入口开始，进行广度优先搜索，每次搜索到一个新的空格子，就将其标记为已访问，并将其加入队列，直到找到一个边界上的空格子，返回步数。

具体地，我们定义一个队列 $q$，初始时我们将 $\textit{entrance}$ 加入队列。定义一个变量 $\textit{ans}$ 记录步数，初始为 $1$。然后我们开始进行广度优先搜索，每一轮我们取出队列中的所有元素，遍历这些元素，对于每个元素，我们尝试向四个方向移动，如果移动后的位置是一个空格子，我们将其加入队列，并将其标记为已访问。如果移动后的位置是边界上的空格子，我们返回 $\textit{ans}$。如果队列为空，我们返回 $-1$。这一轮搜索结束后，我们将 $\textit{ans}$ 加一，继续进行下一轮搜索。

遍历结束后，如果我们没有找到边界上的空格子，我们返回 $-1$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是迷宫的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The nearest exit is an unweighted shortest path. DFS does not guarantee minimality. The entrance is not an exit even if it lies on the border.
>
> BFS from the entrance, painting visited empty cells as walls. The first time a border empty cell is reached, the current distance is the answer; an empty queue means unreachable.
>
> Expanding four-neighbors level by level keeps the step count equal to distance.

We can start from the entrance and perform a breadth-first search (BFS). Each time we reach a new empty cell, we mark it as visited and add it to the queue until we find an empty cell on the boundary, then return the number of steps.

Specifically, we define a queue $q$, initially adding $\textit{entrance}$ to the queue. We define a variable $\textit{ans}$ to record the number of steps, initially set to $1$. Then we start the BFS. In each round, we take out all elements from the queue and traverse them. For each element, we try to move in four directions. If the new position is an empty cell, we add it to the queue and mark it as visited. If the new position is an empty cell on the boundary, we return $\textit{ans}$. If the queue is empty, we return $-1$. After this round of search, we increment $\textit{ans}$ by one and continue to the next round of search.

If we finish the traversal without finding an empty cell on the boundary, we return $-1$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the maze, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入迷宫 maze 与入口 entrance"]) --> A["将入口坐标与步数 0 入队，并将入口格置为 '+'"]
    A --> B{"队列是否为空?"}
    B -->|"是"| C(["无可达出口，返回 -1"])
    B -->|"否"| D["队首出队 (i, j, step)，向四邻扩展新空格"]
    D --> E{"新空格位于迷宫边界?"}
    E -->|"是"| Z(["返回步数 step + 1"])
    E -->|"否"| F["标记新格为 '+'，将 (x, y, step+1) 入队"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1926 Nearest Exit from Entrance in Maze.js](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/description/
 */

/**
 * @param {character[][]} maze
 * @param {number[]} entrance
 * @return {number}
 */
function nearestExit(maze, entrance) {
    const dir = [
        0,
        1,
        0,
        -1,
        0
    ];
    const q = [
        [
            ...entrance,
            0
        ]
    ];
    maze[entrance[0]][entrance[1]] = '+';
    for (const [i, j, ans] of q){
        for(let d = 0; d < 4; d++){
            const [x, y] = [
                i + dir[d],
                j + dir[d + 1]
            ];
            const v = maze[x]?.[y];
            if (!v && ans) {
                return ans;
            }
            if (v === '.') {
                q.push([
                    x,
                    y,
                    ans + 1
                ]);
                maze[x][y] = '+';
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[1926 Nearest Exit from Entrance in Maze.go](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.go)

```go
// @desc see:https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/description/

func nearestExit(maze [][]byte, entrance []int) int {
	m, n := len(maze), len(maze[0])
	q := [][2]int{{entrance[0], entrance[1]}}
	maze[entrance[0]][entrance[1]] = '+'
	dirs := []int{-1, 0, 1, 0, -1}
	for ans := 1; len(q) > 0; ans++ {
		for k := len(q); k > 0; k-- {
			p := q[0]
			q = q[1:]
			for l := 0; l < 4; l++ {
				x, y := p[0]+dirs[l], p[1]+dirs[l+1]
				if x >= 0 && x < m && y >= 0 && y < n && maze[x][y] == '.' {
					if x == 0 || x == m-1 || y == 0 || y == n-1 {
						return ans
					}
					q = append(q, [2]int{x, y})
					maze[x][y] = '+'
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1926 Nearest Exit from Entrance in Maze.rs](./1926%20Nearest%20Exit%20from%20Entrance%20in%20Maze.rs)

```rust
// @desc see:https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/description/

use std::collections::VecDeque;

impl Solution {
    pub fn nearest_exit(maze: Vec<Vec<char>>, entrance: Vec<i32>) -> i32 {
        let mut maze = maze;
        let [y, x] = entrance.try_into().ok().unwrap();
        let y = y as u8;
        let x = x as u8;

        let mut queue = VecDeque::new();

        maze[usize::from(y)][usize::from(x)] = '\0';

        for neighbor in [(y.wrapping_sub(1), x), (y, x.wrapping_sub(1)), (y, x + 1), (y + 1, x)] {
            if let Some(state) = maze
                .get_mut(usize::from(neighbor.0))
                .and_then(|row| row.get_mut(usize::from(neighbor.1)))
                && *state == '.'
            {
                *state = '\0';

                queue.push_back(neighbor);
            }
        }

        let mut result = 1;

        while !queue.is_empty() {
            for _ in 0..queue.len() {
                let node = queue.pop_front().unwrap();

                for neighbor in [
                    (node.0.wrapping_sub(1), node.1),
                    (node.0, node.1.wrapping_sub(1)),
                    (node.0, node.1 + 1),
                    (node.0 + 1, node.1),
                ] {
                    if let Some(state) = maze
                        .get_mut(usize::from(neighbor.0))
                        .and_then(|row| row.get_mut(usize::from(neighbor.1)))
                    {
                        if *state == '.' {
                            *state = '\0';

                            queue.push_back(neighbor);
                        }
                    } else {
                        return result;
                    }
                }
            }

            result += 1;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1926](https://leetcode.cn/problems/nearest-exit-from-entrance-in-maze/description/) · [LeetCode #1926](https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/description/)。
