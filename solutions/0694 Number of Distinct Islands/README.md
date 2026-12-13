# [694. 不同岛屿的数量 (Number of Distinct Islands) 🔒](https://leetcode.cn/problems/number-of-distinct-islands/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`矩阵`、`排序`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-distinct-islands/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-distinct-islands/description/) · [源码文件](./694%20Number%20of%20Distinct%20Islands.js)

## 题目描述

<p>给定一个非空 01 二维数组表示的网格，一个岛屿由四连通（上、下、左、右四个方向）的 <code>1</code> 组成，你可以认为网格的四周被海水包围。</p>

<p>请你计算这个网格中共有多少个形状不同的岛屿。两个岛屿被认为是相同的，当且仅当一个岛屿可以通过平移变换（不可以旋转、翻转）和另一个岛屿重合。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/distinctisland1-1-grid.jpg" /></p>

<pre>
<strong>输入:</strong> grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]
<b>输出：</b>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> grid = [[1,1,0,1,1],[1,0,0,0,0],[0,0,0,0,1],[1,1,0,1,1]]
<b>输出</b><strong>:</strong> 3</pre>

<p><img src="./images/distinctisland1-2-grid.jpg" /></p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>grid[i][j]</code>&nbsp;仅包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 两座岛相同当且仅当平移后重合，旋转镜像不算。记录相对坐标要对齐起点。
>
> DFS 把前进方向与回溯方向都写入路径串，形状不同则序列不同。哈希集合去重后计数。访问过的陆地改成 $0$。

我们遍历网格中的每个位置 $(i, j)$，如果该位置为 $1$，则以其为起始节点开始进行深度优先搜索，过程中将 $1$ 修改为 $0$，并且将搜索的方向记录下来，等搜索结束后将方向序列加入哈希表中，最后返回哈希表中不同方向序列的数量即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Islands are equal iff a translation matches them; rotation does not count. Absolute coordinates need a common origin.
>
> DFS records both the step direction and the backtrack. Distinct shapes yield distinct strings; a set of those strings is the answer. Mark land as $0$ when visited.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维网格 grid"]) --> A["初始化方向序列集合 paths"]
    A --> B{"遍历每个格子 (i, j)?"}
    B -->|"网格遍历完"| Z(["返回不同岛屿数 paths.size"])
    B -->|"grid[i][j] == 0"| B
    B -->|"grid[i][j] == 1"| C["启动 DFS 将陆地置 0 并记录前进与回溯方向码"]
    C --> D["将完整方向路径串存入集合 paths"]
    D --> B
```

## 代码实现 / Implementation

> 源码：[694 Number of Distinct Islands.js](./694%20Number%20of%20Distinct%20Islands.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-distinct-islands/description/
 */

function numDistinctIslands(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const paths = new Set();
    const path = [];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j, k)=>{
        grid[i][j] = 0;
        path.push(k);
        for(let h = 1; h < 5; ++h){
            const [x, y] = [
                i + dirs[h - 1],
                j + dirs[h]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y]) {
                dfs(x, y, h);
            }
        }
        path.push(k);
    };
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (grid[i][j]) {
                dfs(i, j, 0);
                paths.add(path.join(','));
                path.length = 0;
            }
        }
    }
    return paths.size;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #694](https://leetcode.cn/problems/number-of-distinct-islands/description/) · [LeetCode #694](https://leetcode.com/problems/number-of-distinct-islands/description/)。
