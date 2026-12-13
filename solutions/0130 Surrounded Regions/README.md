# [130. 被围绕的区域 (Surrounded Regions)](https://leetcode.cn/problems/surrounded-regions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/surrounded-regions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/surrounded-regions/description/) · [源码文件](./130%20Surrounded%20Regions.js)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>board</code> ，由若干字符 <code>'X'</code> 和 <code>'O'</code>&nbsp;组成，<strong>捕获</strong> 所有 <strong>被围绕的区域</strong>：</p>

<ul>
	<li><strong>连接：</strong>一个单元格与水平或垂直方向上相邻的单元格连接。</li>
	<li><strong>区域：连接所有&nbsp;</strong><code>'O'</code>&nbsp;的单元格来形成一个区域。</li>
	<li><strong>围绕：</strong>如果一个区域中的所有 <code>'O'</code> 单元格都不在棋盘的边缘，则该区域被包围。这样的区域 <strong>完全</strong> 被 <code>'X'</code> 单元格包围。</li>
</ul>

<p>通过 <strong>原地</strong>&nbsp;将输入矩阵中的所有 <code>'O'</code>&nbsp;替换为 <code>'X'</code> 来 <strong>捕获被围绕的区域</strong>。你不需要返回任何值。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">board = [['X','X','X','X'],['X','O','O','X'],['X','X','O','X'],['X','O','X','X']]</span></p>

<p><b>输出：</b><span class="example-io">[['X','X','X','X'],['X','X','X','X'],['X','X','X','X'],['X','O','X','X']]</span></p>

<p><strong>解释：</strong></p>
<img alt="" src="./images/1718167191-XNjUTG-image.png" style="width: 367px; height: 158px;" />
<p>在上图中，底部的区域没有被捕获，因为它在 board 的边缘并且不能被围绕。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">board = [['X']]</span></p>

<p><strong>输出：</strong><span class="example-io">[['X']]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>board[i][j]</code> 为 <code>'X'</code> 或 <code>'O'</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 被包围的 `'O'` 要改成 `'X'`，与边界连通的 `'O'` 必须保留。 $m,n\le 200$。从内部出发判断「是否被围住」要处理整片连通块，且边界情况容易漏。
>
> 与其找被围住的，不如标记与边界相连的：从四条边上的 `'O'` 做 DFS，能走到的都先改成占位，其余 `'O'` 一律变成 `'X'`，占位再改回 `'O'`。

我们可以从矩阵的边界开始，将矩阵边界上的每个 `O` 作为起始点，开始进行深度优先搜索。将搜索到的 `O` 全部替换成 `.`。

然后我们再遍历这个矩阵，对于每个位置：

- 如果是 `.`，则替换成 `O`；
- 否则如果是 `O`，则替换成 `X`。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Depth-First Search (DFS)

> **Thinking**
>
> Surrounded `'O'`s become `'X'`; those connected to the border stay. $m,n\le 200$. Starting from interior cells to ask “am I surrounded?” must flood a whole component and is easy to get wrong on the border.
>
> Mark the unsurrounded cells instead. DFS from every border `'O'`, paint those cells with a placeholder, flip remaining `'O'`s to `'X'`, then restore the placeholders.

We can start from the boundary of the matrix, taking each 'O' on the matrix boundary as a starting point, and perform depth-first search. All 'O's found in the search are replaced with '.'.

Then we traverse the matrix again, for each position:

- If it is '.', replace it with 'O';
- Otherwise, if it is 'O', replace it with 'X'.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符矩阵 board"]) --> A["扫描四条边界上的所有 'O'"]
    A --> B["从边界 'O' 启动 DFS 将连通 'O' 标为占位符 'S'"]
    B --> C["遍历矩阵全部网格"]
    C --> D{"网格当前字符类型?"}
    D -->|"内部残留 'O'"| E["覆写修改为 'X'"]
    D -->|"保护占位 'S'"| F["还原恢复为 'O'"]
    E --> Z(["原地填充修改完成"])
    F --> Z
```

## 代码实现 / Implementation

> 源码：[130 Surrounded Regions.js](./130%20Surrounded%20Regions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/surrounded-regions/description/
 */

/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function (board) {
  const m = board.length, n = board[0].length, stack = [];
  const mark = (r, c) => {
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== 'O') return;
    board[r][c] = 'S';
    stack.push([r, c]);
  };
  for (let r = 0; r < m; r++) {
    mark(r, 0);
    mark(r, n - 1);
  }
  for (let c = 0; c < n; c++) {
    mark(0, c);
    mark(m - 1, c);
  }
  while (stack.length) {
    const [r, c] = stack.pop();
    mark(r + 1, c);
    mark(r - 1, c);
    mark(r, c + 1);
    mark(r, c - 1);
  }
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) board[r][c] = board[r][c] === 'S' ? 'O' : 'X';
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #130](https://leetcode.cn/problems/surrounded-regions/description/) · [LeetCode #130](https://leetcode.com/problems/surrounded-regions/description/)。
