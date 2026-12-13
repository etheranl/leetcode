# [1091. 二进制矩阵中的最短路径 (Shortest Path in Binary Matrix)](https://leetcode.cn/problems/shortest-path-in-binary-matrix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-path-in-binary-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-path-in-binary-matrix/description/) · [源码文件](./1091%20Shortest%20Path%20in%20Binary%20Matrix.js)

## 题目描述

<p>给你一个 <code>n x n</code> 的二进制矩阵 <code>grid</code> 中，返回矩阵中最短 <strong>畅通路径</strong> 的长度。如果不存在这样的路径，返回 <code>-1</code> 。</p>

<p>二进制矩阵中的 畅通路径 是一条从 <strong>左上角</strong> 单元格（即，<code>(0, 0)</code>）到 右下角 单元格（即，<code>(n - 1, n - 1)</code>）的路径，该路径同时满足下述要求：</p>

<ul>
	<li>路径途经的所有单元格的值都是 <code>0</code> 。</li>
	<li>路径中所有相邻的单元格应当在 <strong>8 个方向之一</strong> 上连通（即，相邻两单元之间彼此不同且共享一条边或者一个角）。</li>
</ul>

<p><strong>畅通路径的长度</strong> 是该路径途经的单元格总数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/example1_1.png" style="width: 500px; height: 234px;" />
<pre>
<strong>输入：</strong>grid = [[0,1],[1,0]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/example2_1.png" style="height: 216px; width: 500px;" />
<pre>
<strong>输入：</strong>grid = [[0,0,0],[1,1,0],[1,1,0]]
<strong>输出：</strong>4
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1,0,0],[1,1,0],[1,1,0]]
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 八连通最短路，边权均为 $1$，广度优先按层即得最少步数。 $n\le 100$，网格可以当访问标记。起点若为 $1$ 则无路。
>
> 把 $(0,0)$ 入队并改为 $1$，每层扩展八邻域中仍为 $0$ 的格子。到达 $(n-1,n-1)$ 时当前层号即为答案。
>
> 队列空仍未到达则返回 $-1$。

根据题目描述，一条畅通路径是从左上角单元格 $(0, 0)$ 到右下角单元格 $(n - 1, n - 1)$ 的路径，且路径上所有单元格的值都是 $0$。

因此，如果左上角单元格 $(0, 0)$ 的值为 $1$，则不存在满足要求的路径，直接返回 $-1$。

否则，我们创建一个队列 $q$，将左上角单元格 $(0, 0)$ 加入队列，并且将其标记为已访问，即把 $\textit{grid}[0][0]$ 的值置为 $1$，然后开始广度优先搜索。

在每一轮搜索中，我们每次取出队首节点 $(i, j)$，如果 $(i, j)$ 为右下角单元格 $(n - 1, n - 1)$，则路径长度为当前的搜索轮数，直接返回。否则，我们将当前节点的所有未被访问过的相邻节点加入队列，并且将它们标记为已访问。每一轮搜索结束后，我们将搜索轮数增加 $1$。然后继续执行上述过程，直到队列为空或者找到目标节点。

如果在搜索结束后，我们仍然没有到达右下角的节点，那么说明右下角的节点不可达，返回 $-1$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是给定的二进制矩阵的边长。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The eight-connected path has unit weights, so BFS by layer is the shortest length. $n\le 100$ lets us mark visited cells in the grid. A blocked origin has no path.
>
> Enqueue $(0,0)$ and mark it $1$. Each layer expands the eight neighbors that are still $0$. Reaching $(n-1,n-1)$ yields the current layer index.
>
> If the queue empties first, the answer is $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A{"起点 (0, 0) 为 1?"}
    A -->|"是"| B(["无法通行，返回 -1"])
    A -->|"否"| C["(0, 0) 入队并置 1 标记已访，步数 ans = 1"]
    C --> D["按层出队遍历当前层坐标 (i, j)"]
    D --> E{"到达终点 (n - 1, n - 1)?"}
    E -->|"是"| F(["返回当前层步数 ans"])
    E -->|"否"| G["将八邻域中值为 0 的格子置 1 并入下一层队"]
    G -->|"本层结束 ans 加 1"| D
    D -->|"队列为空"| Z(["不可达，返回 -1"])
```

## 代码实现 / Implementation

> 源码：[1091 Shortest Path in Binary Matrix.js](./1091%20Shortest%20Path%20in%20Binary%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-path-in-binary-matrix/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function shortestPathBinaryMatrix(grid) {
    if (grid[0][0]) {
        return -1;
    }
    const max = grid.length - 1;
    grid[0][0] = 1;
    let q = [
        [
            0,
            0
        ]
    ];
    for(let ans = 1; q.length > 0; ++ans){
        const nq = [];
        for (const [i, j] of q){
            if (i === max && j === max) {
                return ans;
            }
            for(let x = i - 1; x <= i + 1; ++x){
                for(let y = j - 1; y <= j + 1; ++y){
                    if (grid[x]?.[y] === 0) {
                        grid[x][y] = 1;
                        nq.push([
                            x,
                            y
                        ]);
                    }
                }
            }
        }
        q = nq;
    }
    return -1;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1091](https://leetcode.cn/problems/shortest-path-in-binary-matrix/description/) · [LeetCode #1091](https://leetcode.com/problems/shortest-path-in-binary-matrix/description/)。
