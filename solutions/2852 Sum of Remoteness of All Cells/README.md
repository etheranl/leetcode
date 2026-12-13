# [2852. 所有单元格的远离程度之和 (Sum of Remoteness of All Cells) 🔒](https://leetcode.cn/problems/sum-of-remoteness-of-all-cells/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-remoteness-of-all-cells/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/) | 源码：[JavaScript](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.js) · [Go](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.go) · [Rust](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.rs)

## 题目描述

<p>给定一个下标从 <strong>0</strong> 开始的大小为 <code>n * n</code> 的矩阵 <code>grid</code>，其中每个单元格的值 <code>grid[i][j]</code> 要么是 <strong>正整数</strong>，要么是表示阻塞单元格的值 <code>-1</code> 。</p>

<p>你可以从一个非阻塞单元格移动到与其共享边的任何非阻塞单元格。</p>

<p>对于任何单元格 <code>(i, j)</code>，我们定义其 <strong>远离程度</strong> <code>R[i][j]</code> 如下：</p>

<ul>
	<li>如果单元格 <code>(i, j)</code> 是 <strong>非阻塞</strong> 单元格，则 <code>R[i][j]</code> 是值 <code>grid[x][y]</code> 的总和，其中 <strong>没有</strong> 从 <strong>非阻塞</strong> 单元格 <code>(x, y)</code> 到单元格 <code>(i, j)</code> 的路径。</li>
	<li>对于阻塞单元格，<code>R[i][j] == 0</code>。</li>
</ul>

<p>返回所有单元格的 <code>R[i][j]</code> 之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/1-new.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 400px; height: 304px;" /></p>

<pre>
<b>输入：</b>grid = [[-1,1,-1],[5,-1,4],[-1,3,-1]]
<b>输出：</b>39
<b>解释：</b>在上面的图片中，有四个矩阵。左上角的矩阵是题目给定矩阵的初始值。被阻塞的单元格是黑色的，其他单元格的值与输入相同。在右上方的网格中，可以看到所有单元格的值也就是 R[i][j] 的值。答案是它们的和。即:0 + 12 + 0 + 8 + 0 + 9 + 0 + 10 + 0 = 39。
在上图左下角的矩阵，计算 R[0][1] (目标单元格为绿色)。我们应该将单元格 (0,1) 无法到达的单元格的值相加。这些单元格在这个矩阵中是黄色的。所以 R[0][1] = 5 + 4 + 3 = 12。
在上图右下角的矩阵，计算 R[1][2] (目标单元格为绿色)。我们应该把单元格 (1,2) 无法到达的单元格的值相加。这些单元格在这个矩阵中是黄色的。所以 R[1][2] = 1 + 5 + 3 = 9。
</pre>

<p><img alt="" src="./images/2.png" style="width: 400px; height: 302px; background: #fff; border-radius: .5rem;" /></p>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>grid = [[-1,3,4],[-1,-1,-1],[3,-1,-1]]
<b>输出：</b>13
<b>解释：</b>在上面的图片中，有四个矩阵。左上角的矩阵是给定矩阵的初始值。被阻塞的单元格是黑色的，其他单元格的值与输入相同。在右上方的网格中，可以看到所有单元格的值也就是 R[i][j] 的值。答案是它们的和。即:3 + 3 + 0 + 0 + 0 + 0 + 7 + 0 + 0 = 13。
在上图左下角的矩阵上，计算 R[0][2] (目标单元格为绿色)。将单元格 (0,2) 无法到达的单元格的值相加。这个单元格在这个矩阵中是黄色的。所以 R[0][2] = 3。
在上图右下角的矩阵上，计算 R[2][0] (目标单元格为绿色)。将单元格 (2,0) 无法到达的单元格的值相加，这些单元格在这个矩阵中是黄色的。所以 R[2][0] = 3 + 4 = 7。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>grid = [[1]]
<b>输出：</b>0
<b>解释：</b>因为除了 (0,0) 没有其他单元格，所以 R[0][0] 等于 0。所以所有单元格的和是 0。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 300</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>6</sup></code> 或&nbsp;<code>grid[i][j] == -1</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 格子的偏远度是矩阵总和减去其所在连通块之和。先统计非阻塞格数 $\textit{cnt}$，再 DFS 每个连通块得到块内和 $s$ 与大小 $t$，该块对答案贡献 $(\textit{cnt}-t)\times s$。

我们先统计矩阵中非阻塞的格子的个数，记为 $\textit{cnt}$，然后从每个非阻塞的格子出发，使用 DFS 计算出每个连通块中格子之和 $s$ 以及格子个数 $t$，那么其它连通块的所有 $(\textit{cnt} - t)$ 个格子都可以累加上 $s$。我们累加所有连通块的结果即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是矩阵的边长。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> A cell's remoteness is the sum of all non-blocked cells outside its component. Count those cells as $\textit{cnt}$, then DFS each component for sum $s$ and size $t$; the component contributes $(\textit{cnt}-t)\times s$.

First, we count the number of non-blocking cells in the matrix, denoted as $\textit{cnt}$. Then, starting from each non-blocking cell, we use DFS to calculate the sum $s$ of the cells in each connected block and the number of cells $t$. Then, all $(\textit{cnt} - t)$ cells in other connected blocks can be added with $s$. We sum up the results of all connected blocks.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["首次扫描统计非阻塞格总数 cnt"]
    A --> B["再次扫描网格寻找未访问的非阻塞格"]
    B --> C["从该格 DFS 遍历整个连通块并置 0 标记"]
    C --> D["求得连通块值和 s 与格子数 t"]
    D --> E["答案累加贡献 (cnt - t) × s"]
    E --> B
    B -->|"扫描结束"| Z(["返回远离程度之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2852 Sum of Remoteness of All Cells.js](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/
 */

function sumRemoteness(grid) {
    const n = grid.length;
    let cnt = 0;
    for (const row of grid){
        for (const x of row){
            if (x > 0) {
                cnt++;
            }
        }
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        let s = grid[i][j];
        let t = 1;
        grid[i][j] = 0;
        for(let k = 0; k < 4; ++k){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < n && y >= 0 && y < n && grid[x][y] > 0) {
                const [ss, tt] = dfs(x, y);
                s += ss;
                t += tt;
            }
        }
        return [
            s,
            t
        ];
    };
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j] > 0) {
                const [s, t] = dfs(i, j);
                ans += (cnt - t) * s;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2852 Sum of Remoteness of All Cells.go](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/

func sumRemoteness(grid [][]int) (ans int64) {
	n := len(grid)
	cnt := 0
	for _, row := range grid {
		for _, x := range row {
			if x > 0 {
				cnt++
			}
		}
	}
	var dfs func(i, j int) (int, int)
	dfs = func(i, j int) (int, int) {
		s, t := grid[i][j], 1
		grid[i][j] = 0
		dirs := [5]int{-1, 0, 1, 0, -1}
		for k := 0; k < 4; k++ {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < n && y >= 0 && y < n && grid[x][y] > 0 {
				ss, tt := dfs(x, y)
				s += ss
				t += tt
			}
		}
		return s, t
	}
	for i := range grid {
		for j := range grid[i] {
			if grid[i][j] > 0 {
				s, t := dfs(i, j)
				ans += int64(cnt-t) * int64(s)
			}
		}
	}
	return
}
```

### Rust

> 源码：[2852 Sum of Remoteness of All Cells.rs](./2852%20Sum%20of%20Remoteness%20of%20All%20Cells.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/

impl Solution {
    pub fn sum_remoteness(mut grid: Vec<Vec<i32>>) -> i64 {
        fn dfs(i: usize, j: usize, grid: &mut [Vec<i32>]) -> (i64, i64) {
            let n = grid.len();
            let mut s = grid[i][j] as i64;
            let mut t = 1i64;
            grid[i][j] = 0;
            let dirs = [-1isize, 0, 1, 0, -1];
            for k in 0..4 {
                let x = i as isize + dirs[k];
                let y = j as isize + dirs[k + 1];
                if x >= 0 && x < n as isize && y >= 0 && y < n as isize {
                    let (x, y) = (x as usize, y as usize);
                    if grid[x][y] > 0 {
                        let (ss, tt) = dfs(x, y, grid);
                        s += ss;
                        t += tt;
                    }
                }
            }
            (s, t)
        }

        let n = grid.len();
        let cnt: i64 = grid
            .iter()
            .flat_map(|row| row.iter())
            .filter(|&&x| x > 0)
            .count() as i64;
        let mut ans = 0i64;
        for i in 0..n {
            for j in 0..n {
                if grid[i][j] > 0 {
                    let (s, t) = dfs(i, j, &mut grid);
                    ans += (cnt - t) * s;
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
- 题目来源：[力扣中文 #2852](https://leetcode.cn/problems/sum-of-remoteness-of-all-cells/description/) · [LeetCode #2852](https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/)。
