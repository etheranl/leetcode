# [1219. 黄金矿工 (Path with Maximum Gold)](https://leetcode.cn/problems/path-with-maximum-gold/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/path-with-maximum-gold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-with-maximum-gold/description/) | 源码：[JavaScript](./1219%20Path%20with%20Maximum%20Gold.js) · [Go](./1219%20Path%20with%20Maximum%20Gold.go) · [Rust](./1219%20Path%20with%20Maximum%20Gold.rs)

## 题目描述

<p>你要开发一座金矿，地质勘测学家已经探明了这座金矿中的资源分布，并用大小为&nbsp;<code>m * n</code> 的网格 <code>grid</code> 进行了标注。每个单元格中的整数就表示这一单元格中的黄金数量；如果该单元格是空的，那么就是 <code>0</code>。</p>

<p>为了使收益最大化，矿工需要按以下规则来开采黄金：</p>

<ul>
	<li>每当矿工进入一个单元，就会收集该单元格中的所有黄金。</li>
	<li>矿工每次可以从当前位置向上下左右四个方向走。</li>
	<li>每个单元格只能被开采（进入）一次。</li>
	<li><strong>不得开采</strong>（进入）黄金数目为 <code>0</code> 的单元格。</li>
	<li>矿工可以从网格中 <strong>任意一个</strong> 有黄金的单元格出发或者是停止。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>grid = [[0,6,0],[5,8,7],[0,9,0]]
<strong>输出：</strong>24
<strong>解释：</strong>
[[0,6,0],
 [5,8,7],
 [0,9,0]]
一种收集最多黄金的路线是：9 -&gt; 8 -&gt; 7。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>grid = [[1,0,7],[2,0,6],[3,4,5],[0,3,0],[9,0,20]]
<strong>输出：</strong>28
<strong>解释：</strong>
[[1,0,7],
 [2,0,6],
 [3,4,5],
 [0,3,0],
 [9,0,20]]
一种收集最多黄金的路线是：1 -&gt; 2 -&gt; 3 -&gt; 4 -&gt; 5 -&gt; 6 -&gt; 7。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length,&nbsp;grid[i].length &lt;= 15</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 100</code></li>
	<li>最多 <strong>25 </strong>个单元格中有黄金。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 网格至多 $15\times 15$，含金格子不超过 $25$，穷举所有不重复路径可行。路径不能回头，且须从任意含金格出发取最大和。
>
> DFS 进入格子时把金币置零表示占用，向四邻递归并累加，回溯时恢复。从每个格子启动一次，取全局最大。现场修改兼作访问标记，避免额外集合。

我们可以枚举每个格子作为起点，然后从起点开始进行深度优先搜索。在搜索的过程中，每遇到一个非零的格子，就将其变成零，并继续搜索。当无法继续搜索时，计算当前的路径的黄金总数，然后将当前的格子变回非零的格子，从而进行回溯。

时间复杂度 $O(mn 3^k)$，空间复杂度 $O(mn)$。其中 $k$ 是每条路径的最大长度。由于每个格子最多只能被访问一次，因此时间复杂度不会超过 $O(mn 3^k)$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The grid is at most $15\times 15$ with at most $25$ gold cells, so all simple paths are enumerable. Paths cannot revisit a cell; we may start at any gold cell and want the maximum sum.
>
> DFS zeros a cell on entry to mark it used, recurses to four neighbors, then restores on backtrack. Starting from every cell and taking the global maximum uses the grid itself as the visited mark.

We can enumerate each cell as the starting point, and then start a depth-first search from the starting point. During the search process, whenever we encounter a non-zero cell, we turn it into zero and continue the search. When we can no longer continue the search, we calculate the total amount of gold in the current path, then turn the current cell back into a non-zero cell, thus performing backtracking.

The time complexity is $O(mn 3^k)$, and the space complexity is $O(mn)$, where $k$ is the maximum length of each path. Since each cell can only be visited once at most, the time complexity will not exceed $O(mn 3^k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矿区网格 grid"]) --> A["枚举每个含金格子作为 DFS 起点"]
    A --> B{"当前格越界或含金为 0?"}
    B -->|"是"| C["返回当前路径收益 0"]
    B -->|"否"| D["暂存金币 v 并置零作为占用标记"]
    D --> E["向四邻递归取最大收益并回溯恢复原值"]
    E --> F["用起点的总收益更新全局最大值"]
    F --> Z(["返回最大可采集黄金总量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1219 Path with Maximum Gold.js](./1219%20Path%20with%20Maximum%20Gold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-with-maximum-gold/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var getMaximumGold = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dfs = (i, j) => {
        if (i < 0 || i >= m || j < 0 || j >= n || !grid[i][j]) {
            return 0;
        }
        const v = grid[i][j];
        grid[i][j] = 0;
        let ans = v + Math.max(dfs(i - 1, j), dfs(i + 1, j), dfs(i, j - 1), dfs(i, j + 1));
        grid[i][j] = v;
        return ans;
    };
    let ans = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            ans = Math.max(ans, dfs(i, j));
        }
    }
    return ans;
};
```

### Go

> 源码：[1219 Path with Maximum Gold.go](./1219%20Path%20with%20Maximum%20Gold.go)

```go
// @desc see:https://leetcode.com/problems/path-with-maximum-gold/description/

func getMaximumGold(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 0 || i >= m || j < 0 || j >= n || grid[i][j] == 0 {
			return 0
		}
		v := grid[i][j]
		grid[i][j] = 0
		ans := 0
		dirs := []int{-1, 0, 1, 0, -1}
		for k := 0; k < 4; k++ {
			ans = max(ans, v+dfs(i+dirs[k], j+dirs[k+1]))
		}
		grid[i][j] = v
		return ans
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			ans = max(ans, dfs(i, j))
		}
	}
	return
}
```

### Rust

> 源码：[1219 Path with Maximum Gold.rs](./1219%20Path%20with%20Maximum%20Gold.rs)

```rust
// @desc see:https://leetcode.com/problems/path-with-maximum-gold/description/

use std::mem;

impl Solution {
    fn helper(grid: &mut [Vec<i32>], y: usize, x: usize, mut gold: u32, result: &mut u32) {
        if let Some(value) = grid
            .get_mut(y)
            .and_then(|row| row.get_mut(x))
            .filter(|value| **value != 0)
        {
            let saved_value = mem::replace(value, 0);

            gold += saved_value.cast_unsigned();

            Self::helper(grid, y.wrapping_sub(1), x, gold, result);
            Self::helper(grid, y, x.wrapping_sub(1), gold, result);
            Self::helper(grid, y, x + 1, gold, result);
            Self::helper(grid, y + 1, x, gold, result);

            grid[y][x] = saved_value;
        } else {
            *result = (*result).max(gold);
        }
    }

    pub fn get_maximum_gold(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let mut result = 0;

        for y in 0..rows {
            for x in 0..columns {
                Self::helper(&mut grid, y, x, 0, &mut result);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1219](https://leetcode.cn/problems/path-with-maximum-gold/description/) · [LeetCode #1219](https://leetcode.com/problems/path-with-maximum-gold/description/)。
