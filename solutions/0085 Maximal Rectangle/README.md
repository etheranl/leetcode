# [85. 最大矩形 (Maximal Rectangle)](https://leetcode.cn/problems/maximal-rectangle/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`动态规划`、`矩阵`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximal-rectangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximal-rectangle/description/) · [源码文件](./85%20Maximal%20Rectangle.js)

## 题目描述

<p>给定一个仅包含&nbsp;<code>0</code> 和 <code>1</code> 、大小为 <code>rows x cols</code> 的二维二进制矩阵，找出只包含 <code>1</code> 的最大矩形，并返回其面积。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/1722912576-boIxpm-image.png" style="width: 402px; height: 322px;" />
<pre>
<strong>输入：</strong>matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
<strong>输出：</strong>6
<strong>解释：</strong>最大矩形如上图所示。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>matrix = [["0"]]
<strong>输出：</strong>0
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>matrix = [["1"]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>rows == matrix.length</code></li>
	<li><code>cols == matrix[0].length</code></li>
	<li><code>1 &lt;= rows, cols &lt;= 200</code></li>
	<li><code>matrix[i][j]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 若枚举矩形的左上、右下两个角点，再检查内部是否全为 $1$，时间复杂度为 $O(m^2 n^2)$。 $m, n \le 200$，无法通过。
>
> 同一片区域会被反复检查。注意到：固定底边所在行 $i$ 后，第 $j$ 列向上连续 $1$ 的个数，恰好是一根柱子的高度。因此每一行都可以化成一道「柱状图中最大的矩形」，而后者已由第 84 题用单调栈在线性时间内解决。
>
> 为此我们逐行维护 $\textit{heights}[j]$：当前格为 $1$ 则高度加一，为 $0$ 则清零，再对当前直方图求最大矩形。总时间 $O(mn)$。

我们把每一行视为柱状图的底部，对每一行求柱状图的最大面积即可。

具体地，我们维护一个与矩阵列数相同的数组 $\textit{heights}$，其中 $\textit{heights}[j]$ 表示以当前行为底部、以第 $j$ 列为高度的柱子的高度。对于每一行，我们遍历每一列：

- 如果当前元素为 '1'，则将 $\textit{heights}[j]$ 加 $1$。
- 如果当前元素为 '0'，则将 $\textit{heights}[j]$ 置为 $0$。

然后，我们使用单调栈算法计算当前柱状图的最大矩形面积，并更新答案。

单调栈的具体做法如下：

1. 初始化一个空栈 $\textit{stk}$，用于存储柱子的索引。
2. 初始化两个数组 $\textit{left}$ 和 $\textit{right}$，分别表示每个柱子左侧和右侧第一个小于当前柱子的柱子的索引。
3. 遍历柱子高度数组 $\textit{heights}$，首先计算每个柱子左侧第一个小于当前柱子的柱子的索引，并存储在 $\textit{left}$ 中。
4. 然后反向遍历柱子高度数组 $\textit{heights}$，计算每个柱子右侧第一个小于当前柱子的柱子的索引，并存储在 $\textit{right}$ 中。
5. 最后，计算每个柱子的最大矩形面积，并更新答案。

时间复杂度 $O(mn)$。其中 $m$ 表示 $\textit{matrix}$ 的行数， $n$ 表示 $\textit{matrix}$ 的列数。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> The first idea is pick two cells as opposite corners and test whether the rectangle is all $1$s. Correct, but $O(m^2 n^2)$. $m, n \le 200$ will time out.
>
> The bottleneck is rechecking 2D ranges. Observation: the count of consecutive $1$s upward from row $i$, column $j$ is exactly a histogram bar. Each row becomes “largest rectangle in histogram.”
>
> That is problem 84. Maintain $\textit{heights}[j]$ per row: increment on $1$, reset on $0$, then run the monotonic stack. Total time $O(mn)$.

We can treat each row as the base of a histogram and calculate the maximum area of the histogram for each row.

Specifically, we maintain an array $\textit{heights}$ with the same length as the number of columns in the matrix, where $\textit{heights}[j]$ represents the height of the column at the $j$-th position with the current row as the base. For each row, we iterate through each column:

- If the current element is '1', increment $\textit{heights}[j]$ by $1$.
- If the current element is '0', set $\textit{heights}[j]$ to $0$.

Then, we use the monotonic stack algorithm to calculate the maximum rectangle area of the current histogram and update the answer.

The specific steps of the monotonic stack are as follows:

1. Initialize an empty stack $\textit{stk}$ to store the indices of the columns.
2. Initialize two arrays $\textit{left}$ and $\textit{right}$, representing the index of the first column to the left and right of each column that is shorter than the current column.
3. Iterate through the heights array $\textit{heights}$, first calculating the index of the first column to the left of each column that is shorter than the current column, and store it in $\textit{left}$.
4. Then iterate through the heights array $\textit{heights}$ in reverse order, calculating the index of the first column to the right of each column that is shorter than the current column, and store it in $\textit{right}$.
5. Finally, calculate the maximum rectangle area for each column and update the answer.

The time complexity is $O(mn)$, where $m$ is the number of rows in $\textit{matrix}$ and $n$ is the number of columns in $\textit{matrix}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 矩阵 matrix"]) --> A["初始化列高数组 heights[0..n] = 0"]
    A --> B{"遍历矩阵下一行 row"}
    B -->|"无更多行"| Z(["返回全局最大面积 best"])
    B -->|"存在"| C["遇 '1' 累加高度, 遇 '0' 清零 heights[j]"]
    C --> D["对当前 heights 运行单调栈求最大矩形"]
    D --> E["用本行最大矩形面积更新 best"]
    E --> B
```

## 代码实现 / Implementation

> 源码：[85 Maximal Rectangle.js](./85%20Maximal%20Rectangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximal-rectangle/description/
 */

/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function (matrix) {
  const n = matrix[0].length, heights = new Array(n + 1).fill(0);
  let best = 0;
  for (const row of matrix) {
    for (let j = 0; j < n; j++) heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    const stack = [];
    for (let j = 0; j <= n; j++) {
      while (stack.length && heights[stack[stack.length - 1]] >= heights[j]) {
        const height = heights[stack.pop()];
        const left = stack.length ? stack[stack.length - 1] : -1;
        best = Math.max(best, height * (j - left - 1));
      }
      stack.push(j);
    }
  }
  return best;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #85](https://leetcode.cn/problems/maximal-rectangle/description/) · [LeetCode #85](https://leetcode.com/problems/maximal-rectangle/description/)。
