# [1314. 矩阵区域和 (Matrix Block Sum)](https://leetcode.cn/problems/matrix-block-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/matrix-block-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/matrix-block-sum/description/) · [源码文件](./1314%20Matrix%20Block%20Sum.js)

## 题目描述

<p>给你一个 <code>m x n</code> 的矩阵 <code>mat</code> 和一个整数 <code>k</code> ，请你返回一个矩阵 <code>answer</code> ，其中每个 <code>answer[i][j]</code> 是所有满足下述条件的元素 <code>mat[r][c]</code> 的和： </p>

<ul>
	<li><code>i - k <= r <= i + k, </code></li>
	<li><code>j - k <= c <= j + k</code> 且</li>
	<li><code>(r, c)</code> 在矩阵内。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>mat = [[1,2,3],[4,5,6],[7,8,9]], k = 1
<strong>输出：</strong>[[12,21,16],[27,45,33],[24,39,28]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[1,2,3],[4,5,6],[7,8,9]], k = 2
<strong>输出：</strong>[[45,45,45],[45,45,45],[45,45,45]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 <= m, n, k <= 100</code></li>
	<li><code>1 <= mat[i][j] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：二维前缀和

> **思考**
>
> 每个位置要正方形邻域和。若对每个 $(i,j)$ 现场累加， $k$ 较大时为 $O(mnk^2)$。同一子矩形会被多次求和，二维前缀和把任意矩形降为四点容斥。
>
> 先建 $s[i][j]$ 表示左上 $i \times j$ 的和，再对每个格子把窗口裁到矩阵边界，用 $s[x_2+1][y_2+1]-s[x_1][y_2+1]-s[x_2+1][y_1]+s[x_1][y_1]$ 取值。

本题属于二维前缀和模板题。

我们定义 $s[i][j]$ 表示矩阵 $\textit{mat}$ 前 $i$ 行，前 $j$ 列的元素和。那么 $s[i][j]$ 的计算公式为：

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + \textit{mat}[i-1][j-1]
$$

这样我们就可以通过 $s$ 数组快速计算出任意矩形区域的元素和。

对于一个左上角坐标为 $(x_1, y_1)$，右下角坐标为 $(x_2, y_2)$ 的矩形区域的元素和，我们可以通过 $s$ 数组计算出来：

$$
s[x_2+1][y_2+1] - s[x_1][y_2+1] - s[x_2+1][y_1] + s[x_1][y_1]
$$

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Two-Dimensional Prefix Sum

> **Thinking**
>
> Each cell asks for the sum of a square neighborhood. Summing on the fly is $O(mnk^2)$ when $k$ is large. The same rectangles are requested many times; a 2D prefix reduces any rectangle to four corners.
>
> Build $s[i][j]$ as the sum of the top-left $i \times j$ block, clamp each window to the matrix, and evaluate $s[x_2+1][y_2+1]-s[x_1][y_2+1]-s[x_2+1][y_1]+s[x_1][y_1]$.

This problem is a template for two-dimensional prefix sum.

We define $s[i][j]$ as the sum of the elements in the first $i$ rows and the first $j$ columns of the matrix $\textit{mat}$. The calculation formula for $s[i][j]$ is:

$$
s[i][j] = s[i-1][j] + s[i][j-1] - s[i-1][j-1] + \textit{mat}[i-1][j-1]
$$

In this way, we can quickly calculate the sum of elements in any rectangular area through the $s$ array.

For a rectangular area with the upper left coordinate $(x_1, y_1)$ and the lower right coordinate $(x_2, y_2)$, we can calculate the sum of its elements through the $s$ array:

$$
s[x_2+1][y_2+1] - s[x_1][y_2+1] - s[x_2+1][y_1] + s[x_1][y_1]
$$

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat 与半径 k"]) --> A["预处理二维前缀和矩阵 s"]
    A --> B["遍历每个目标格子 (i, j)"]
    B --> C["裁剪窗口上下左右边界到 [0, m-1]×[0, n-1]"]
    C --> D["四点容斥计算子矩阵和写入 ans[i][j]"]
    D --> Z(["返回结果矩阵 ans"])
```

## 代码实现 / Implementation

> 源码：[1314 Matrix Block Sum.js](./1314%20Matrix%20Block%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/matrix-block-sum/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[][]}
 */
function matrixBlockSum(mat, k) {
    const m = mat.length;
    const n = mat[0].length;
    const s = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            s[i + 1][j + 1] = s[i][j + 1] + s[i + 1][j] - s[i][j] + mat[i][j];
        }
    }
    const ans = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            const x1 = Math.max(i - k, 0);
            const y1 = Math.max(j - k, 0);
            const x2 = Math.min(m - 1, i + k);
            const y2 = Math.min(n - 1, j + k);
            ans[i][j] = s[x2 + 1][y2 + 1] - s[x1][y2 + 1] - s[x2 + 1][y1] + s[x1][y1];
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1314](https://leetcode.cn/problems/matrix-block-sum/description/) · [LeetCode #1314](https://leetcode.com/problems/matrix-block-sum/description/)。
