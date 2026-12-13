# [2257. 统计网格图中没有被保卫的格子数 (Count Unguarded Cells in the Grid)](https://leetcode.cn/problems/count-unguarded-cells-in-the-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-unguarded-cells-in-the-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/description/) | 源码：[JavaScript](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.js) · [Go](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.go) · [Rust](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>m</code>&nbsp;和&nbsp;<code>n</code>&nbsp;表示一个下标从<strong>&nbsp;0</strong>&nbsp;开始的&nbsp;<code>m x n</code>&nbsp;网格图。同时给你两个二维整数数组&nbsp;<code>guards</code> 和&nbsp;<code>walls</code>&nbsp;，其中&nbsp;<code>guards[i] = [row<sub>i</sub>, col<sub>i</sub>]</code>&nbsp;且&nbsp;<code>walls[j] = [row<sub>j</sub>, col<sub>j</sub>]</code>&nbsp;，分别表示第 <code>i</code>&nbsp;个警卫和第 <code>j</code>&nbsp;座墙所在的位置。</p>

<p>一个警卫能看到 4 个坐标轴方向（即东、南、西、北）的 <strong>所有</strong>&nbsp;格子，除非他们被一座墙或者另外一个警卫 <strong>挡住</strong>&nbsp;了视线。如果一个格子能被 <strong>至少</strong>&nbsp;一个警卫看到，那么我们说这个格子被 <strong>保卫</strong>&nbsp;了。</p>

<p>请你返回空格子中，有多少个格子是 <strong>没被保卫</strong>&nbsp;的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio2.png" style="width: 300px; height: 204px;"></p>

<pre><b>输入：</b>m = 4, n = 6, guards = [[0,0],[1,1],[2,3]], walls = [[0,1],[2,2],[1,4]]
<b>输出：</b>7
<strong>解释：</strong>上图中，被保卫和没有被保卫的格子分别用红色和绿色表示。
总共有 7 个没有被保卫的格子，所以我们返回 7 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2drawio.png" style="width: 200px; height: 201px;"></p>

<pre><b>输入：</b>m = 3, n = 3, guards = [[1,1]], walls = [[0,1],[1,0],[2,1],[1,2]]
<b>输出：</b>4
<b>解释：</b>上图中，没有被保卫的格子用绿色表示。
总共有 4 个没有被保卫的格子，所以我们返回 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= guards.length, walls.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>2 &lt;= guards.length + walls.length &lt;= m * n</code></li>
	<li><code>guards[i].length == walls[j].length == 2</code></li>
	<li><code>0 &lt;= row<sub>i</sub>, row<sub>j</sub> &lt; m</code></li>
	<li><code>0 &lt;= col<sub>i</sub>, col<sub>j</sub> &lt; n</code></li>
	<li><code>guards</code>&nbsp;和&nbsp;<code>walls</code>&nbsp;中所有位置 <strong>互不相同</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 守卫沿行列直到撞墙，求未被注视的空格数。 $mn \le 10^5$，不能对每个守卫重复扫完整行。同一方向上，后一个守卫看到的格子会被前面走过，因此从每个守卫向四向走到墙或边界即可，格子至多被覆盖常数次。
>
> 网格上墙壁与守卫标为 $2$，空格被看到标为 $1$。四向延伸时遇 $2$ 停止。最后统计仍为 $0$ 的格子。

我们创建一个 $m \times n$ 的二维数组 $g$，其中 $g[i][j]$ 表示第 $i$ 行第 $j$ 列的格子。初始时 $g[i][j]$ 的值为 $0$，表示该格子没有被保卫。

然后遍历所有的警卫和墙，将 $g[i][j]$ 的值置为 $2$，这些位置不能被访问。

接下来，我们遍历所有警卫的位置，从该位置出发，向四个方向进行模拟，直到遇到墙或警卫，或者越界。在模拟的过程中，将遇到的格子的值置为 $1$，表示该格子被保卫。

最后，我们遍历 $g$，统计值为 $0$ 的格子的个数，即为答案。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Guards see along a row or column until a wall. $mn \le 10^5$, so a guard must not rescan a whole line from scratch every time. Walking four rays from each guard until a wall covers each cell a constant number of times.
>
> Mark walls and guards as $2$, seen cells as $1$, and stop a ray on a $2$. The answer is the number of remaining zeros.

We create a two-dimensional array $g$ of size $m \times n$, where $g[i][j]$ represents the cell in row $i$ and column $j$. Initially, the value of $g[i][j]$ is $0$, indicating that the cell is not guarded.

Then, we traverse all guards and walls, and set the value of $g[i][j]$ to $2$, indicating that these positions cannot be accessed.

Next, we traverse all guard positions, simulate in four directions from that position until we encounter a wall or guard, or go out of bounds. During the simulation, we set the value of the encountered cell to $1$, indicating that the cell is guarded.

Finally, we traverse $g$ and count the number of cells with a value of $0$, which is the answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格大小与 guards, walls"]) --> A["初始化网格 g 并将守卫与墙标为 2"]
    A --> B["遍历每个守卫起点"]
    B --> C["向上下左右四个方向逐步延伸"]
    C --> D{"遇边界或标为 2 的格?"}
    D -->|"否"| E["将空格标为已保卫 1 并继续延伸"]
    E --> D
    D -->|"是"| B
    B -->|"处理完所有守卫"| Z(["统计仍为 0 的格子数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2257 Count Unguarded Cells in the Grid.js](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-unguarded-cells-in-the-grid/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} guards
 * @param {number[][]} walls
 * @return {number}
 */
function countUnguarded(m, n, guards, walls) {
    const g = Array.from({ length: m }, () => Array.from({ length: n }, () => 0));
    for (const [i, j] of guards) {
        g[i][j] = 2;
    }
    for (const [i, j] of walls) {
        g[i][j] = 2;
    }
    const dirs = [-1, 0, 1, 0, -1];
    for (const [i, j] of guards) {
        for (let k = 0; k < 4; ++k) {
            let [x, y] = [i, j];
            let [a, b] = [dirs[k], dirs[k + 1]];
            while (x + a >= 0 && x + a < m && y + b >= 0 && y + b < n && g[x + a][y + b] < 2) {
                x += a;
                y += b;
                g[x][y] = 1;
            }
        }
    }
    let ans = 0;
    for (const row of g) {
        for (const v of row) {
            ans += v === 0 ? 1 : 0;
        }
    }
    return ans;
}
```

### Go

> 源码：[2257 Count Unguarded Cells in the Grid.go](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/count-unguarded-cells-in-the-grid/description/

func countUnguarded(m int, n int, guards [][]int, walls [][]int) (ans int) {
	g := make([][]int, m)
	for i := range g {
		g[i] = make([]int, n)
	}
	for _, e := range guards {
		g[e[0]][e[1]] = 2
	}
	for _, e := range walls {
		g[e[0]][e[1]] = 2
	}
	dirs := [5]int{-1, 0, 1, 0, -1}
	for _, e := range guards {
		for k := 0; k < 4; k++ {
			x, y := e[0], e[1]
			a, b := dirs[k], dirs[k+1]
			for x+a >= 0 && x+a < m && y+b >= 0 && y+b < n && g[x+a][y+b] < 2 {
				x, y = x+a, y+b
				g[x][y] = 1
			}
		}
	}
	for _, row := range g {
		for _, v := range row {
			if v == 0 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[2257 Count Unguarded Cells in the Grid.rs](./2257%20Count%20Unguarded%20Cells%20in%20the%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/count-unguarded-cells-in-the-grid/description/

impl Solution {
    pub fn count_unguarded(m: i32, n: i32, guards: Vec<Vec<i32>>, walls: Vec<Vec<i32>>) -> i32 {
        let m = m as usize;
        let n = n as usize;
        let mut g = vec![vec![0; n]; m];
        for e in &guards {
            g[e[0] as usize][e[1] as usize] = 2;
        }
        for e in &walls {
            g[e[0] as usize][e[1] as usize] = 2;
        }
        let dirs = [-1, 0, 1, 0, -1];
        for e in &guards {
            let (x0, y0) = (e[0] as i32, e[1] as i32);
            for k in 0..4 {
                let (mut x, mut y) = (x0, y0);
                let (a, b) = (dirs[k], dirs[k + 1]);
                while x + a >= 0
                    && x + a < m as i32
                    && y + b >= 0
                    && y + b < n as i32
                    && g[(x + a) as usize][(y + b) as usize] < 2
                {
                    x += a;
                    y += b;
                    g[x as usize][y as usize] = 1;
                }
            }
        }
        let mut ans = 0;
        for row in g {
            for v in row {
                if v == 0 {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2257](https://leetcode.cn/problems/count-unguarded-cells-in-the-grid/description/) · [LeetCode #2257](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/description/)。
