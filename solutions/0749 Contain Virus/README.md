# [749. 隔离病毒 (Contain Virus)](https://leetcode.cn/problems/contain-virus/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/contain-virus/description/) · [LeetCode 英文题面](https://leetcode.com/problems/contain-virus/description/) · [源码文件](./749%20Contain%20Virus.js)

## 题目描述

<p>病毒扩散得很快，现在你的任务是尽可能地通过安装防火墙来隔离病毒。</p>

<p>假设世界由&nbsp;<code>m x n</code>&nbsp;的二维矩阵&nbsp;<code>isInfected</code>&nbsp;组成，&nbsp;<code>isInfected[i][j] == 0</code>&nbsp;表示该区域未感染病毒，而 &nbsp;<code>isInfected[i][j] == 1</code>&nbsp;表示该区域已感染病毒。可以在任意 2 个相邻单元之间的共享边界上安装一个防火墙（并且只有一个防火墙）。</p>

<p>每天晚上，病毒会从被感染区域向相邻未感染区域扩散，除非被防火墙隔离。现由于资源有限，每天你只能安装一系列防火墙来隔离其中一个被病毒感染的区域（一个区域或连续的一片区域），且该感染区域对未感染区域的威胁最大且 <strong>保证唯一&nbsp;</strong>。</p>

<p>你需要努力使得最后有部分区域不被病毒感染，如果可以成功，那么返回需要使用的防火墙个数; 如果无法实现，则返回在世界被病毒全部感染时已安装的防火墙个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/virus11-grid.jpg" style="height: 255px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> isInfected = [[0,1,0,0,0,0,0,1],[0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0]]
<strong>输出:</strong> 10
<strong>解释:</strong>一共有两块被病毒感染的区域。
在第一天，添加 5 墙隔离病毒区域的左侧。病毒传播后的状态是:
<img src="./images/virus12edited-grid.jpg" style="height: 261px; width: 500px;" />
第二天，在右侧添加 5 个墙来隔离病毒区域。此时病毒已经被完全控制住了。
<img src="./images/virus13edited-grid.jpg" style="height: 261px; width: 500px;" />
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/virus2-grid.jpg" style="height: 253px; width: 653px;" /></p>

<pre>
<strong>输入:</strong> isInfected = [[1,1,1],[1,0,1],[1,1,1]]
<strong>输出:</strong> 4
<strong>解释:</strong> 虽然只保存了一个小区域，但却有四面墙。
注意，防火墙只建立在两个不同区域的共享边界上。
</pre>

<p><strong>示例&nbsp;3:</strong></p>

<pre>
<strong>输入:</strong> isInfected = [[1,1,1,0,0,0,0,0,0],[1,0,1,0,1,1,1,1,1],[1,1,1,0,0,0,0,0,0]]
<strong>输出:</strong> 13
<strong>解释:</strong> 在隔离右边感染区域后，隔离左边病毒区域只需要 2 个防火墙。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m ==&nbsp;isInfected.length</code></li>
	<li><code>n ==&nbsp;isInfected[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>isInfected[i][j]</code>&nbsp;is either&nbsp;<code>0</code>&nbsp;or&nbsp;<code>1</code></li>
	<li>在整个描述的过程中，总有一个相邻的病毒区域，它将在下一轮 <strong>严格地感染更多未受污染的方块</strong>&nbsp;</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：DFS 暴力模拟

> **思考**
>
> 每夜未隔离的病毒会扩散一圈，我们每晚只能给威胁最大的连通块围墙。网格不大，按回合模拟：找块、选块、封墙、扩散。
>
> 「威胁」指即将感染的未感染格子数，周长则是所需墙数。DFS 收集每块的格子、边界集合与墙数。
>
> 对边界集合最大的块把格子标成已隔离并累加墙数，其余块把边界染成感染，然后进入下一夜，直到没有活跃病毒。

DFS 找到每个病毒区域 `areas[i]`，同时记录每个区域边界节点 `boundaries[i]` 以及周长 `c[i]`。

接着对威胁最大的病毒区域进行隔离，累加所需的防火墙数量。

剩余的病毒区域向外感染一个区域。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each night uncontained virus spreads one step, and we may wall the most threatening region. The grid is small enough to simulate: find regions, wall one, spread.
>
> Threat is the number of distinct uninfected neighbors; the wall cost is the perimeter. DFS records cells, the boundary set, and that perimeter.
>
> Wall the region with the largest boundary (mark cells contained, add its perimeter), infect the other boundaries, and repeat until no active virus remains.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入感染矩阵 isInfected"]) --> A["DFS 搜集各活跃病毒区、未染边界与周长"]
    A --> B{"存在活跃病毒区?"}
    B -->|"否"| C(["返回累计隔离墙数"])
    B -->|"是"| D["选出边界最大区封锁隔离并累加周长"]
    D --> E["其余病毒区向各自边界格子扩散"]
    E --> A
```

## 代码实现 / Implementation

> 源码：[749 Contain Virus.js](./749%20Contain%20Virus.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/contain-virus/description/
 */

/**
 * @param {number[][]} isInfected
 * @return {number}
 */
var containVirus = function(isInfected) {
  const verticalBarriers = new Set();
  const horizontalBarriers = new Set();
  const grid = isInfected;
  const rows = grid.length;
  const cols = grid[0].length;
  const directions = [[-1, 0, -cols, -cols], [1, 0, cols, 0], [0, -1, -1, -1], [0, 1, 1, 0]];
  let target;
  let nextState;
  let maxThreat;
  let threatenedCells;
  let nextVertical;
  let nextHorizontal;
  let verticalWalls;
  let horizontalWalls;
  let startRow;
  let startCol;

  while (true) {
    target = 1;
    nextState = 2;
    maxThreat = 0;
    grid.forEach((row, r) => row.forEach((cell, c) => cell && exploreRegion(r, c)));
    if (maxThreat === 0) return verticalBarriers.size + horizontalBarriers.size;
    target = 2;
    nextState = 0;
    traverseRegion(startRow, startCol);
    verticalWalls.forEach(pos => verticalBarriers.add(pos));
    horizontalWalls.forEach(pos => horizontalBarriers.add(pos));
    nextState = 1;
    threatenedCells = new Set();
    grid.forEach((row, r) => row.forEach((cell, c) => cell && traverseRegion(r, c)));
    threatenedCells.forEach(pos => grid[Math.floor(pos / cols)][pos % cols] = 1);
  }

  function exploreRegion(row, col) {
    threatenedCells = new Set();
    nextVertical = new Set();
    nextHorizontal = new Set();
    traverseRegion(row, col);
    if (threatenedCells.size < maxThreat) return;
    maxThreat = threatenedCells.size;
    verticalWalls = nextVertical;
    horizontalWalls = nextHorizontal;
    startRow = row;
    startCol = col;
  }

  function traverseRegion(row, col) {
    if (grid[row][col] !== target) return;
    grid[row][col] = nextState;
    const position = cols * row + col;
    for (let i = 0; i < 4; i++) {
      const [deltaRow, deltaCol, threatOffset, wallOffset] = directions[i];
      const newRow = row + deltaRow;
      const newCol = col + deltaCol;
      if (newRow < 0 || newRow === rows || newCol < 0 || newCol === cols) continue;
      traverseRegion(newRow, newCol);
      if (grid[newRow][newCol]
        || (deltaRow ? verticalBarriers : horizontalBarriers).has(position + wallOffset)) continue;
      if (nextState) threatenedCells.add(position + threatOffset);
      if (nextState > 1) (deltaRow ? nextVertical : nextHorizontal).add(position + wallOffset);
    }
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #749](https://leetcode.cn/problems/contain-virus/description/) · [LeetCode #749](https://leetcode.com/problems/contain-virus/description/)。
