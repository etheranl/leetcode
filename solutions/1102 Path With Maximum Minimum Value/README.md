# [1102. 得分最高的路径 (Path With Maximum Minimum Value) 🔒](https://leetcode.cn/problems/path-with-maximum-minimum-value/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`二分查找`、`矩阵`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/path-with-maximum-minimum-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-with-maximum-minimum-value/description/) · [源码文件](./1102%20Path%20With%20Maximum%20Minimum%20Value.js)

## 题目描述

<p>给定一个 <code>m x n</code> 的整数矩阵&nbsp;<code>grid</code>，返回从 <code>(0,0)</code> 开始到 <code>(m - 1, n - 1)</code> 在四个基本方向上移动的路径的最大 <strong>分数</strong> 。</p>

<p>一条路径的 <strong>分数</strong> 是该路径上的最小值。</p>

<ul>
	<li>例如，路径 <code>8 → 4 → 5 → 9</code> 的得分为 <code>4</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/maxgrid1.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[5,4,5],[1,2,6],[7,4,6]]
<strong>输出：</strong>4
<strong>解释：</strong>得分最高的路径用黄色突出显示。 
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/maxgrid2.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[2,2,1,2,2,2],[1,2,2,2,1,2]]
<strong>输出：</strong>2</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/maxgrid3.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[3,4,6,3,4],[0,2,1,1,7],[8,8,3,2,7],[3,2,4,9,8],[4,1,2,0,0],[4,6,5,4,3]]
<strong>输出：</strong>3</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>0 &lt;= grid[i][j] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 路径得分是路径上的最小格子值，要求从左上到右下最大化该值。枚举全部路径不可行。
>
> 将格子按值从大到小加入图中，并与已经加入的四邻用并查集合并。当前加入的值即「目前允许的最低分」；一旦起点与终点落入同一连通块，更小的格子尚未出现，无法再提高路径最小值，该值即为答案。

我们先将矩阵的每个元素构建一个三元组 $(v, i, j)$，其中 $v$ 表示元素值，而 $i$ 和 $j$ 分别表示元素在矩阵中的行和列。然后对这些三元组按照元素值从大到小进行排序，存放在列表 $q$ 中。

接下来，我们按顺序从 $q$ 中取出三元组，将其对应的元素值作为路径的分数，并且将该位置标记为已访问。然后我们检查该位置的上下左右四个相邻位置，如果某个相邻位置已经被访问过，那么我们就将该位置与当前位置进行合并。如果发现位置 $(0, 0)$ 和位置 $(m - 1, n - 1)$ 已经被合并，那么我们就可以直接返回当前路径的分数，即为答案。

时间复杂度 $O(mn(\log (mn) + \alpha(mn)))$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Sorting + Union-Find

> **Thinking**
>
> The score of a path is its minimum cell, and we want the maximum such score from the top-left to the bottom-right. Enumerating all paths is not viable.
>
> Insert cells in decreasing value and union each with already-inserted neighbors. The value just inserted is the lowest score allowed so far; the first time the start and end share a component, no smaller cell can raise that minimum, so that value is the answer.

First, we construct a triplet $(v, i, j)$ for each element in the matrix, where $v$ represents the element value, and $i$ and $j$ represent the row and column of the element in the matrix, respectively. Then we sort these triplets in descending order by element value and store them in a list $q$.

Next, we take out the triplets from $q$ in order, use the corresponding element value as the score of the path, and mark the position as visited. Then we check the four adjacent positions (up, down, left, and right) of this position. If an adjacent position has been visited, we merge this position with the current position. If we find that the position $(0, 0)$ and the position $(m - 1, n - 1)$ have been merged, we can directly return the score of the current path as the answer.

The time complexity is $O(mn(\log (mn) + \alpha(mn)))$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["将所有格子打包为 (val, i, j) 并按 val 降序排序"]
    A --> B["初始化并查集与已激活标记 vis"]
    B --> C["依次取出当前最大格 (v, i, j) 并标记激活"]
    C --> D["将四邻中已激活的格子与当前格并查集合并"]
    D --> E{"起点 (0, 0) 与终点 (m - 1, n - 1) 已连通?"}
    E -->|"是"| Z(["返回当前格分值 v"])
    E -->|"否"| C
```

## 代码实现 / Implementation

> 源码：[1102 Path With Maximum Minimum Value.js](./1102%20Path%20With%20Maximum%20Minimum%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-with-maximum-minimum-value/description/
 */

function maximumMinimumPath(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const p = Array(m * n).fill(0).map((_, i)=>i);
    const q = [];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            q.push([
                grid[i][j],
                i,
                j
            ]);
        }
    }
    q.sort((a, b)=>b[0] - a[0]);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const vis = Array(m).fill(0).map(()=>Array(n).fill(false));
    let ans = 0;
    for(let k = 0; find(0) !== find(m * n - 1); ++k){
        const [t, i, j] = q[k];
        ans = t;
        vis[i][j] = true;
        for(let d = 0; d < 4; ++d){
            const [x, y] = [
                i + dirs[d],
                j + dirs[d + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && vis[x][y]) {
                p[find(i * n + j)] = find(x * n + y);
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1102](https://leetcode.cn/problems/path-with-maximum-minimum-value/description/) · [LeetCode #1102](https://leetcode.com/problems/path-with-maximum-minimum-value/description/)。
