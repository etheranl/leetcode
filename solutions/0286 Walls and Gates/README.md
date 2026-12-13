# [286. 墙与门 (Walls and Gates) 🔒](https://leetcode.cn/problems/walls-and-gates/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/walls-and-gates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/walls-and-gates/description/) | 源码：[JavaScript](./286%20Walls%20and%20Gates.js) · [Go](./286%20Walls%20and%20Gates.go) · [Rust](./286%20Walls%20and%20Gates.rs)

## 题目描述

<p>你被给定一个 <code>m × n</code> 的二维网格 <code>rooms</code> ，网格中有以下三种可能的初始化值：</p>

<ol>
	<li><code>-1</code> 表示墙或是障碍物</li>
	<li><code>0</code> 表示一扇门</li>
	<li><code>INF</code> 无限表示一个空的房间。然后，我们用 <code>2<sup>31</sup> - 1 = 2147483647</code> 代表 <code>INF</code>。你可以认为通往门的距离总是小于 <code>2147483647</code> 的。</li>
</ol>

<p>你要给每个空房间位上填上该房间到 <strong>最近门的距离</strong> ，如果无法到达门，则填 <code>INF</code> 即可。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/grid.jpg" style="width: 500px; height: 223px;" />
<pre>
<strong>输入：</strong>rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]
<strong>输出：</strong>[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rooms = [[-1]]
<strong>输出：</strong>[[-1]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rooms = [[2147483647]]
<strong>输出：</strong>[[2147483647]]
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>rooms = [[0]]
<strong>输出：</strong>[[0]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == rooms.length</code></li>
	<li><code>n == rooms[i].length</code></li>
	<li><code>1 <= m, n <= 250</code></li>
	<li><code>rooms[i][j]</code> 是 <code>-1</code>、<code>0</code> 或 <code>2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个空房间要到最近的门。从每个空房间单独 BFS 会重复访问。多源 BFS 从全部门同时出发，第一次到达即为最短距离。
>
> 把门入队后按层扩展，只填尚未赋值的空房间。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each empty room wants the distance to the nearest gate. A BFS from every room repeats work. A multi-source BFS from all gates reaches each room first at its shortest distance.
>
> Enqueue every gate and expand level by level, writing only into rooms that are still empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 rooms"]) --> A["扫描矩阵将所有门 (0) 坐标入队"]
    A --> B{"BFS 队列非空?"}
    B -->|"否"| Z(["返回原地更新后的 rooms"])
    B -->|"是"| C["出队格点 (r, c) 并枚举四邻 (nr, nc)"]
    C --> D{"邻格为空房间 INF?"}
    D -->|"是"| E["置 rooms[nr][nc] = rooms[r][c] + 1 并入队"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[286 Walls and Gates.js](./286%20Walls%20and%20Gates.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/walls-and-gates/description/
 */

/**
 * @param {number[][]} rooms
 * @return {void} Do not return anything, modify rooms in-place instead.
 */
var wallsAndGates = function(rooms) {
  const rows = rooms.length;
  const cols = rooms[0].length;
  const queue = [];
  const INF = 2147483647;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (rooms[i][j] === 0) {
        queue.push([i, j]);
      }
    }
  }

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  while (queue.length) {
    const [row, col] = queue.shift();

    for (const [dr, dc] of directions) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols
          && rooms[newRow][newCol] === INF) {
        rooms[newRow][newCol] = rooms[row][col] + 1;
        queue.push([newRow, newCol]);
      }
    }
  }
};
```

### Go

> 源码：[286 Walls and Gates.go](./286%20Walls%20and%20Gates.go)

```go
// @desc see:https://leetcode.com/problems/walls-and-gates/description/

func wallsAndGates(rooms [][]int) {
	m, n := len(rooms), len(rooms[0])
	var q [][]int
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if rooms[i][j] == 0 {
				q = append(q, []int{i, j})
			}
		}
	}
	d := 0
	dirs := []int{-1, 0, 1, 0, -1}
	for len(q) > 0 {
		d++
		for i := len(q); i > 0; i-- {
			p := q[0]
			q = q[1:]
			for j := 0; j < 4; j++ {
				x, y := p[0]+dirs[j], p[1]+dirs[j+1]
				if x >= 0 && x < m && y >= 0 && y < n && rooms[x][y] == math.MaxInt32 {
					rooms[x][y] = d
					q = append(q, []int{x, y})
				}
			}
		}
	}
}
```

### Rust

> 源码：[286 Walls and Gates.rs](./286%20Walls%20and%20Gates.rs)

```rust
// @desc see:https://leetcode.com/problems/walls-and-gates/description/

use std::collections::VecDeque;

impl Solution {
    pub fn walls_and_gates(rooms: &mut Vec<Vec<i32>>) {
        let n = rooms.len();
        if n == 0 {
            return;
        }
        let m = rooms[0].len();
        if m == 0 {
            return;
        }
        let mut queue: VecDeque<(usize, usize, i32)> = VecDeque::new();
        for i in 0..n {
            for j in 0..m {
                if rooms[i][j] == 0 {
                    queue.push_back((i, j, 0));
                }
            }
        }
        while let Some((i, j, dist)) = queue.pop_front() {
            let dist = dist + 1;
            if i > 0 && rooms[i - 1][j] > 0 && dist < rooms[i - 1][j] {
                rooms[i - 1][j] = dist;
                queue.push_back((i - 1, j, dist));
            }
            if j > 0 && rooms[i][j - 1] > 0 && dist < rooms[i][j - 1] {
                rooms[i][j - 1] = dist;
                queue.push_back((i, j - 1, dist));
            }
            if i + 1 < n && rooms[i + 1][j] > 0 && dist < rooms[i + 1][j] {
                rooms[i + 1][j] = dist;
                queue.push_back((i + 1, j, dist));
            }
            if j + 1 < m && rooms[i][j + 1] > 0 && dist < rooms[i][j + 1] {
                rooms[i][j + 1] = dist;
                queue.push_back((i, j + 1, dist));
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #286](https://leetcode.cn/problems/walls-and-gates/description/) · [LeetCode #286](https://leetcode.com/problems/walls-and-gates/description/)。
