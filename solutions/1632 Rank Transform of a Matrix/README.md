# [1632. 矩阵转换后的排名 (Rank Transform of a Matrix)](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`拓扑排序`、`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rank-transform-of-a-matrix/description/) · [源码文件](./1632%20Rank%20Transform%20of%20a%20Matrix.js)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵 <code>matrix</code>&nbsp;，请你返回一个新的矩阵<em>&nbsp;</em><code>answer</code>&nbsp;，其中<em>&nbsp;</em><code>answer[row][col]</code>&nbsp;是&nbsp;<code>matrix[row][col]</code>&nbsp;的排名。</p>

<p>每个元素的&nbsp;<b>排名</b>&nbsp;是一个整数，表示这个元素相对于其他元素的大小关系，它按照如下规则计算：</p>

<ul>
	<li>排名是从 1 开始的一个整数。</li>
	<li>如果两个元素&nbsp;<code>p</code> 和&nbsp;<code>q</code>&nbsp;在 <strong>同一行</strong>&nbsp;或者 <strong>同一列</strong>&nbsp;，那么：
	<ul>
		<li>如果&nbsp;<code>p &lt; q</code> ，那么&nbsp;<code>rank(p) &lt; rank(q)</code></li>
		<li>如果&nbsp;<code>p == q</code>&nbsp;，那么&nbsp;<code>rank(p) == rank(q)</code></li>
		<li>如果&nbsp;<code>p &gt; q</code>&nbsp;，那么&nbsp;<code>rank(p) &gt; rank(q)</code></li>
	</ul>
	</li>
	<li><b>排名</b>&nbsp;需要越 <strong>小</strong>&nbsp;越好。</li>
</ul>

<p>题目保证按照上面规则&nbsp;<code>answer</code>&nbsp;数组是唯一的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/rank1.jpg" style="width: 442px; height: 162px;" />
<pre>
<b>输入：</b>matrix = [[1,2],[3,4]]
<b>输出：</b>[[1,2],[2,3]]
<strong>解释：</strong>
matrix[0][0] 的排名为 1 ，因为它是所在行和列的最小整数。
matrix[0][1] 的排名为 2 ，因为 matrix[0][1] &gt; matrix[0][0] 且 matrix[0][0] 的排名为 1 。
matrix[1][0] 的排名为 2 ，因为 matrix[1][0] &gt; matrix[0][0] 且 matrix[0][0] 的排名为 1 。
matrix[1][1] 的排名为 3 ，因为 matrix[1][1] &gt; matrix[0][1]， matrix[1][1] &gt; matrix[1][0] 且 matrix[0][1] 和 matrix[1][0] 的排名都为 2 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/rank2.jpg" style="width: 442px; height: 162px;" />
<pre>
<b>输入：</b>matrix = [[7,7],[7,7]]
<b>输出：</b>[[1,1],[1,1]]
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/rank3.jpg" style="width: 601px; height: 322px;" />
<pre>
<b>输入：</b>matrix = [[20,-21,14],[-19,4,19],[22,-47,24],[-19,4,19]]
<b>输出：</b>[[4,2,3],[1,3,4],[5,1,6],[1,3,4]]
</pre>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>-10<sup>9</sup> &lt;= matrix[row][col] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 秩由同行同列中更小的值决定，相同值还必须同秩。若无重复，按值从小到大扫描、取所在行与列已有最大秩加一即可； $m,n \le 500$ 且存在重复时，同值可能通过「同行/同列」连锁。
>
> 把同一数值的格子按行、列并查（列编号平移 $m$），每个连通块共享「块内行、列最大秩加一」。
>
> 按值排序处理，用行、列最大秩数组更新答案后重置并查集，以免不同数值互相粘连。

我们先考虑简化情形：没有相同的元素。那么显然最小的元素的秩为 $1$，第二小的元素则要考虑是否和最小元素同行或同列。于是得到贪心解法：从小到大遍历元素，并维护每行、每列的最大秩，该元素的秩即为同行、同列的最大秩加 $1$。见题目：[2371. 最小化网格中的最大值](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2371.Minimize%20Maximum%20Value%20in%20a%20Grid/README.md)。

存在相同元素时则较为复杂，假设两个相同元素同行（或同列），那么就要考虑到两个元素分别对应的行（或列）的最大秩。同时还可能出现联动，比如元素 `a` 和 `b` 同行，`b` 和 `c` 同列，那么要同时考虑这三个元素。

这种联动容易想到并查集，于是我们用并查集将元素分为几个连通块，对于每个连通块，里面所有元素对应的行或列的最大秩加 $1$，即为该连通块内所有元素的秩。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A rank is one more than the largest rank already used in its row or column, and equal values must share a rank. Without ties, scan values in order. With ties and $m,n \le 500$, equal cells can chain through shared rows or columns.
>
> Union those cells by row and by column (shift column ids by $m$); each component gets one plus the max row/column rank inside it.
>
> Process values in sorted order, write ranks, then reset the disjoint-set so later values do not stick to earlier ones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 matrix"]) --> A["按数值升序收集坐标并初始化行列最大秩"]
    A --> B["取出同一数值的全部格子"]
    B --> C["用并查集把同值格的行 r 与列 c+m 合并"]
    C --> D["每个连通块取块内已有行列最大秩加 1"]
    D --> E["写入结果矩阵并更新对应行与列的最大秩"]
    E --> F{"所有数值分组处理完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回秩矩阵 result"])
```

## 代码实现 / Implementation

> 源码：[1632 Rank Transform of a Matrix.js](./1632%20Rank%20Transform%20of%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rank-transform-of-a-matrix/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var matrixRankTransform = function(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = Array.from({ length: rows }, () => new Array(cols).fill(0));
  const parent = new Array(rows * cols).fill(-1);
  const elements = [];

  for (let row = 0; row < rows; row++) {
    const valueToCoords = new Map();
    for (let col = 0; col < cols; col++) {
      const value = matrix[row][col];
      if (!valueToCoords.has(value)) valueToCoords.set(value, []);
      valueToCoords.get(value).push([row, col]);
    }
    for (const coords of valueToCoords.values()) {
      for (let i = 1; i < coords.length; i++) {
        const [r1, c1] = coords[0];
        const [r2, c2] = coords[i];
        union(r1 * cols + c1, r2 * cols + c2);
      }
    }
  }

  for (let col = 0; col < cols; col++) {
    const valueToCoords = new Map();
    for (let row = 0; row < rows; row++) {
      const value = matrix[row][col];
      if (!valueToCoords.has(value)) valueToCoords.set(value, []);
      valueToCoords.get(value).push([row, col]);
    }
    for (const coords of valueToCoords.values()) {
      for (let i = 1; i < coords.length; i++) {
        const [r1, c1] = coords[0];
        const [r2, c2] = coords[i];
        union(r1 * cols + c1, r2 * cols + c2);
      }
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      elements.push([matrix[row][col], row, col]);
    }
  }
  elements.sort((a, b) => a[0] - b[0]);

  const rowMaxRank = new Array(rows).fill(0);
  const colMaxRank = new Array(cols).fill(0);
  const groups = new Map();

  for (let i = 0; i < elements.length; i++) {
    const [value, row, col] = elements[i];
    const root = find(row * cols + col);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push([row, col]);
  }

  let i = 0;
  while (i < elements.length) {
    const value = elements[i][0];
    const currentGroups = new Map();
    while (i < elements.length && elements[i][0] === value) {
      const [, row, col] = elements[i];
      const root = find(row * cols + col);
      if (!currentGroups.has(root)) currentGroups.set(root, []);
      currentGroups.get(root).push([row, col]);
      i++;
    }

    for (const [root, coords] of currentGroups) {
      let maxRank = 0;
      for (const [row, col] of coords) {
        maxRank = Math.max(maxRank, rowMaxRank[row], colMaxRank[col]);
      }
      const rank = maxRank + 1;
      for (const [row, col] of coords) {
        result[row][col] = rank;
        rowMaxRank[row] = rank;
        colMaxRank[col] = rank;
      }
    }
  }

  return result;

  function find(x) {
    if (parent[x] < 0) return x;
    return parent[x] = find(parent[x]);
  }

  function union(x, y) {
    const px = find(x);
    const py = find(y);

    if (px !== py) {
      if (parent[px] < parent[py]) {
        parent[px] += parent[py];
        parent[py] = px;
      } else {
        parent[py] += parent[px];
        parent[px] = py;
      }
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1632](https://leetcode.cn/problems/rank-transform-of-a-matrix/description/) · [LeetCode #1632](https://leetcode.com/problems/rank-transform-of-a-matrix/description/)。
