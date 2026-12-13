# [741. 摘樱桃 (Cherry Pickup)](https://leetcode.cn/problems/cherry-pickup/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/cherry-pickup/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cherry-pickup/description/) | 源码：[JavaScript](./741%20Cherry%20Pickup.js) · [Go](./741%20Cherry%20Pickup.go) · [Rust](./741%20Cherry%20Pickup.rs)

## 题目描述

<p>给你一个 <code>n x n</code> 的网格 <code>grid</code> ，代表一块樱桃地，每个格子由以下三种数字的一种来表示：</p>

<ul>
	<li><code>0</code> 表示这个格子是空的，所以你可以穿过它。</li>
	<li><code>1</code> 表示这个格子里装着一个樱桃，你可以摘到樱桃然后穿过它。</li>
	<li><code>-1</code> 表示这个格子里有荆棘，挡着你的路。</li>
</ul>

<p>请你统计并返回：在遵守下列规则的情况下，能摘到的最多樱桃数：</p>

<ul>
	<li>从位置&nbsp;<code>(0, 0)</code> 出发，最后到达 <code>(n - 1, n - 1)</code> ，只能向下或向右走，并且只能穿越有效的格子（即只可以穿过值为 <code>0</code> 或者 <code>1</code> 的格子）；</li>
	<li>当到达 <code>(n - 1, n&nbsp;- 1)</code> 后，你要继续走，直到返回到 <code>(0, 0) </code>，只能向上或向左走，并且只能穿越有效的格子；</li>
	<li>当你经过一个格子且这个格子包含一个樱桃时，你将摘到樱桃并且这个格子会变成空的（值变为 <code>0</code> ）；</li>
	<li>如果在 <code>(0, 0)</code> 和 <code>(n - 1, n - 1)</code> 之间不存在一条可经过的路径，则无法摘到任何一个樱桃。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/grid.jpg" />
<pre>
<b>输入：</b>grid = [[0,1,-1],[1,0,-1],[1,1,1]]
<b>输出：</b>5
<b>解释：</b>玩家从 (0, 0) 出发：向下、向下、向右、向右移动至 (2, 2) 。
在这一次行程中捡到 4 个樱桃，矩阵变成 [[0,1,-1],[0,0,-1],[0,0,0]] 。
然后，玩家向左、向上、向上、向左返回起点，再捡到 1 个樱桃。
总共捡到 5 个樱桃，这是最大可能值。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>grid = [[1,1,-1],[1,-1,1],[-1,1,1]]
<b>输出：</b>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>grid[i][j]</code>&nbsp;为&nbsp;<code>-1</code>、<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
	<li><code>grid[0][0] != -1</code></li>
	<li><code>grid[n - 1][n - 1] != -1</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 要从起点走到终点再走回，格子至多 $50$，两条路径分别搜索状态过多。同一格子的樱桃只能摘一次，分开走两次难以处理重叠。
>
> 往返等价于两人同时从起点各走 $k$ 步：步数相同则列由行决定，状态可压成 $(k,i_1,i_2)$。两人落到同一格时樱桃只加一次，障碍格不可达。
>
> $f[k][i_1][i_2]$ 由上一步行号 $i_1$ 或 $i_1-1$、 $i_2$ 或 $i_2-1$ 转移，加上当前格的樱桃。答案为 $\max(0, f[2n-2][n-1][n-1])$。

根据题目描述，玩家从 $(0, 0)$ 出发，到达 $(n-1, n-1)$ 后，又重新返回到起始点 $(0, 0)$，我们可以视为玩家两次从 $(0, 0)$ 出发，到达 $(n-1, n-1)$。

因此，我们定义 $f[k][i_1][i_2]$ 表示两次都走了 $k$ 步，分别到达 $(i_1, k-i_1)$ 和 $(i_2, k-i_2)$ 时，能够摘到的最多樱桃数。初始时 $f[0][0][0] = \textit{grid}[0][0]$。其余 $f[k][i_1][i_2]$ 的初始值为负无穷。答案为 $\max(0, f[2n-2][n-1][n-1])$。

我们可以根据题目描述，得到状态转移方程：

$$
f[k][i_1][i_2] = \max(f[k-1][x_1][x_2] + t, f[k][i_1][i_2])
$$

其中 $t$ 表示 $(i_1, k-i_1)$ 和 $(i_2, k-i_2)$ 位置上的樱桃数，而 $x_1, x_2$ 分别表示 $(i_1, k-i_1)$ 和 $(i_2, k-i_2)$ 的前一步位置。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^3)$。其中 $n$ 表示网格的边长。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Walk to the far corner and back; $n\le 50$. Two independent paths explode, and overlapping cherries are hard to charge only once.
>
> The round trip is two walks of $k$ steps from the start. With a shared step count, columns are determined by rows, so the state is $(k,i_1,i_2)$. A shared cell is counted once; a thorn is unreachable.
>
> $f[k][i_1][i_2]$ comes from the previous rows $i_1$ or $i_1-1$ and $i_2$ or $i_2-1$, plus the current cherries. The answer is $\max(0, f[2n-2][n-1][n-1])$.

According to the problem description, the player starts from $(0, 0)$, reaches $(n-1, n-1)$, and then returns to the starting point $(0, 0)$. We can consider the player as starting from $(0, 0)$ to $(n-1, n-1)$ twice.

Therefore, we define $f[k][i_1][i_2]$ as the maximum number of cherries that can be picked when both have walked $k$ steps and reached $(i_1, k-i_1)$ and $(i_2, k-i_2)$ respectively. Initially, $f[0][0][0] = \textit{grid}[0][0]$. The initial values of other $f[k][i_1][i_2]$ are negative infinity. The answer is $\max(0, f[2n-2][n-1][n-1])$.

According to the problem description, we can get the state transition equation:

$$
f[k][i_1][i_2] = \max(f[k-1][x_1][x_2] + t, f[k][i_1][i_2])
$$

Where $t$ represents the number of cherries at positions $(i_1, k-i_1)$ and $(i_2, k-i_2)$, and $x_1, x_2$ represent the previous step positions of $(i_1, k-i_1)$ and $(i_2, k-i_2)$ respectively.

The time complexity is $O(n^3)$, and the space complexity is $O(n^3)$, where $n$ is the side length of the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n × n 樱桃网格"]) --> A["转化为两人同时从起点走 k 步的 3D DP"]
    A --> B["枚举步数 k 与两人行号 i1, i2 算出列号"]
    B --> C{"任一人落在障碍 -1 或越界?"}
    C -->|"是"| D["状态无效跳过"]
    C -->|"否"| E["从上一步四种走法取最大并加上当前樱桃"]
    E --> F["两人同格时樱桃只累加一次"]
    F --> Z(["返回 max(0, f[2n-2][n-1][n-1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[741 Cherry Pickup.js](./741%20Cherry%20Pickup.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cherry-pickup/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var cherryPickup = function (grid) {
    const n = grid.length;
    const f = Array.from({ length: n * 2 - 1 }, () =>
        Array.from({ length: n }, () => Array.from({ length: n }, () => -Infinity)),
    );
    f[0][0][0] = grid[0][0];
    for (let k = 1; k < n * 2 - 1; ++k) {
        for (let i1 = 0; i1 < n; ++i1) {
            for (let i2 = 0; i2 < n; ++i2) {
                const [j1, j2] = [k - i1, k - i2];
                if (
                    j1 < 0 ||
                    j1 >= n ||
                    j2 < 0 ||
                    j2 >= n ||
                    grid[i1][j1] == -1 ||
                    grid[i2][j2] == -1
                ) {
                    continue;
                }
                const t = grid[i1][j1] + (i1 != i2 ? grid[i2][j2] : 0);
                for (let x1 = i1 - 1; x1 <= i1; ++x1) {
                    for (let x2 = i2 - 1; x2 <= i2; ++x2) {
                        if (x1 >= 0 && x2 >= 0) {
                            f[k][i1][i2] = Math.max(f[k][i1][i2], f[k - 1][x1][x2] + t);
                        }
                    }
                }
            }
        }
    }
    return Math.max(0, f[n * 2 - 2][n - 1][n - 1]);
};
```

### Go

> 源码：[741 Cherry Pickup.go](./741%20Cherry%20Pickup.go)

```go
// @desc see:https://leetcode.com/problems/cherry-pickup/description/

func cherryPickup(grid [][]int) int {
	n := len(grid)
	f := make([][][]int, (n<<1)-1)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, n)
		}
	}
	f[0][0][0] = grid[0][0]
	for k := 1; k < (n<<1)-1; k++ {
		for i1 := 0; i1 < n; i1++ {
			for i2 := 0; i2 < n; i2++ {
				f[k][i1][i2] = int(-1e9)
				j1, j2 := k-i1, k-i2
				if j1 < 0 || j1 >= n || j2 < 0 || j2 >= n || grid[i1][j1] == -1 || grid[i2][j2] == -1 {
					continue
				}
				t := grid[i1][j1]
				if i1 != i2 {
					t += grid[i2][j2]
				}
				for x1 := i1 - 1; x1 <= i1; x1++ {
					for x2 := i2 - 1; x2 <= i2; x2++ {
						if x1 >= 0 && x2 >= 0 {
							f[k][i1][i2] = max(f[k][i1][i2], f[k-1][x1][x2]+t)
						}
					}
				}
			}
		}
	}
	return max(0, f[n*2-2][n-1][n-1])
}
```

### Rust

> 源码：[741 Cherry Pickup.rs](./741%20Cherry%20Pickup.rs)

```rust
// @desc see:https://leetcode.com/problems/cherry-pickup/description/

impl Solution {
    pub fn cherry_pickup(grid: Vec<Vec<i32>>) -> i32 {
        let first = grid[0][0];

        if first == -1 {
            return 0;
        }

        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut cache = vec![0; rows * rows];

        cache[0] = first;

        for step in 1..rows + columns - 1 {
            let max_y = step.min(rows - 1);
            let mut connected = false;

            for y_1 in (step.saturating_sub(columns - 1)..=max_y).rev() {
                let x_1 = step - y_1;
                let value_1 = grid[y_1][x_1];

                if value_1 == -1 {
                    for x in &mut cache[rows * y_1 + y_1..=rows * y_1 + max_y] {
                        *x = -1;
                    }
                } else {
                    // y_1 < y_2.

                    for y_2 in (y_1 + 1..=max_y).rev() {
                        let x_2 = step - y_2;
                        let value_2 = grid[y_2][x_2];
                        let mut max_count = -1;

                        if value_2 != -1 {
                            for (prev_y_1, prev_y_2) in [
                                (y_1.wrapping_sub(1), y_2.wrapping_sub(1)),
                                (y_1.wrapping_sub(1), y_2),
                                (y_1, y_2.wrapping_sub(1)),
                                (y_1, y_2),
                            ] {
                                if prev_y_1 < rows && prev_y_2 < rows.min(step) {
                                    max_count = max_count.max(cache[rows * prev_y_1 + prev_y_2]);
                                }
                            }

                            if max_count != -1 {
                                max_count += value_1 + value_2;
                            }
                        }

                        cache[rows * y_1 + y_2] = max_count;
                        connected |= max_count != -1;
                    }

                    // y_1 == y_2.

                    {
                        let mut max_count = -1;

                        for (prev_y_1, prev_y_2) in [
                            (y_1.wrapping_sub(1), y_1.wrapping_sub(1)),
                            (y_1.wrapping_sub(1), y_1),
                            (y_1, y_1),
                        ] {
                            if prev_y_1 < rows && prev_y_2 < rows.min(step) {
                                max_count = max_count.max(cache[rows * prev_y_1 + prev_y_2]);
                            }
                        }

                        if max_count != -1 {
                            max_count += value_1;
                        }

                        cache[rows * y_1 + y_1] = max_count;
                        connected |= max_count != -1;
                    }
                }
            }

            if !connected {
                return 0;
            }
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #741](https://leetcode.cn/problems/cherry-pickup/description/) · [LeetCode #741](https://leetcode.com/problems/cherry-pickup/description/)。
