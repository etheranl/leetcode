# [1591. 奇怪的打印机 II (Strange Printer II)](https://leetcode.cn/problems/strange-printer-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`有向无环图`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/strange-printer-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strange-printer-ii/description/) · [源码文件](./1591%20Strange%20Printer%20II.js)

## 题目描述

<p>给你一个奇怪的打印机，它有如下两个特殊的打印规则：</p>

<ul>
	<li>每一次操作时，打印机会用同一种颜色打印一个矩形的形状，每次打印会覆盖矩形对应格子里原本的颜色。</li>
	<li>一旦矩形根据上面的规则使用了一种颜色，那么 <strong>相同的颜色不能再被使用&nbsp;</strong>。</li>
</ul>

<p>给你一个初始没有颜色的&nbsp;<code>m x n</code>&nbsp;的矩形&nbsp;<code>targetGrid</code>&nbsp;，其中&nbsp;<code>targetGrid[row][col]</code>&nbsp;是位置&nbsp;<code>(row, col)</code>&nbsp;的颜色。</p>

<p>如果你能按照上述规则打印出矩形<em>&nbsp;</em><code>targetGrid</code>&nbsp;，请你返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_1_1929.png" style="height: 138px; width: 483px;"></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1,1],[1,2,2,1],[1,2,2,1],[1,1,1,1]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_2_1929.png" style="height: 290px; width: 483px;"></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1,1],[1,1,3,3],[1,1,3,4],[5,5,1,4]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>targetGrid = [[1,2,1],[2,1,2],[1,2,1]]
<strong>输出：</strong>false
<strong>解释：</strong>没有办法得到 targetGrid ，因为每一轮操作使用的颜色互不相同。</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>targetGrid = [[1,1,1],[3,1,3]]
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == targetGrid.length</code></li>
	<li><code>n == targetGrid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 60</code></li>
	<li><code>1 &lt;= targetGrid[row][col] &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次用一种新颜色打印一个矩形，且该颜色不能再用。要判断给定网格是否可由这种过程得到。同一颜色必须落在其最小包围矩形内，且该矩形里后打印的颜色会覆盖它。
>
> 对每种颜色求出行、列范围；范围内若出现其它颜色 $c'$，则 $c'$ 必须晚于 $c$ 打印，于是连一条 $c\to c'$ 的约束边。约束图无环当且仅当存在合法打印顺序，可用拓扑排序判定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each print lays down a fresh color as a rectangle that cannot be reused. The same color must occupy its bounding box, and later colors overwrite cells inside that box.
>
> For every color take the min/max row and column. Any other color $c'$ inside that rectangle must have been printed later, so we add an edge $c\to c'$. The instance is printable iff this constraint graph is acyclic, which a topological sort decides.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色网格 targetGrid"]) --> A["扫描网格确定每种颜色的最小包围矩形边界"]
    A --> B["遍历颜色 c 的包围矩形，若含异色 c' 则连边 c → c'"]
    B --> C["统计各颜色入度，将入度为 0 的颜色入队"]
    C --> D["BFS 拓扑排序，弹出节点并扣减邻接颜色入度"]
    D --> E{"所有出现过的颜色均成功出队（无环）?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["存在打印顺序冲突，返回 false"])
```

## 代码实现 / Implementation

> 源码：[1591 Strange Printer II.js](./1591%20Strange%20Printer%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strange-printer-ii/description/
 */

/**
 * @param {number[][]} targetGrid
 * @return {boolean}
 */
var isPrintable = function(targetGrid) {
  const rows = targetGrid.length;
  const cols = targetGrid[0].length;
  const colorBounds = new Map();

  for (let color = 1; color <= 60; color++) {
    let minRow = rows;
    let maxRow = -1;
    let minCol = cols;
    let maxCol = -1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (targetGrid[r][c] === color) {
          minRow = Math.min(minRow, r);
          maxRow = Math.max(maxRow, r);
          minCol = Math.min(minCol, c);
          maxCol = Math.max(maxCol, c);
        }
      }
    }
    if (maxRow >= 0) {
      colorBounds.set(color, [minRow, maxRow, minCol, maxCol]);
    }
  }

  const dependencies = new Map();
  for (const [color, [minRow, maxRow, minCol, maxCol]] of colorBounds) {
    const deps = new Set();
    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        if (targetGrid[r][c] !== color) {
          deps.add(targetGrid[r][c]);
        }
      }
    }
    dependencies.set(color, deps);
  }

  const visited = new Set();
  const recStack = new Set();

  function hasCycle(color) {
    if (recStack.has(color)) return true;
    if (visited.has(color)) return false;

    visited.add(color);
    recStack.add(color);

    for (const dep of dependencies.get(color) || []) {
      if (hasCycle(dep)) return true;
    }

    recStack.delete(color);
    return false;
  }

  for (const color of colorBounds.keys()) {
    if (hasCycle(color)) return false;
  }

  return true;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1591](https://leetcode.cn/problems/strange-printer-ii/description/) · [LeetCode #1591](https://leetcode.com/problems/strange-printer-ii/description/)。
