# [3568. 清理教室的最少移动 (Minimum Moves to Clean the Classroom)](https://leetcode.cn/problems/minimum-moves-to-clean-the-classroom/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-clean-the-classroom/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/description/) | 源码：[JavaScript](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.js) · [Go](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.go) · [Rust](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.rs)

## 题目描述

<p data-end="324" data-start="147">给你一个 <code>m x n</code> 的网格图&nbsp;<code>classroom</code>，其中一个学生志愿者负责清理散布在教室里的垃圾。网格图中的每个单元格是以下字符之一：</p>

<ul>
	<li><code>'S'</code>&nbsp;：学生的起始位置</li>
	<li><code>'L'</code>&nbsp;：必须收集的垃圾（收集后，该单元格变为空白）</li>
	<li><code>'R'</code>&nbsp;：重置区域，可以将学生的能量恢复到最大值，无论学生当前的能量是多少（可以多次使用）</li>
	<li><code>'X'</code>&nbsp;：学生无法通过的障碍物</li>
	<li><code>'.'</code>&nbsp;：空白空间</li>
</ul>

<p>同时给你一个整数 <code>energy</code>，表示学生的最大能量容量。学生从起始位置 <code>'S'</code> 开始，带着 <code>energy</code>&nbsp;的能量出发。</p>

<p>每次移动到相邻的单元格（上、下、左或右）会消耗 1 单位能量。如果能量为 0，学生此时只有处在&nbsp;<code>'R'</code>&nbsp;格子时可以继续移动，此区域会将能量恢复到 <strong>最大</strong> 能量值 <code>energy</code>。</p>

<p>返回收集所有垃圾所需的 <strong>最少</strong> 移动次数，如果无法完成，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">classroom = ["S.", "XL"], energy = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>学生从单元格 <code data-end="262" data-start="254">(0, 0)</code> 开始，带着 2 单位的能量。</li>
	<li>由于单元格 <code>(1, 0)</code> 有一个障碍物 'X'，学生无法直接向下移动。</li>
	<li>收集所有垃圾的有效移动序列如下：
	<ul>
		<li>移动 1：从 <code>(0, 0)</code> → <code>(0, 1)</code>，消耗 1 单位能量，剩余 1 单位。</li>
		<li>移动 2：从 <code>(0, 1)</code> → <code>(1, 1)</code>，收集垃圾 <code>'L'</code>。</li>
	</ul>
	</li>
	<li>学生通过 2 次移动收集了所有垃圾。因此，输出为&nbsp;2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">classroom = ["LS", "RL"], energy = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>学生从单元格 <code data-end="262" data-start="254">(0, 1)</code> 开始，带着 4 单位的能量。</li>
	<li>收集所有垃圾的有效移动序列如下：
	<ul>
		<li>移动 1：从 <code>(0, 1)</code> → <code>(0, 0)</code>，收集第一个垃圾 <code>'L'</code>，消耗 1 单位能量，剩余 3 单位。</li>
		<li>移动 2：从 <code>(0, 0)</code> → <code>(1, 0)</code>，到达 <code>'R'</code> 重置区域，恢复能量为 4。</li>
		<li>移动 3：从 <code>(1, 0)</code> → <code>(1, 1)</code>，收集第二个垃圾 <code>'L'</code>。</li>
	</ul>
	</li>
	<li>学生通过 3 次移动收集了所有垃圾。因此，输出是 3。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">classroom = ["L.S", "RXL"], energy = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">-1</span></p>

<p><strong>解释:</strong></p>

<p>没有有效路径可以收集所有 <code>'L'</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == classroom.length &lt;= 20</code></li>
	<li><code>1 &lt;= n == classroom[i].length &lt;= 20</code></li>
	<li><code>classroom[i][j]</code> 是 <code>'S'</code>、<code>'L'</code>、<code>'R'</code>、<code>'X'</code> 或 <code>'.'</code> 之一</li>
	<li><code>1 &lt;= energy &lt;= 50</code></li>
	<li>网格图中恰好有 <strong>一个</strong> <code>'S'</code>。</li>
	<li>网格图中&nbsp;<strong>最多</strong> 有 10 个 <code>'L'</code> 单元格。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 格子少、垃圾个数更少，状态可取「位置 × 剩余能量 × 未收垃圾掩码」。能量耗尽不能走，踩到 $R$ 恢复满能量。
>
> 分层 BFS 按步数扩展；垃圾掩码为 $0$ 时返回步数。同一状态只入队一次，避免重复。

我们可以使用广度优先搜索（BFS）来解决这个问题。首先，我们需要找到学生的起始位置，并记录所有垃圾的位置。然后，我们可以使用 BFS 来探索从起始位置出发的所有可能路径，同时跟踪当前能量和已收集的垃圾。

在 BFS 中，我们需要维护一个状态，包括当前的位置、剩余的能量和已收集的垃圾掩码。我们可以使用一个队列来存储这些状态，并使用一个集合来记录已经访问过的状态，以避免重复访问。

我们从起始位置开始，尝试向四个方向移动。如果移动到一个垃圾单元格，我们将更新已收集的垃圾掩码。如果移动到一个重置区域，我们将能量恢复到最大值。每次移动都会消耗 1 单位能量。

如果我们在 BFS 中找到了一个状态，其中已收集的垃圾掩码为 0（表示所有垃圾都已收集），则返回当前的移动次数。如果 BFS 完成后仍未找到这样的状态，则返回 -1。

时间复杂度 $O(mn \textit{energy} 2^{\textit{count}})$，空间复杂度 $O(mn \textit{energy} 2^{\textit{count}})$。其中 $m$ 和 $n$ 分别是网格的行数和列数，而 $\textit{count}$ 是垃圾单元格的数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> The grid is small and there are few litter cells, so a state is (position, remaining energy, mask of uncollected litter). Energy $0$ blocks a step; an $R$ cell refills to the initial energy.
>
> A level-order BFS increases the step count; mask $0$ is the answer. Visit each state once.

We can use Breadth-First Search (BFS) to solve this problem. First, we need to find the student's starting position and record the locations of all garbage. Then, we can use BFS to explore all possible paths starting from the initial position, while tracking the current energy and the collected garbage.

In BFS, we need to maintain a state that includes the current position, remaining energy, and a bitmask representing the collected garbage. We can use a queue to store these states and a set to record visited states to avoid revisiting them.

We start from the initial position and try to move in four directions. If we move to a garbage cell, we update the collected garbage bitmask. If we move to a reset area, we restore the energy to its maximum value. Each move consumes 1 unit of energy.

If we find a state in BFS where the garbage bitmask is 0 (meaning all garbage has been collected), we return the current number of moves. If BFS completes without finding such a state, we return -1.

The time complexity is $O(mn \textit{energy} 2^{\textit{count}})$, and the space complexity is $O(mn \textit{energy} 2^{\textit{count}})$, where $m$ and $n$ are the number of rows and columns in the grid, and $\textit{count}$ is the number of garbage cells.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 classroom 与能量上限 energy"]) --> A["定位起点并给所有垃圾坐标分配位编号"]
    A --> B["以 (x, y, 剩余能量, 未清垃圾掩码) 分层 BFS"]
    B --> C{"未清垃圾掩码归零?"}
    C -->|"是"| Z(["返回当前最小移动步数"])
    C -->|"否"| D["向四邻合法格扩展，遇 R 回满能量并清垃圾位"]
    D --> E["状态去重入队，队空仍未清完则返回 -1"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3568 Minimum Moves to Clean the Classroom.js](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/description/
 */

/**
 * @param {string[]} classroom
 * @param {number} energy
 * @return {number}
 */
function minMoves(classroom, energy) {
    const m = classroom.length;
    const n = classroom[0].length;
    const d = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    let x = 0;
    let y = 0;
    let cnt = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            const c = classroom[i][j];
            if (c === 'S') {
                x = i;
                y = j;
            } else if (c === 'L') {
                d[i][j] = cnt++;
            }
        }
    }
    if (cnt === 0) {
        return 0;
    }
    const vis = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array.from({
                length: energy + 1
            }, ()=>new Uint8Array(1 << cnt))));
    let q = [
        [
            x,
            y,
            energy,
            (1 << cnt) - 1
        ]
    ];
    vis[x][y][energy][(1 << cnt) - 1] = 1;
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    let ans = 0;
    while(q.length){
        const t = q;
        q = [];
        for (const [i, j, curEnergy, mask] of t){
            if (mask === 0) {
                return ans;
            }
            if (curEnergy <= 0) {
                continue;
            }
            for(let k = 0; k < 4; ++k){
                const nx = i + dirs[k];
                const ny = j + dirs[k + 1];
                if (nx >= 0 && nx < m && ny >= 0 && ny < n && classroom[nx][ny] !== 'X') {
                    const nxtEnergy = classroom[nx][ny] === 'R' ? energy : curEnergy - 1;
                    let nxtMask = mask;
                    if (classroom[nx][ny] === 'L') {
                        nxtMask &= ~(1 << d[nx][ny]);
                    }
                    if (!vis[nx][ny][nxtEnergy][nxtMask]) {
                        vis[nx][ny][nxtEnergy][nxtMask] = 1;
                        q.push([
                            nx,
                            ny,
                            nxtEnergy,
                            nxtMask
                        ]);
                    }
                }
            }
        }
        ++ans;
    }
    return -1;
}
```

### Go

> 源码：[3568 Minimum Moves to Clean the Classroom.go](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/description/

func minMoves(classroom []string, energy int) int {
	m, n := len(classroom), len(classroom[0])
	d := make([][]int, m)
	for i := range d {
		d[i] = make([]int, n)
	}
	x, y, cnt := 0, 0, 0
	for i := 0; i < m; i++ {
		row := classroom[i]
		for j := 0; j < n; j++ {
			c := row[j]
			if c == 'S' {
				x, y = i, j
			} else if c == 'L' {
				d[i][j] = cnt
				cnt++
			}
		}
	}
	if cnt == 0 {
		return 0
	}

	vis := make([][][][]bool, m)
	for i := range vis {
		vis[i] = make([][][]bool, n)
		for j := range vis[i] {
			vis[i][j] = make([][]bool, energy+1)
			for e := range vis[i][j] {
				vis[i][j][e] = make([]bool, 1<<cnt)
			}
		}
	}
	type state struct {
		i, j, curEnergy, mask int
	}
	q := []state{{x, y, energy, (1 << cnt) - 1}}
	vis[x][y][energy][(1<<cnt)-1] = true
	dirs := []int{-1, 0, 1, 0, -1}
	ans := 0

	for len(q) > 0 {
		t := q
		q = []state{}
		for _, s := range t {
			i, j, curEnergy, mask := s.i, s.j, s.curEnergy, s.mask
			if mask == 0 {
				return ans
			}
			if curEnergy <= 0 {
				continue
			}
			for k := 0; k < 4; k++ {
				nx, ny := i+dirs[k], j+dirs[k+1]
				if nx >= 0 && nx < m && ny >= 0 && ny < n && classroom[nx][ny] != 'X' {
					var nxtEnergy int
					if classroom[nx][ny] == 'R' {
						nxtEnergy = energy
					} else {
						nxtEnergy = curEnergy - 1
					}
					nxtMask := mask
					if classroom[nx][ny] == 'L' {
						nxtMask &= ^(1 << d[nx][ny])
					}
					if !vis[nx][ny][nxtEnergy][nxtMask] {
						vis[nx][ny][nxtEnergy][nxtMask] = true
						q = append(q, state{nx, ny, nxtEnergy, nxtMask})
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

> 源码：[3568 Minimum Moves to Clean the Classroom.rs](./3568%20Minimum%20Moves%20to%20Clean%20the%20Classroom.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/description/

use std::collections::VecDeque;

impl Solution {
    pub fn min_moves(classroom: Vec<String>, energy: i32) -> i32 {
        let m = classroom.len();
        let n = classroom[0].len();
        let e = energy as usize;
        let mut d = vec![vec![0; n]; m];
        let mut x = 0;
        let mut y = 0;
        let mut cnt = 0;
        for i in 0..m {
            let row = classroom[i].as_bytes();
            for j in 0..n {
                if row[j] == b'S' {
                    x = i;
                    y = j;
                } else if row[j] == b'L' {
                    d[i][j] = cnt;
                    cnt += 1;
                }
            }
        }
        if cnt == 0 {
            return 0;
        }
        let masks = 1usize << cnt;
        let mut vis = vec![false; m * n * (e + 1) * masks];
        let id = |i: usize, j: usize, en: usize, mask: usize| {
            ((i * n + j) * (e + 1) + en) * masks + mask
        };
        let full = masks - 1;
        vis[id(x, y, e, full)] = true;
        let mut q = VecDeque::from([(x, y, e, full)]);
        let dirs = [-1, 0, 1, 0, -1];
        let mut ans = 0;
        while !q.is_empty() {
            for _ in 0..q.len() {
                let (i, j, cur, mask) = q.pop_front().unwrap();
                if mask == 0 {
                    return ans;
                }
                if cur == 0 {
                    continue;
                }
                for k in 0..4 {
                    let nx = i as i32 + dirs[k];
                    let ny = j as i32 + dirs[k + 1];
                    if nx < 0 || ny < 0 {
                        continue;
                    }
                    let nx = nx as usize;
                    let ny = ny as usize;
                    if nx >= m || ny >= n {
                        continue;
                    }
                    let c = classroom[nx].as_bytes()[ny];
                    if c == b'X' {
                        continue;
                    }
                    let nxt_e = if c == b'R' { e } else { cur - 1 };
                    let mut nxt_mask = mask;
                    if c == b'L' {
                        nxt_mask &= !(1 << d[nx][ny]);
                    }
                    let idx = id(nx, ny, nxt_e, nxt_mask);
                    if !vis[idx] {
                        vis[idx] = true;
                        q.push_back((nx, ny, nxt_e, nxt_mask));
                    }
                }
            }
            ans += 1;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3568](https://leetcode.cn/problems/minimum-moves-to-clean-the-classroom/description/) · [LeetCode #3568](https://leetcode.com/problems/minimum-moves-to-clean-the-classroom/description/)。
