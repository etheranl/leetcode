# [2061. 扫地机器人清扫过的空间个数 (Number of Spaces Cleaning Robot Cleaned) 🔒](https://leetcode.cn/problems/number-of-spaces-cleaning-robot-cleaned/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-spaces-cleaning-robot-cleaned/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/) | 源码：[JavaScript](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.js) · [Go](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.go) · [Rust](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.rs)

## 题目描述

<p>一个房间用一个<strong>从 0 开始索引</strong>的二维二进制矩阵 <code>room</code> 表示，其中 <code>0</code> 表示<strong>空闲</strong>空间， <code>1</code> 表示放有<strong>物体</strong>的空间。在每个测试用例中，房间左上角永远是空闲的。</p>

<p>一个扫地机器人面向右侧，从左上角开始清扫。机器人将一直前进，直到抵达房间边界或触碰到物体时，机器人将会<strong>顺时针</strong>旋转 90 度并重复以上步骤。初始位置和所有机器人走过的空间都会被它<strong>清扫干净</strong>。</p>

<p>若机器人持续运转下去，返回被<strong>清扫干净</strong>的空间数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong><br />
<img src="./images/image-20211101204703-1.png" style="width: 250px; height: 242px;" /></p>

<pre>
<strong>输入:</strong> room = [[0,0,0],[1,1,0],[0,0,0]]
<strong>输出:</strong> 7
<strong>解释:</strong>
机器人清理了位于 (0, 0)、 (0, 1) 和 (0, 2) 的空间。
机器人位于房间边界，所以它顺时针旋转 90 度，现在面向下。
机器人清理了位于 (1, 2) 和 (2, 2) 的空间。
机器人位于房间边界，所以它顺时针旋转 90 度，现在面向左。
机器人清理了位于 (2, 1) 和 (2, 0) 的空间。
机器人已清理了所有 7 处空闲空间，所以返回 7。
</pre>

<p><strong>示例 2：</strong><br />
<img src="./images/image-20211101204736-2.png" style="width: 250px; height: 245px;" /></p>

<pre>
<strong>输入:</strong> room = [[0,1,0],[1,0,0],[0,0,0]]
<strong>输出t:</strong> 1
<strong>解释:</strong>
机器人清理了位于 (0, 0) 的空间。
机器人触碰到了物体，所以它顺时针旋转 90 度，现在面向下。
机器人触碰到了物体，所以它顺时针旋转 90 度，现在面向左。
机器人位于房间边界，所以它顺时针旋转 90 度，现在面向上。
机器人位于房间边界，所以它顺时针旋转 90 度，现在面向右。
机器人回到了起始位置。
机器人清理了 1 处空间，所以返回 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == room.length</code></li>
	<li><code>n == room[r].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>room[r][c]</code> 只会是 <code>0</code> 或 <code>1</code> 。</li>
	<li><code>room[0][0] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS 模拟

> **思考**
>
> 机器人遇障右转，房间 $\le 300 \times 300$。会循环，终止条件是同一位置同一朝向再现。清扫过的空地标记后不再重复计数。
>
> 状态 $(i,j,k)$ 用集合记录。能前进则沿朝向 DFS，否则就地转向。空地首次访问时答案加一。

我们从起点 $(0, 0)$ 开始模拟机器人的清扫过程，每次清扫当前位置，然后向前走一步，如果碰到墙壁或者已经清扫过的位置，就顺时针旋转 90 度，然后继续清扫。

过程中，我们用一个三元组 $(i, j, k)$ 表示机器人当前的位置 $(i, j)$ 和朝向 $k$，其中 $k$ 的取值范围为 $0, 1, 2, 3$，分别表示朝右、朝下、朝左、朝上。我们用一个集合 `vis` 记录所有访问过的状态三元组。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为房间的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The robot turns right at obstacles; the room is at most $300 \times 300$. It loops, so we stop when a (cell, facing) repeats. Cleaned empties are marked and counted once.
>
> Store states $(i,j,k)$. DFS steps forward if free, otherwise rotates in place. The first visit to an empty cell increments the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入房间矩阵 room"]) --> A["从 (0, 0) 朝东出发, 初始化状态集 states 与格子集 visited"]
    A --> B{"当前状态 (r, c, dir) 已出现在 states?"}
    B -->|"是"| Z(["返回已清扫格子数 visited.size"])
    B -->|"否"| C["记录 states 与 visited, 计算前方坐标 (nr, nc)"]
    C --> D{"(nr, nc) 合法且为空地 0?"}
    D -->|"是"| E["前进至 (nr, nc)"]
    D -->|"否"| F["原地顺时针旋转 90 度"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2061 Number of Spaces Cleaning Robot Cleaned.js](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/
 */

/**
 * @param {number[][]} room
 * @return {number}
 */
var numberOfCleanRooms = function(room) {
  const rows = room.length;
  const cols = room[0].length;
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const visited = new Set();
  const states = new Set();
  let row = 0;
  let col = 0;
  let direction = 0;

  while (true) {
    const state = `${row},${col},${direction}`;
    if (states.has(state)) break;

    states.add(state);
    visited.add(`${row},${col}`);

    const nextRow = row + directions[direction][0];
    const nextCol = col + directions[direction][1];

    if (nextRow < 0 || nextRow >= rows || nextCol < 0
        || nextCol >= cols || room[nextRow][nextCol] === 1) {
      direction = (direction + 1) % 4;
    } else {
      row = nextRow;
      col = nextCol;
    }
  }

  return visited.size;
};
```

### Go

> 源码：[2061 Number of Spaces Cleaning Robot Cleaned.go](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.go)

```go
// @desc see:https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/

func numberOfCleanRooms(room [][]int) (ans int) {
	m, n := len(room), len(room[0])
	vis := make([][][4]bool, m)
	for i := range vis {
		vis[i] = make([][4]bool, n)
	}
	dirs := [5]int{0, 1, 0, -1, 0}
	var dfs func(i, j, k int)
	dfs = func(i, j, k int) {
		if vis[i][j][k] {
			return
		}
		if room[i][j] == 0 {
			ans++
			room[i][j] = -1
		}
		vis[i][j][k] = true
		x, y := i+dirs[k], j+dirs[k+1]
		if x >= 0 && x < m && y >= 0 && y < n && room[x][y] != 1 {
			dfs(x, y, k)
		} else {
			dfs(i, j, (k+1)%4)
		}
	}
	dfs(0, 0, 0)
	return
}
```

### Rust

> 源码：[2061 Number of Spaces Cleaning Robot Cleaned.rs](./2061%20Number%20of%20Spaces%20Cleaning%20Robot%20Cleaned.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/

impl Solution {
    pub fn number_of_clean_rooms(room: Vec<Vec<i32>>) -> i32 {
        let mut room = room;
        let m = room.len();
        let n = room[0].len();
        let mut vis = vec![vec![[false; 4]; n]; m];
        let dirs = [0isize, 1, 0, -1, 0];
        let (mut i, mut j, mut k) = (0usize, 0usize, 0usize);
        let mut ans = 0;
        loop {
            if vis[i][j][k] {
                break;
            }
            if room[i][j] == 0 {
                ans += 1;
                room[i][j] = -1;
            }
            vis[i][j][k] = true;
            let x = i as isize + dirs[k];
            let y = j as isize + dirs[k + 1];
            if x >= 0
                && x < m as isize
                && y >= 0
                && y < n as isize
                && room[x as usize][y as usize] != 1
            {
                i = x as usize;
                j = y as usize;
            } else {
                k = (k + 1) % 4;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2061](https://leetcode.cn/problems/number-of-spaces-cleaning-robot-cleaned/description/) · [LeetCode #2061](https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/)。
