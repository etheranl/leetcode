# [1034. 边界着色 (Coloring A Border)](https://leetcode.cn/problems/coloring-a-border/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/coloring-a-border/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coloring-a-border/description/) · [源码文件](./1034%20Coloring%20A%20Border.js)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的整数矩阵 <code>grid</code> ，表示一个网格。另给你三个整数&nbsp;<code>row</code>、<code>col</code> 和 <code>color</code> 。网格中的每个值表示该位置处的网格块的颜色。</p>

<p>如果两个方块在任意 4 个方向上相邻，则称它们&nbsp;<strong>相邻 </strong>。</p>

<p>如果两个方块具有相同的颜色且相邻，它们则属于同一个 <strong>连通分量</strong> 。</p>

<p><strong>连通分量的边界</strong><strong> </strong>是指连通分量中满足下述条件之一的所有网格块：</p>

<ul>
	<li>在上、下、左、右任意一个方向上与不属于同一连通分量的网格块相邻</li>
	<li>在网格的边界上（第一行/列或最后一行/列）</li>
</ul>

<p>请你使用指定颜色&nbsp;<code>color</code> 为所有包含网格块&nbsp;<code>grid[row][col]</code> 的 <strong>连通分量的边界</strong> 进行着色。</p>

<p>并返回最终的网格&nbsp;<code>grid</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,1],[1,2]], row = 0, col = 0, color = 3
<strong>输出：</strong>[[3,3],[3,2]]</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,2,2],[2,3,2]], row = 0, col = 1, color = 3
<strong>输出：</strong>[[1,3,3],[2,3,3]]</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1],[1,1,1],[1,1,1]], row = 1, col = 1, color = 2
<strong>输出：</strong>[[2,2,2],[2,1,2],[2,2,2]]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j], color &lt;= 1000</code></li>
	<li><code>0 &lt;= row &lt; m</code></li>
	<li><code>0 &lt;= col &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 先找出与 $(\textit{row},\textit{col})$ 同色的连通块，再判断每个格子是否在块的边界上， $m,n\le 50$ 时一次搜索足够。边界格子要么贴着网格外缘，要么有异色邻居。
>
> 深度优先遍历该连通块，对每个格子检查四邻：越界或颜色不同则当前格是边界，改为 $\textit{color}$。访问标记防止重复进入。
>
> 从给定起点出发搜完即完成重着色。

我们从位置 $(\textit{row}, \textit{col})$ 出发，利用 DFS 搜索所有颜色为 $\textit{grid}[\textit{row}][\textit{col}]$ 的网格块，如果该网格块的某个相邻位置的颜色不为 $\textit{grid}[\textit{row}][\textit{col}]$，或者该网格块在网格的边界上，则将该网格块的颜色改为 $\textit{color}$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是网格的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the connected component of $(\textit{row},\textit{col})$ and test which cells lie on its border. $m,n\le 50$ allows one search. A border cell either sits on the grid edge or has a differently colored neighbor.
>
> DFS walks the component. For each cell, an out-of-range or differently colored neighbor means it is a border and is painted $\textit{color}$. A visited grid avoids re-entry.
>
> Starting from the given cell finishes the recoloring.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 grid, row, col, color"]) --> A["记录起始原色 c0 并初始化访问表 vis"]
    A --> B["从 (row, col) 启动 DFS 遍历同色连通块"]
    B --> C["向四邻试探移动"]
    C --> D{"邻居越界或颜色 ≠ c0?"}
    D -->|"是"| E["当前格为边界, 重着色为 color"]
    D -->|"否"| F{"邻居未访问?"}
    F -->|"是"| B
    F -->|"否"| C
    E --> Z(["DFS 结束返回 grid"])
```

## 代码实现 / Implementation

> 源码：[1034 Coloring A Border.js](./1034%20Coloring%20A%20Border.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coloring-a-border/description/
 */

/**
 * @param {number[][]} grid
 * @param {number} row
 * @param {number} col
 * @param {number} color
 * @return {number[][]}
 */
function colorBorder(grid, row, col, color) {
    const m = grid.length;
    const n = grid[0].length;
    const vis = new Array(m).fill(0).map(()=>new Array(n).fill(false));
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j, c)=>{
        vis[i][j] = true;
        for(let k = 0; k < 4; ++k){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < m && y >= 0 && y < n) {
                if (!vis[x][y]) {
                    if (grid[x][y] == c) {
                        dfs(x, y, c);
                    } else {
                        grid[i][j] = color;
                    }
                }
            } else {
                grid[i][j] = color;
            }
        }
    };
    dfs(row, col, grid[row][col]);
    return grid;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1034](https://leetcode.cn/problems/coloring-a-border/description/) · [LeetCode #1034](https://leetcode.com/problems/coloring-a-border/description/)。
