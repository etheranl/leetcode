# [417. 太平洋大西洋水流问题 (Pacific Atlantic Water Flow)](https://leetcode.cn/problems/pacific-atlantic-water-flow/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/pacific-atlantic-water-flow/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pacific-atlantic-water-flow/description/) · [源码文件](./417%20Pacific%20Atlantic%20Water%20Flow.js)

## 题目描述

<p>有一个 <code>m × n</code> 的矩形岛屿，与 <strong>太平洋</strong> 和 <strong>大西洋</strong> 相邻。&nbsp;<strong>“太平洋”&nbsp;</strong>处于大陆的左边界和上边界，而 <strong>“大西洋”</strong> 处于大陆的右边界和下边界。</p>

<p>这个岛被分割成一个由若干方形单元格组成的网格。给定一个 <code>m x n</code> 的整数矩阵&nbsp;<code>heights</code>&nbsp;，&nbsp;<code>heights[r][c]</code>&nbsp;表示坐标 <code>(r, c)</code> 上单元格 <strong>高于海平面的高度</strong> 。</p>

<p>岛上雨水较多，如果相邻单元格的高度 <strong>小于或等于</strong> 当前单元格的高度，雨水可以直接向北、南、东、西流向相邻单元格。水可以从海洋附近的任何单元格流入海洋。</p>

<p>返回网格坐标 <code>result</code>&nbsp;的 <strong>2D 列表</strong> ，其中&nbsp;<code>result[i] = [r<sub>i</sub>, c<sub>i</sub>]</code>&nbsp;表示雨水从单元格 <code>(ri, ci)</code> 流动 <strong>既可流向太平洋也可流向大西洋</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/waterflow-grid.jpg" /></p>

<pre>
<strong>输入:</strong> heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
<strong>输出:</strong> [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> heights = [[2,1],[1,2]]
<strong>输出:</strong> [[0,0],[0,1],[1,0],[1,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == heights.length</code></li>
	<li><code>n == heights[r].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>0 &lt;= heights[r][c] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 从每个格子沿下降路径流向海洋，同一格子会被反复搜索。 $m,n\le 200$，正向搜索重复过多。
>
> 水往低处流的逆过程，是从海洋向「高度不低于当前」的格子爬。从太平洋、大西洋的边界分别 BFS，两份访问集合的交即为答案。
>
> 逆流时邻格高度需 $\ge$ 当前高度；从边界出发保证到达的格子一定能流回对应海洋。

我们可以从太平洋和大西洋的边界出发，分别进行广度优先搜索（BFS），找到所有能够流向太平洋和大西洋的单元格。最后，我们取两个结果的交集，即为既能流向太平洋又能流向大西洋的单元格。

具体地，我们定义一个队列 $q_1$ 来存储所有与太平洋相邻的单元格，并定义一个布尔矩阵 $\textit{vis}_1$ 来记录哪些单元格能够流向太平洋。类似地，我们定义队列 $q_2$ 和布尔矩阵 $\textit{vis}_2$ 来处理大西洋。初始时，我们将所有与太平洋相邻的单元格加入队列 $q_1$，并将它们在 $\textit{vis}_1$ 中标记为已访问。同样地，将所有与大西洋相邻的单元格加入队列 $q_2$，并在 $\textit{vis}_2$ 中标记为已访问。

然后，我们分别对 $q_1$ 和 $q_2$ 进行 BFS。在每次 BFS 中，我们从队列中取出一个单元格 $(x, y)$，并检查它的四个相邻单元格 $(nx, ny)$。如果相邻单元格在矩阵范围内，且未被访问过，并且其高度不小于当前单元格的高度（即水可以流向该单元格），我们将其加入队列并标记为已访问。

最后，我们遍历整个矩阵，找出同时在 $\textit{vis}_1$ 和 $\textit{vis}_2$ 中被标记为已访问的单元格，这些单元格即为答案。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Walking downhill from every cell toward an ocean revisits the same cells. With $m,n\le 200$ that duplication is costly.
>
> The reverse of flowing down is climbing to a neighbor that is at least as high. BFS from the Pacific border and from the Atlantic border; the intersection can reach both oceans.
>
> A neighbor is admissible only when $\textit{heights}[nx][ny]\ge \textit{heights}[x][y]$. Starting at a border guarantees a path back to that ocean.

We can start from the boundaries of the Pacific and Atlantic oceans and perform breadth-first search (BFS) respectively to find all cells that can flow to the Pacific and Atlantic oceans. Finally, we take the intersection of the two results, which represents cells that can flow to both the Pacific and Atlantic oceans.

Specifically, we define a queue $q_1$ to store all cells adjacent to the Pacific ocean, and define a boolean matrix $\textit{vis}_1$ to record which cells can flow to the Pacific ocean. Similarly, we define queue $q_2$ and boolean matrix $\textit{vis}_2$ to handle the Atlantic ocean. Initially, we add all cells adjacent to the Pacific ocean to queue $q_1$ and mark them as visited in $\textit{vis}_1$. Similarly, we add all cells adjacent to the Atlantic ocean to queue $q_2$ and mark them as visited in $\textit{vis}_2$.

Then, we perform BFS on $q_1$ and $q_2$ respectively. In each BFS, we dequeue a cell $(x, y)$ from the queue and check its four adjacent cells $(nx, ny)$. If an adjacent cell is within the matrix bounds, has not been visited, and its height is not less than the current cell's height (i.e., water can flow to that cell), we add it to the queue and mark it as visited.

Finally, we traverse the entire matrix to find cells that are marked as visited in both $\textit{vis}_1$ and $\textit{vis}_2$. These cells are our answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入海拔矩阵 heights"]) --> A["收集太平洋上左边界与大西洋下右边界起点"]
    A --> B["分别从两洋边界启动逆流 BFS"]
    B --> C["仅向高度 ≥ 当前格且未访问的邻格扩展"]
    C --> D["分别得到可达集合 P 与 A"]
    D --> E["遍历所有网格筛选同时属于 P 和 A 的坐标"]
    E --> Z(["返回双洋交集坐标列表"])
```

## 代码实现 / Implementation

> 源码：[417 Pacific Atlantic Water Flow.js](./417%20Pacific%20Atlantic%20Water%20Flow.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pacific-atlantic-water-flow/description/
 */

/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function (heights) {
  const m = heights.length, n = heights[0].length;
  const flood = (starts) => {
    const seen = Array.from({ length: m }, () => new Array(n).fill(false));
    const stack = [];
    for (const [r, c] of starts) {
      if (seen[r][c]) continue;
      seen[r][c] = true;
      stack.push([r, c]);
    }
    while (stack.length) {
      const [r, c] = stack.pop();
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc] || heights[nr][nc] < heights[r][c]) continue;
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
    return seen;
  };
  const pacificStarts = [], atlanticStarts = [];
  for (let r = 0; r < m; r++) {
    pacificStarts.push([r, 0]);
    atlanticStarts.push([r, n - 1]);
  }
  for (let c = 0; c < n; c++) {
    pacificStarts.push([0, c]);
    atlanticStarts.push([m - 1, c]);
  }
  const pacific = flood(pacificStarts), atlantic = flood(atlanticStarts), result = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (pacific[r][c] && atlantic[r][c]) result.push([r, c]);
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #417](https://leetcode.cn/problems/pacific-atlantic-water-flow/description/) · [LeetCode #417](https://leetcode.com/problems/pacific-atlantic-water-flow/description/)。
