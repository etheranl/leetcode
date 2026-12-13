# [51. N 皇后 (N-Queens)](https://leetcode.cn/problems/n-queens/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`回溯`、`X 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/n-queens/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-queens/description/) · [源码文件](./51%20N-Queens.js)

## 题目描述

<p>按照国际象棋的规则，皇后可以攻击与之处在同一行或同一列或同一斜线上的棋子。</p>

<p><strong>n&nbsp;皇后问题</strong> 研究的是如何将 <code>n</code>&nbsp;个皇后放置在 <code>n×n</code> 的棋盘上，并且使皇后彼此之间不能相互攻击。</p>

<p>给你一个整数 <code>n</code> ，返回所有不同的&nbsp;<strong>n<em>&nbsp;</em>皇后问题</strong> 的解决方案。</p>

<div class="original__bRMd">
<div>
<p>每一种解法包含一个不同的&nbsp;<strong>n 皇后问题</strong> 的棋子放置方案，该方案中 <code>'Q'</code> 和 <code>'.'</code> 分别代表了皇后和空位。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/queens.jpg" style="width: 600px; height: 268px;" />
<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
<strong>解释：</strong>如上图所示，4 皇后问题存在两个不同的解法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>[["Q"]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 9</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：DFS(回溯)

> **思考**
>
> 皇后不能同行、同列或同对角线。若枚举列的全排列再检查对角线， $n \le 9$ 时至多 $9!$ 种排列可以搜完，但冲突往往在中途已经出现，等到整盘放完才验证会浪费大量搜索，棋盘字符串也只能在叶子处构造。
>
> 一行恰好一个皇后之后，冲突只可能来自同列或同对角线。同一列、同一正对角线 $i+j$、同一反对角线 $n-i+j$ 都可以用数组在 $O(1)$ 时间内查询与更新。
>
> 为此我们按行搜索，只在三个标记均空闲时落子，并在棋盘上同步写入，回溯时撤销标记。

我们定义三个数组 $\textit{col}$, $dg$ 和 $\textit{udg}$，分别表示列、正对角线和反对角线上的是否有皇后，如果位置 $(i, j)$ 有皇后，那么 $\textit{col}[j]$, $dg[i + j]$ 和 $\textit{udg}[n - i + j]$ 都为 $1$。另外，我们用一个数组 $g$ 记录当前棋盘的状态，初始时 $g$ 中的所有元素都是 `'.'`。

接下来，我们定义一个函数 $\textit{dfs}(i)$，表示从第 $i$ 行开始放置皇后。

在 $\textit{dfs}(i)$ 中，如果 $i=n$，说明我们已经完成了所有皇后的放置，我们将当前 $g$ 放入答案数组中，递归结束。

否则，我们枚举当前行的每一列 $j$，如果位置 $(i, j)$ 没有皇后，即 $\textit{col}[j]$, $dg[i + j]$ 和 $\textit{udg}[n - i + j]$ 都为 $0$，那么我们可以放置皇后，即把 $g[i][j]$ 改为 `'Q'`，并将 $\textit{col}[j]$, $dg[i + j]$ 和 $\textit{udg}[n - i + j]$ 都置为 $1$，然后继续搜索下一行，即调用 $\textit{dfs}(i + 1)$，递归结束后，我们需要将 $g[i][j]$ 改回 `'.'` 并将 $\textit{col}[j]$, $dg[i + j]$ 和 $\textit{udg}[n - i + j]$ 都置为 $0$。

在主函数中，我们调用 $\textit{dfs}(0)$ 开始递归，最后返回答案数组即可。

时间复杂度 $O(n^2n!)$，空间复杂度 $O(n)$。其中 $n$ 是题目给定的整数。

## Solution Explanation (English)

### Solution 1: DFS (Backtracking)

> **Thinking**
>
> The first idea is to try every column permutation: put the queen in row $i$ at column $p_i$, then check diagonals. $n \le 9$, so $9!$ is searchable, but we only discover a conflict after the board is full, and we still have to build the string grid.
>
> The waste is placing everything, then validating. One queen per row is mandatory; conflicts are only the same column or the same diagonal. Column, $i+j$, and $n-i+j$ can all be marked in $O(1)$.
>
> So we DFS row by row: place and mark only when legal, then backtrack. The board $g$ flips `'Q'`/`'.'` in lockstep; at row $n$ we copy one answer.

We define three arrays $\textit{col}$, $dg$, and $\textit{udg}$ to represent whether there is a queen in the column, the main diagonal, and the anti-diagonal, respectively. If there is a queen at position $(i, j)$, then $\textit{col}[j]$, $dg[i + j]$, and $\textit{udg}[n - i + j]$ are all $1$. In addition, we use an array $g$ to record the current state of the chessboard, where all elements in $g$ are initially `'.'`.

Next, we define a function $\textit{dfs}(i)$, which represents placing queens starting from the $i$th row.

In $\textit{dfs}(i)$, if $i = n$, it means that we have completed the placement of all queens. We put the current $g$ into the answer array and end the recursion.

Otherwise, we enumerate each column $j$ of the current row. If there is no queen at position $(i, j)$, that is, $\textit{col}[j]$, $dg[i + j]$, and $\textit{udg}[n - i + j]$ are all $0$, then we can place a queen, that is, change $g[i][j]$ to `'Q'`, and set $\textit{col}[j]$, $dg[i + j]$, and $\textit{udg}[n - i + j]$ to $1$. Then we continue to search the next row, that is, call $\textit{dfs}(i + 1)$. After the recursion ends, we need to change $g[i][j]$ back to `'.'` and set $\textit{col}[j]$, $dg[i + j]$, and $\textit{udg}[n - i + j]$ to $0$.

In the main function, we call $\textit{dfs}(0)$ to start recursion, and finally return the answer array.

The time complexity is $O(n^2n!)$, and the space complexity is $O(n)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋盘阶数 n"]) --> A["初始化列与两条对角线占用集合"]
    A --> B{"当前行 row = n?"}
    B -->|"是"| C["构造棋盘方案并存入结果"]
    B -->|"否"| D["枚举当前行每一列 c"]
    D --> E{"列 c 与正反对角线均空闲?"}
    E -->|"是"| F["落子标记占用并递归 row + 1"]
    F --> G["回溯移除皇后与占用标记"]
    G --> D
    E -->|"否"| D
    D -->|"搜索完成"| Z(["返回所有棋盘解"])
```

## 代码实现 / Implementation

> 源码：[51 N-Queens.js](./51%20N-Queens.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-queens/description/
 */

/**
 * @param {number} n
 * @return {string[][]}
 */
var solveNQueens = function (n) {
  const result = [], queens = [];
  const cols = new Set(), diag1 = new Set(), diag2 = new Set();
  const place = (row) => {
    if (row === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(row - c) || diag2.has(row + c)) continue;
      cols.add(c);
      diag1.add(row - c);
      diag2.add(row + c);
      queens.push(c);
      place(row + 1);
      cols.delete(c);
      diag1.delete(row - c);
      diag2.delete(row + c);
      queens.pop();
    }
  };
  place(0);
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #51](https://leetcode.cn/problems/n-queens/description/) · [LeetCode #51](https://leetcode.com/problems/n-queens/description/)。
