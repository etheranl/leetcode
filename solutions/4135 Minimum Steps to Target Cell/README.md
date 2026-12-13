# [4135. 到达目标单元格的最少步数 (Minimum Steps to Target Cell)](https://leetcode.cn/problems/minimum-steps-to-target-cell/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-steps-to-target-cell/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-steps-to-target-cell/description/) | 源码：[JavaScript](./4135%20Minimum%20Steps%20to%20Target%20Cell.js) · [Go](./4135%20Minimum%20Steps%20to%20Target%20Cell.go) · [Rust](./4135%20Minimum%20Steps%20to%20Target%20Cell.rs)

## 题目描述

<p>给你一个大小为 <code>m × n</code> 的二维整数数组 <code>grid</code> 和一个长度为 2 的整数数组 <code>target</code>，其中 <code>target = [tr, tc]</code> 表示目标单元格。</p>

<p>每个单元格 <code>(r, c)</code> 都有四个方向：<strong>上</strong>、<strong>下</strong>、<strong>左</strong>和<strong>右</strong>。<strong>开放方向</strong>表示可以穿过单元格在该方向上的边，封闭方向则无法通行。这些方向由一个 4 位整数掩码 <code>grid[r][c]</code> 定义，其中置位表示对应方向开放：</p>

<table border="1px solid black">
	<thead>
		<tr>
			<th>位下标</th>
			<th>值</th>
			<th>方向</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>1</td>
			<td>上</td>
		</tr>
		<tr>
			<td>1</td>
			<td>2</td>
			<td>右</td>
		</tr>
		<tr>
			<td>2</td>
			<td>4</td>
			<td>下</td>
		</tr>
		<tr>
			<td>3</td>
			<td>8</td>
			<td>左</td>
		</tr>
	</tbody>
</table>

<p>你可以沿开放方向从一个单元格移动到相邻单元格。对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</p>

<p>你只能从具有朝向网格外部的开放方向的边界单元格进入网格。进入网格或在相邻单元格之间移动一次，均计为 1 步。</p>

<p>返回到达单元格 <code>target</code> 所需的 <strong>最少</strong> 步数。如果无法到达，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/4803_1_fix3.png" style="height: 250px; width: 324px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[3,12,0],[0,3,8]], target = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>路径上相关单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 3 (0011)</code> → 上、右。由于第 0 行位于网格的上边界，向上的开放方向朝向网格外部，因此可以从这里进入。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][1] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][2] = 8 (1000)</code> → 左。</li>
</ul>

<p>到达 <code>target = [1, 2]</code> 的最优路径如下：</p>

<ol>
	<li>从网格外部穿过单元格 <code>(0, 0)</code> 开放的上边进入该单元格（1 步）。</li>
	<li>向右移动到单元格 <code>(0, 1)</code>（1 步）。</li>
	<li>向下移动到单元格 <code>(1, 1)</code>（1 步）。</li>
	<li>向右移动到单元格 <code>(1, 2)</code>（1 步）。</li>
</ol>

<p>因此，答案为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><img alt="" src="./images/4803_2_fix.png" style="height: 200px; width: 230px;" />​​​​​​​</p>

<p><strong>输入：</strong> <span class="example-io">grid = [[6,12],[3,9]], target = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>各单元格的开放方向如下：</p>

<ul>
	<li><code>grid[0][0] = 6 (0110)</code> → 右、下。</li>
	<li><code>grid[0][1] = 12 (1100)</code> → 下、左。</li>
	<li><code>grid[1][0] = 3 (0011)</code> → 上、右。</li>
	<li><code>grid[1][1] = 9 (1001)</code> → 上、左。</li>
</ul>

<p>所有开放方向都通向相邻单元格，没有任何开放方向朝向网格外部。由于没有合法的入口，无法到达目标单元格。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1]], target = [0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>单元格 <code>(0, 0)</code> 的值为 1（向上开放）。由于第 0 行位于网格的上边界，这个方向朝向网格外部。直接进入该单元格，只需 1 步即可到达目标。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m == grid.length, n == grid[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= grid[r][c] &lt;= 15</code></li>
	<li><code>target = [tr, tc]</code></li>
	<li><code>0 &lt;= tr &lt; m</code></li>
	<li><code>0 &lt;= tc &lt; n</code></li>
	<li>对于任意两个相邻单元格，它们的公共边在两个单元格中要么都开放，要么都封闭。</li>
</ul>

## 解题思路（中文）

### 方法一：广度优先搜索

> **思考**
>
> $m \times n$ 不超过 $10^5$，要求最少步数。把所有路径逐条展开无法通过。
>
> 每一步代价都是 $1$，从网格外走进一个格子也算一步。入口没有单独给出，而是边界上朝外开放的那一侧。
>
> 掩码从低到高四位依次是上、右、下、左。第 $0$ 行的第 $0$ 位、最后一行的第 $2$ 位、第 $0$ 列的第 $3$ 位、最后一列的第 $1$ 位朝向网格外。这些格子一进入就花费 $1$ 步，放在同一层作为起点。
>
> 公共边两侧同时开放或同时封闭，从当前格沿开放位走出去即可。广度优先搜索按层扩展，邻居入队时标记访问，第一次到达 $\textit{target}$ 的层号就是最少步数。队列走空仍未到达则返回 $-1$。

四个方向按位从低到高依次为上、右、下、左，对应位移 $(-1,0)$、 $(0,1)$、 $(1,0)$、 $(0,-1)$。

先找出所有入口并标记为已访问：第 $0$ 行且第 $0$ 位为 $1$，最后一行且第 $2$ 位为 $1$，第 $0$ 列且第 $3$ 位为 $1$，最后一列且第 $1$ 位为 $1$。它们的步数都是 $1$，放进队列的第一层。

按层取出格子。若它就是 $\textit{target}$，返回当前层号。否则检查四个开放位，沿该方向走到界内且未访问的邻居，入队时打上访问标记。一层处理完后层号加 $1$。队列变空仍未到达目标时返回 $-1$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Breadth-First Search

> **Thinking**
>
> $m \times n$ is at most $10^5$, and the answer is a minimum number of steps. Expanding every path separately does not fit.
>
> Every step costs $1$, including the step that enters a cell from outside the grid. Entrances are not given separately. They are the boundary sides that open outward.
>
> The four bits, from low to high, are up, right, down, and left. Bit $0$ on row $0$, bit $2$ on the last row, bit $3$ on column $0$, and bit $1$ on the last column face outside. Entering any of these cells costs $1$, so they form the first layer.
>
> A shared edge is open on both sides or closed on both sides, so leaving the current cell through an open bit is enough. Breadth-first search expands layer by layer and marks a neighbor when it is enqueued. The layer on which $\textit{target}$ is first reached is the minimum number of steps. If the queue runs out, the answer is $-1$.

The four directions, from the lowest bit upward, are up, right, down, and left, with steps $(-1,0)$, $(0,1)$, $(1,0)$, and $(0,-1)$.

Find every entrance and mark it visited: row $0$ with bit $0$ set, the last row with bit $2$ set, column $0$ with bit $3$ set, and the last column with bit $1$ set. Each of them has distance $1$, and together they are the first layer of the queue.

Take the cells layer by layer. If the current cell is $\textit{target}$, return the layer number. Otherwise inspect the four open bits and step to an in-bounds neighbor that has not been visited, marking it when it is enqueued. After a layer is finished, increase the layer number by $1$. If the queue becomes empty before the target is reached, return $-1$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位掩码网格 grid 与 target"]) --> A["扫描网格四条外边界将向外开放格子以步数 1 入队"]
    A --> B{"BFS 队列非空?"}
    B -->|"是"| C["取出当前坐标 (r, c) 与步数 step"]
    C --> D{"(r, c) 等于 target?"}
    D -->|"是"| E(["返回 step"])
    D -->|"否"| F["沿四位掩码开放方向将未访问邻格以 step + 1 入队"]
    F --> B
    B -->|"队列为空"| G(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4135 Minimum Steps to Target Cell.js](./4135%20Minimum%20Steps%20to%20Target%20Cell.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-steps-to-target-cell/description/
 */

/**
 * @param {number[][]} grid
 * @param {number[]} target
 * @return {number}
 */
function minStepsToTarget(grid, target) {
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const m = grid.length, n = grid[0].length;
    const vis = Array.from({
        length: m
    }, ()=>Array(n).fill(false));
    let q = [];
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x = grid[i][j];
            const a = i === 0 && (x >> 0 & 1) === 1;
            const b = i === m - 1 && (x >> 2 & 1) === 1;
            const c = j === 0 && (x >> 3 & 1) === 1;
            const d = j === n - 1 && (x >> 1 & 1) === 1;
            if (a || b || c || d) {
                vis[i][j] = true;
                q.push([
                    i,
                    j
                ]);
            }
        }
    }
    let ans = 1;
    while(q.length > 0){
        const nq = [];
        for (const [i, j] of q){
            if (i === target[0] && j === target[1]) {
                return ans;
            }
            for(let k = 0; k < 4; k++){
                if ((grid[i][j] >> k & 1) === 1) {
                    const x = i + dirs[k], y = j + dirs[k + 1];
                    if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y]) {
                        vis[x][y] = true;
                        nq.push([
                            x,
                            y
                        ]);
                    }
                }
            }
        }
        q = nq;
        ans++;
    }
    return -1;
}
```

### Go

> 源码：[4135 Minimum Steps to Target Cell.go](./4135%20Minimum%20Steps%20to%20Target%20Cell.go)

```go
// @desc see:https://leetcode.com/problems/minimum-steps-to-target-cell/description/

func minStepsToTarget(grid [][]int, target []int) int {
	dirs := [5]int{-1, 0, 1, 0, -1}
	m, n := len(grid), len(grid[0])
	vis := make([][]bool, m)
	for i := range vis {
		vis[i] = make([]bool, n)
	}

	type pair struct {
		x, y int
	}
	q := []pair{}

	for i, row := range grid {
		for j, x := range row {
			a := i == 0 && (x>>0&1) == 1
			b := i == m-1 && (x>>2&1) == 1
			c := j == 0 && (x>>3&1) == 1
			d := j == n-1 && (x>>1&1) == 1
			if a || b || c || d {
				vis[i][j] = true
				q = append(q, pair{i, j})
			}
		}
	}

	ans := 1
	for len(q) > 0 {
		nq := []pair{}
		for _, p := range q {
			i, j := p.x, p.y
			if i == target[0] && j == target[1] {
				return ans
			}
			for k := 0; k < 4; k++ {
				if grid[i][j]>>k&1 == 1 {
					x, y := i+dirs[k], j+dirs[k+1]
					if x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] {
						vis[x][y] = true
						nq = append(nq, pair{x, y})
					}
				}
			}
		}
		q = nq
		ans++
	}
	return -1
}
```

### Rust

> 源码：[4135 Minimum Steps to Target Cell.rs](./4135%20Minimum%20Steps%20to%20Target%20Cell.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-steps-to-target-cell/description/

impl Solution {
    pub fn min_steps_to_target(grid: Vec<Vec<i32>>, target: Vec<i32>) -> i32 {
        let dirs = [-1isize, 0, 1, 0, -1];
        let m = grid.len();
        let n = grid[0].len();
        let tx = target[0] as usize;
        let ty = target[1] as usize;
        let mut vis = vec![vec![false; n]; m];
        let mut q = Vec::new();

        for (i, row) in grid.iter().enumerate() {
            for (j, &x) in row.iter().enumerate() {
                let a = i == 0 && ((x >> 0) & 1) == 1;
                let b = i == m - 1 && ((x >> 2) & 1) == 1;
                let c = j == 0 && ((x >> 3) & 1) == 1;
                let d = j == n - 1 && ((x >> 1) & 1) == 1;
                if a || b || c || d {
                    vis[i][j] = true;
                    q.push((i, j));
                }
            }
        }

        let mut ans = 1;
        while !q.is_empty() {
            let mut nq = Vec::new();
            for (i, j) in q {
                if i == tx && j == ty {
                    return ans;
                }
                for k in 0..4 {
                    if ((grid[i][j] >> k) & 1) == 1 {
                        let x = i as isize + dirs[k];
                        let y = j as isize + dirs[k + 1];
                        if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                            let (xu, yu) = (x as usize, y as usize);
                            if !vis[xu][yu] {
                                vis[xu][yu] = true;
                                nq.push((xu, yu));
                            }
                        }
                    }
                }
            }
            q = nq;
            ans += 1;
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4135](https://leetcode.cn/problems/minimum-steps-to-target-cell/description/) · [LeetCode #4135](https://leetcode.com/problems/minimum-steps-to-target-cell/description/)。
