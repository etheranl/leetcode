# [864. 获取所有钥匙的最短路径 (Shortest Path to Get All Keys)](https://leetcode.cn/problems/shortest-path-to-get-all-keys/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-to-get-all-keys/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-to-get-all-keys/description/) | 源码：[JavaScript](./864%20Shortest%20Path%20to%20Get%20All%20Keys.js) · [Go](./864%20Shortest%20Path%20to%20Get%20All%20Keys.go) · [Rust](./864%20Shortest%20Path%20to%20Get%20All%20Keys.rs)

## 题目描述

<p>给定一个二维网格&nbsp;<code>grid</code>&nbsp;，其中：</p>

<ul>
	<li><font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'.'</span></span></font></font> 代表一个空房间</li>
	<li><font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'#'</span></span></font></font> 代表一堵墙</li>
	<li><font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">'@'</span></span></font></font>&nbsp;是起点</li>
	<li>小写字母代表钥匙</li>
	<li>大写字母代表锁</li>
</ul>

<p>我们从起点开始出发，一次移动是指向四个基本方向之一行走一个单位空间。我们不能在网格外面行走，也无法穿过一堵墙。如果途经一个钥匙，我们就把它捡起来。除非我们手里有对应的钥匙，否则无法通过锁。</p>

<p>假设 k&nbsp;为 钥匙/锁 的个数，且满足&nbsp;<code>1 &lt;= k&nbsp;&lt;= 6</code>，字母表中的前 <code>k</code>&nbsp;个字母在网格中都有自己对应的一个小写和一个大写字母。换言之，每个锁有唯一对应的钥匙，每个钥匙也有唯一对应的锁。另外，代表钥匙和锁的字母互为大小写并按字母顺序排列。</p>

<p>返回获取所有钥匙所需要的移动的最少次数。如果无法获取所有钥匙，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/lc-keys2.jpg" /></p>

<pre>
<strong>输入：</strong>grid = ["@.a..","###.#","b.A.B"]
<strong>输出：</strong>8
<strong>解释：</strong>目标是获得所有钥匙，而不是打开所有锁。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/lc-key2.jpg" /></p>

<pre>
<strong>输入：</strong>grid = ["@..aA","..B#.","....b"]
<strong>输出：</strong>6
</pre>

<p><strong>示例 3:</strong></p>
<img alt="" src="./images/lc-keys3.jpg" />
<pre>
<strong>输入:</strong> grid = ["@Aa"]
<strong>输出:</strong> -1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 30</code></li>
	<li><code>grid[i][j]</code>&nbsp;只含有&nbsp;<code>'.'</code>,&nbsp;<code>'#'</code>,&nbsp;<code>'@'</code>,&nbsp;<code>'a'-</code><code>'f</code><code>'</code>&nbsp;以及&nbsp;<code>'A'-'F'</code></li>
	<li>钥匙的数目范围是&nbsp;<code>[1, 6]</code>&nbsp;</li>
	<li>每个钥匙都对应一个 <strong>不同</strong> 的字母</li>
	<li>每个钥匙正好打开一个对应的锁</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + BFS

> **思考**
>
> 网格中取齐全部钥匙，锁挡住没有对应钥匙的路径。钥匙至多 $6$ 把、网格 $30\times 30$，位置加钥匙集合构成可 BFS 的状态。
>
> 状态 $(i,j,\textit{mask})$ 表示坐标与已持钥匙。遇墙或未开锁则跳过，拾到钥匙就置位。 $\textit{mask}$ 为全集时的层数即最短步数。

根据题意，我们需要从起点出发，往上下左右四个方向走，获取所有钥匙，最后返回获取所有钥匙所需要的移动的最少次数。若无法获取所有钥匙，返回 $-1$。

首先，我们遍历二维网格，找到起点位置 $(si, sj)$，并统计钥匙的个数 $k$。

然后，我们可以使用广度优先搜索 $\textit{BFS}$ 来解决本题。由于钥匙的个数范围是 $[1, 6]$，我们可以用一个二进制数来表示钥匙的状态，其中第 $i$ 位为 $1$ 表示第 $i$ 把钥匙已经获取到了，为 $0$ 表示第 $i$ 把钥匙还没有获取到。

比如，以下例子中，共有 $4$ 个二进制位为 $1$，也就表示有 `'b', 'c', 'd', 'f'` $4$ 把钥匙已经获取到了。

```
1 0 1 1 1 0
^   ^ ^ ^
f   d c b
```

我们定义一个队列 $q$ 来存储当前位置以及当前拥有的钥匙的状态，即 $(i, j, \textit{state})$，其中 $(i, j)$ 表示当前位置， $\textit{state}$ 表示当前拥有的钥匙的状态，即 $\textit{state}$ 的第 $i$ 位为 $1$ 表示当前拥有第 $i$ 把钥匙，否则表示当前没有第 $i$ 把钥匙。

另外，定义哈希表或数组 $\textit{vis}$ 记录当前位置以及当前拥有的钥匙的状态是否已经被访问过，如果访问过，则不需要再次访问。 $\textit{vis}[i][j][\textit{state}]$ 表示当前位置为 $(i, j)$，当前拥有的钥匙的状态为 $\textit{state}$ 时，是否已经被访问过。

我们从起点 $(si, sj)$ 出发，将其加入队列 $q$，并将 $\textit{vis}[si][sj][0]$ 置为 $\textit{true}$，表示起点位置以及拥有的钥匙的状态为 $0$ 时已经被访问过。

在广度优先搜索的过程中，我们每次从队首取出一个位置 $(i, j, \textit{state})$，并判断当前位置是否为终点，即当前位置是否拥有所有的钥匙，即 $\textit{state}$ 的二进制表示中的 $1$ 的个数是否为 $k$。如果是，将当前步数作为答案返回。

否则，我们从当前位置出发，往上下左右四个方向走，如果可以走到下一个位置 $(x, y)$，则将 $(x, y, \textit{nxt})$ 加入队列 $q$，其中 $\textit{nxt}$ 表示下一个位置的钥匙的状态。

这里 $(x, y)$ 首先需要满足在网格范围内，即 $0 \leq x < m$ 且 $0 \leq y < n$。其次，如果 $(x, y)$ 位置是墙壁，即 `grid[x][y] == '#'`，或者 $(x, y)$ 位置是锁，但我们没有对应的钥匙，即 `grid[x][y] >= 'A' && grid[x][y] <= 'F' && (state >> (grid[x][y] - 'A') & 1) == 0)`，则不能走到位置 $(x, y)$。否则，我们可以走到位置 $(x, y)$。

搜索结束，没能找到所有的钥匙，返回 $-1$。

时间复杂度 $O(mn 2^k)$，空间复杂度 $O(mn 2^k)$。其中 $m$ 和 $n$ 分别为网格的行数和列数，而 $k$ 为钥匙的个数。

## Solution Explanation (English)

### Solution 1: State Compression + BFS

> **Thinking**
>
> Collect every key; a lock blocks the path without its key. At most $6$ keys on a $30\times 30$ grid, so (position, key mask) is a BFS state.
>
> $(i,j,\textit{mask})$ is the cell and keys in hand. Walls and locked doors are skipped; a key sets a bit. The first full mask is the shortest path.

According to the problem description, we need to start from the initial position, move in four directions (up, down, left, right), collect all keys, and finally return the minimum number of moves required to collect all keys. If it is not possible to collect all keys, return $-1$.

First, we traverse the 2D grid to find the starting position $(si, sj)$ and count the number of keys $k$.

Then, we can use Breadth-First Search (BFS) to solve this problem. Since the number of keys ranges from $1$ to $6$, we can use a binary number to represent the state of the keys, where the $i$-th bit being $1$ indicates that the $i$-th key has been collected, and $0$ indicates that the $i$-th key has not been collected.

For example, in the following case, there are $4$ bits set to $1$, indicating that keys `'b', 'c', 'd', 'f'` have been collected.

```
1 0 1 1 1 0
^   ^ ^ ^
f   d c b
```

We define a queue $q$ to store the current position and the state of the collected keys, i.e., $(i, j, \textit{state})$, where $(i, j)$ represents the current position, and $\textit{state}$ represents the state of the collected keys. The $i$-th bit of $\textit{state}$ being $1$ indicates that the $i$-th key has been collected; otherwise, it indicates that the $i$-th key has not been collected.

Additionally, we define a hash table or array $\textit{vis}$ to record whether the current position and the state of the collected keys have been visited. If visited, there is no need to visit again. $\textit{vis}[i][j][\textit{state}]$ indicates whether the position $(i, j)$ and the state of the collected keys $\textit{state}$ have been visited.

We start from the initial position $(si, sj)$, add it to the queue $q$, and set $\textit{vis}[si][sj][0]$ to $\textit{true}$, indicating that the initial position and the state of the collected keys $0$ have been visited.

During the BFS process, we take out a position $(i, j, \textit{state})$ from the front of the queue and check whether the current position is the endpoint, i.e., whether the current position has collected all keys, which means the number of $1$s in the binary representation of $\textit{state}$ is $k$. If so, we return the current number of steps as the answer.

Otherwise, we move from the current position in four directions (up, down, left, right). If we can move to the next position $(x, y)$, we add $(x, y, \textit{nxt})$ to the queue $q$, where $\textit{nxt}$ represents the state of the keys at the next position.

Here, $(x, y)$ must first be within the grid range, i.e., $0 \leq x < m$ and $0 \leq y < n$. Secondly, if the position $(x, y)$ is a wall, i.e., `grid[x][y] == '#'`, or the position $(x, y)$ is a lock but we do not have the corresponding key, i.e., `grid[x][y] >= 'A' && grid[x][y] <= 'F' && (state >> (grid[x][y] - 'A') & 1) == 0)`, then we cannot move to the position $(x, y)$. Otherwise, we can move to the position $(x, y)$.

If the search ends and we have not collected all keys, return $-1$.

The time complexity is $O(mn 2^k)$, and the space complexity is $O(mn 2^k)$, where $m$ and $n$ are the number of rows and columns of the grid, respectively, and $k$ is the number of keys.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid，找起点 @ 并统计钥匙数 total"]) --> A["初始状态 (r, c, 0) 入队并标记 visited"]
    A --> B["按层弹出状态，枚举上下左右四方向新坐标"]
    B --> C{"越界、遇墙 # 或无对应钥匙的锁?"}
    C -->|"是"| B
    C -->|"否"| D["若踩到钥匙则置位新状态 nmask"]
    D --> E{"nmask 集齐全部钥匙?"}
    E -->|"是"| Z(["返回当前步数 steps"])
    E -->|"否"| F["未访问状态 (nr, nc, nmask) 入队"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[864 Shortest Path to Get All Keys.js](./864%20Shortest%20Path%20to%20Get%20All%20Keys.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-to-get-all-keys/description/
 */

/**
 * @param {string[]} grid
 * @return {number}
 */
var shortestPathAllKeys = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let startRow;
  let startCol;
  let totalKeys = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === '@') {
        startRow = i;
        startCol = j;
      } else if (/[a-f]/.test(grid[i][j])) {
        totalKeys++;
      }
    }
  }

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const queue = [[startRow, startCol, 0, 0]];
  const visited = new Set([`${startRow},${startCol},0`]);

  while (queue.length) {
    const [row, col, keys, steps] = queue.shift();
    if (keys === (1 << totalKeys) - 1) return steps;
    for (const [dr, dc] of directions) {
      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0
          && newCol < cols && grid[newRow][newCol] !== '#') {
        const cell = grid[newRow][newCol];
        const newKeys = /[a-f]/.test(cell)
          ? keys | (1 << (cell.charCodeAt(0) - 97))
          : keys;

        if (/[A-F]/.test(cell) && !(keys & (1 << (cell.charCodeAt(0) - 65)))) continue;
        const state = `${newRow},${newCol},${newKeys}`;
        if (!visited.has(state)) {
          visited.add(state);
          queue.push([newRow, newCol, newKeys, steps + 1]);
        }
      }
    }
  }

  return -1;
};
```

### Go

> 源码：[864 Shortest Path to Get All Keys.go](./864%20Shortest%20Path%20to%20Get%20All%20Keys.go)

```go
// @desc see:https://leetcode.com/problems/shortest-path-to-get-all-keys/description/

func shortestPathAllKeys(grid []string) int {
	m, n := len(grid), len(grid[0])
	var k, si, sj int
	for i, row := range grid {
		for j, c := range row {
			if c >= 'a' && c <= 'z' {
				k++
			} else if c == '@' {
				si, sj = i, j
			}
		}
	}
	type tuple struct{ i, j, state int }
	q := []tuple{tuple{si, sj, 0}}
	vis := map[tuple]bool{tuple{si, sj, 0}: true}
	dirs := []int{-1, 0, 1, 0, -1}
	ans := 0
	for len(q) > 0 {
		for t := len(q); t > 0; t-- {
			p := q[0]
			q = q[1:]
			i, j, state := p.i, p.j, p.state
			if state == 1<<k-1 {
				return ans
			}
			for h := 0; h < 4; h++ {
				x, y := i+dirs[h], j+dirs[h+1]
				if x >= 0 && x < m && y >= 0 && y < n {
					c := grid[x][y]
					if c == '#' || (c >= 'A' && c <= 'Z' && (state>>(c-'A')&1 == 0)) {
						continue
					}
					nxt := state
					if c >= 'a' && c <= 'z' {
						nxt |= 1 << (c - 'a')
					}
					if !vis[tuple{x, y, nxt}] {
						vis[tuple{x, y, nxt}] = true
						q = append(q, tuple{x, y, nxt})
					}
				}
			}
		}
		ans++
	}
	return -1
}
```

### Rust

> 源码：[864 Shortest Path to Get All Keys.rs](./864%20Shortest%20Path%20to%20Get%20All%20Keys.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-path-to-get-all-keys/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn shortest_path_all_keys(grid: Vec<String>) -> i32 {
        let mut start_row = 0;
        let mut start_column = 0;
        let mut remaining = 0;

        for (row, row_data) in (0_u8..).zip(&grid) {
            for (column, cell) in (0_u8..).zip(row_data.bytes()) {
                match cell {
                    b'@' => {
                        start_row = row;
                        start_column = column;
                    }
                    b'A'..=b'Z' => remaining |= 1 << (cell - b'A'),
                    _ => {}
                }
            }
        }

        let mut queue = VecDeque::from([(start_row, start_column, remaining)]);
        let mut visited = HashSet::from([(start_row, start_column, remaining)]);
        let mut result = 1;

        loop {
            for _ in 0..queue.len() {
                let (row, column, remaining) = queue.pop_front().unwrap();

                for (next_row, next_column) in [
                    (row.wrapping_sub(1), column),
                    (row, column.wrapping_sub(1)),
                    (row, column + 1),
                    (row + 1, column),
                ] {
                    if let Some(&next_cell) = grid
                        .get(usize::from(next_row))
                        .and_then(|next_row| next_row.as_bytes().get(usize::from(next_column)))
                    {
                        let next_remaining = match next_cell {
                            b'.' | b'@' => remaining,
                            b'#' => continue,
                            b'A'..=b'Z' => {
                                if remaining & (1_u8 << (next_cell - b'A')) == 0 {
                                    remaining
                                } else {
                                    continue;
                                }
                            }
                            _ => {
                                let next_remaining = remaining & !(1_u8 << (next_cell - b'a'));

                                if next_remaining == 0 {
                                    return result;
                                }

                                next_remaining
                            }
                        };

                        let next = (next_row, next_column, next_remaining);

                        if visited.insert(next) {
                            queue.push_back(next);
                        }
                    }
                }
            }

            if queue.is_empty() {
                return -1;
            }

            result += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #864](https://leetcode.cn/problems/shortest-path-to-get-all-keys/description/) · [LeetCode #864](https://leetcode.com/problems/shortest-path-to-get-all-keys/description/)。
