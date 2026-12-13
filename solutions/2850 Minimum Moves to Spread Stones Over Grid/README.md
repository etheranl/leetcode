# [2850. 将石头分散到网格图的最少移动次数 (Minimum Moves to Spread Stones Over Grid)](https://leetcode.cn/problems/minimum-moves-to-spread-stones-over-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-spread-stones-over-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/) | 源码：[JavaScript](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.js) · [Go](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.go) · [Rust](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.rs)

## 题目描述

<p>给你一个大小为 <code>3 * 3</code>&nbsp;，下标从 <strong>0</strong>&nbsp;开始的二维整数矩阵&nbsp;<code>grid</code>&nbsp;，分别表示每一个格子里石头的数目。网格图中总共恰好有&nbsp;<code>9</code>&nbsp;个石头，一个格子里可能会有 <strong>多个</strong>&nbsp;石头。</p>

<p>每一次操作中，你可以将一个石头从它当前所在格子移动到一个至少有一条公共边的相邻格子。</p>

<p>请你返回每个格子恰好有一个石头的 <strong>最少移动次数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/example1-3.svg" style="width: 401px; height: 281px;" /></p>

<pre>
<b>输入：</b>grid = [[1,1,0],[1,1,1],[1,2,1]]
<b>输出：</b>3
<b>解释：</b>让每个格子都有一个石头的一个操作序列为：
1 - 将一个石头从格子 (2,1) 移动到 (2,2) 。
2 - 将一个石头从格子 (2,2) 移动到 (1,2) 。
3 - 将一个石头从格子 (1,2) 移动到 (0,2) 。
总共需要 3 次操作让每个格子都有一个石头。
让每个格子都有一个石头的最少操作次数为 3 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/example2-2.svg" style="width: 401px; height: 281px;" /></p>

<pre>
<b>输入：</b>grid = [[1,3,0],[1,0,0],[1,0,3]]
<b>输出：</b>4
<b>解释：</b>让每个格子都有一个石头的一个操作序列为：
1 - 将一个石头从格子 (0,1) 移动到 (0,2) 。
2 - 将一个石头从格子 (0,1) 移动到 (1,1) 。
3 - 将一个石头从格子 (2,2) 移动到 (1,2) 。
4 - 将一个石头从格子 (2,2) 移动到 (2,1) 。
总共需要 4 次操作让每个格子都有一个石头。
让每个格子都有一个石头的最少操作次数为 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>grid.length == grid[i].length == 3</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 9</code></li>
	<li><code>grid</code>&nbsp;中元素之和为&nbsp;<code>9</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：朴素 BFS

> **思考**
>
> 格子仅 $3\times 3$，状态空间很小。把多余石头移到相邻空缺是最短路问题，从初始网格 BFS 到每格恰有一枚石头即可。

题目实际上是求一个状态图中从初始状态到目标状态的最短路径，因此可以使用 BFS 求解。初始状态为 `grid`，目标状态为 `[[1, 1, 1], [1, 1, 1], [1, 1, 1]]`，在每次操作中，我们可以将一个单元格大于 $1$ 的石头移动到相邻的一个不超过 $1$ 的单元格。如果找到了目标状态，那么就可以返回当前的层数，即为最少移动次数。

## Solution Explanation (English)

### Solution 1: Naive BFS

> **Thinking**
>
> The board is $3\times 3$, so the state space is tiny. Moving an extra stone to an adjacent empty cell is a shortest-path problem; BFS from the start grid to the all-ones grid suffices.

The problem is essentially finding the shortest path from the initial state to the target state in a state graph, so we can use BFS to solve it. The initial state is `grid`, and the target state is `[[1, 1, 1], [1, 1, 1], [1, 1, 1]]`. In each operation, we can move a stone greater than $1$ from a cell to an adjacent cell that does not exceed $1$. If the target state is found, we can return the current layer number, which is the minimum number of moves.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 3×3 网格 grid"]) --> A["将网格编码为 9 位字符串入队并记录 vis"]
    A --> B["按层进行广度优先搜索，步数 ans 从 0 起"]
    B --> C{"队头状态等于目标 111111111?"}
    C -->|"是"| Z(["返回当前步数 ans"])
    C -->|"否"| D["枚举石子数 大于 1 格子向四邻 ≤ 1 格移 1 颗"]
    D --> E["未访问过的新状态加入 vis 与队列"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2850 Minimum Moves to Spread Stones Over Grid.js](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minimumMoves(grid) {
    const q = [
        f(grid)
    ];
    const vis = new Set([
        f(grid)
    ]);
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    for(let ans = 0;; ans++){
        let sz = q.length;
        while(sz-- > 0){
            const p = q.shift();
            if (p === '111111111') {
                return ans;
            }
            const cur = g(p);
            for(let i = 0; i < 3; i++){
                for(let j = 0; j < 3; j++){
                    if (cur[i][j] > 1) {
                        for(let d = 0; d < 4; d++){
                            const x = i + dirs[d], y = j + dirs[d + 1];
                            if (x >= 0 && x < 3 && y >= 0 && y < 3 && cur[x][y] < 2) {
                                const nxt = cur.map((row)=>[
                                        ...row
                                    ]);
                                nxt[i][j]--;
                                nxt[x][y]++;
                                const s = f(nxt);
                                if (!vis.has(s)) {
                                    vis.add(s);
                                    q.push(s);
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
function f(grid) {
    return grid.flat().join('');
}
function g(s) {
    return Array.from({
        length: 3
    }, (_, i)=>Array.from({
            length: 3
        }, (_, j)=>Number(s[i * 3 + j])));
}
```

### Go

> 源码：[2850 Minimum Moves to Spread Stones Over Grid.go](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/

type Queue []string

func (q *Queue) Push(s string) {
	*q = append(*q, s)
}

func (q *Queue) Pop() string {
	s := (*q)[0]
	*q = (*q)[1:]
	return s
}

func (q *Queue) Empty() bool {
	return len(*q) == 0
}

func minimumMoves(grid [][]int) int {
	q := Queue{f(grid)}
	vis := map[string]bool{f(grid): true}
	dirs := []int{-1, 0, 1, 0, -1}

	for ans := 0; ; ans++ {
		sz := len(q)
		for ; sz > 0; sz-- {
			p := q.Pop()
			if p == "111111111" {
				return ans
			}
			cur := g(p)

			for i := 0; i < 3; i++ {
				for j := 0; j < 3; j++ {
					if cur[i][j] > 1 {
						for d := 0; d < 4; d++ {
							x, y := i+dirs[d], j+dirs[d+1]
							if x >= 0 && x < 3 && y >= 0 && y < 3 && cur[x][y] < 2 {
								nxt := make([][]int, 3)
								for r := range nxt {
									nxt[r] = append([]int(nil), cur[r]...)
								}
								nxt[i][j]--
								nxt[x][y]++
								s := f(nxt)
								if !vis[s] {
									vis[s] = true
									q.Push(s)
								}
							}
						}
					}
				}
			}
		}
	}
}

func f(grid [][]int) string {
	var sb strings.Builder
	for _, row := range grid {
		for _, x := range row {
			sb.WriteByte(byte(x) + '0')
		}
	}
	return sb.String()
}

func g(s string) [][]int {
	grid := make([][]int, 3)
	for i := range grid {
		grid[i] = make([]int, 3)
		for j := 0; j < 3; j++ {
			grid[i][j] = int(s[i*3+j] - '0')
		}
	}
	return grid
}
```

### Rust

> 源码：[2850 Minimum Moves to Spread Stones Over Grid.rs](./2850%20Minimum%20Moves%20to%20Spread%20Stones%20Over%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn minimum_moves(grid: Vec<Vec<i32>>) -> i32 {
        let mut start = [0u8; 9];
        for i in 0..3 {
            for j in 0..3 {
                start[i * 3 + j] = grid[i][j] as u8;
            }
        }
        let target = [1u8; 9];
        let mut q = VecDeque::from([start]);
        let mut vis = HashSet::from([start]);
        let dirs = [-1isize, 0, 1, 0, -1];
        let mut ans = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let cur = q.pop_front().unwrap();
                if cur == target {
                    return ans;
                }
                for i in 0..3 {
                    for j in 0..3 {
                        if cur[i * 3 + j] > 1 {
                            for d in 0..4 {
                                let x = i as isize + dirs[d];
                                let y = j as isize + dirs[d + 1];
                                if x >= 0 && x < 3 && y >= 0 && y < 3 {
                                    let idx = x as usize * 3 + y as usize;
                                    if cur[idx] < 2 {
                                        let mut nxt = cur;
                                        nxt[i * 3 + j] -= 1;
                                        nxt[idx] += 1;
                                        if vis.insert(nxt) {
                                            q.push_back(nxt);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            ans += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2850](https://leetcode.cn/problems/minimum-moves-to-spread-stones-over-grid/description/) · [LeetCode #2850](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/description/)。
