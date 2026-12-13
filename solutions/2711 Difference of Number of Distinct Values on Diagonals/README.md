# [2711. 对角线上不同值的数量差 (Difference of Number of Distinct Values on Diagonals)](https://leetcode.cn/problems/difference-of-number-of-distinct-values-on-diagonals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/difference-of-number-of-distinct-values-on-diagonals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/description/) · [源码文件](./2711%20Difference%20of%20Number%20of%20Distinct%20Values%20on%20Diagonals.js)

## 题目描述

<p>给你一个下标从 <code>0</code> 开始、大小为 <code>m x n</code> 的二维矩阵 <code>grid</code> ，请你求解大小同样为 <code>m x n</code> 的答案矩阵 <code>answer</code> 。</p>

<p>矩阵 <code>answer</code> 中每个单元格 <code>(r, c)</code> 的值可以按下述方式进行计算：</p>

<ul>
	<li>令 <code>topLeft[r][c]</code> 为矩阵 <code>grid</code> 中单元格 <code>(r, c)</code> 左上角对角线上 <strong>不同值</strong> 的数量。</li>
	<li>令 <code>bottomRight[r][c]</code> 为矩阵 <code>grid</code> 中单元格 <code>(r, c)</code> 右下角对角线上 <strong>不同值</strong> 的数量。</li>
</ul>

<p>然后 <code>answer[r][c] = |topLeft[r][c] - bottomRight[r][c]|</code> 。</p>

<p>返回矩阵 <code>answer</code> 。</p>

<p><strong>矩阵对角线</strong> 是从最顶行或最左列的某个单元格开始，向右下方向走到矩阵末尾的对角线。</p>

<p>如果单元格 <code>(r1, c1)</code> 和单元格 <code>(r, c) </code>属于同一条对角线且 <code>r1 &lt; r</code> ，则单元格 <code>(r1, c1)</code> 属于单元格 <code>(r, c)</code> 的左上对角线。类似地，可以定义右下对角线。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex2.png" style="width: 786px; height: 121px;" />
<pre>
<strong>输入：</strong>grid = [[1,2,3],[3,1,5],[3,2,1]]
<strong>输出：</strong>[[1,1,0],[1,0,1],[0,1,1]]
<strong>解释：</strong>第 1 个图表示最初的矩阵 grid 。&nbsp;
第 2 个图表示对单元格 (0,0) 计算，其中蓝色单元格是位于右下对角线的单元格。
第 3 个图表示对单元格 (1,2) 计算，其中红色单元格是位于左上对角线的单元格。
第 4 个图表示对单元格 (1,1) 计算，其中蓝色单元格是位于右下对角线的单元格，红色单元格是位于左上对角线的单元格。
- 单元格 (0,0) 的右下对角线包含 [1,1] ，而左上对角线包含 [] 。对应答案是 |1 - 0| = 1 。
- 单元格 (1,2) 的右下对角线包含 [] ，而左上对角线包含 [2] 。对应答案是 |0 - 1| = 1 。
- 单元格 (1,1) 的右下对角线包含 [1] ，而左上对角线包含 [1] 。对应答案是 |1 - 1| = 0 。
其他单元格的对应答案也可以按照这样的流程进行计算。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>grid = [[1]]
<strong>输出：</strong>[[0]]
<strong>解释：</strong>- 单元格 (0,0) 的右下对角线包含 [] ，左上对角线包含 [] 。对应答案是 |0 - 0| = 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n, grid[i][j] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每个格子的答案是左上对角与右下对角上不同值个数之差的绝对值。矩阵边长不超过 $50$，对每个格子沿两条对角扫描并入集合，总代价为 $O(mn \min(m,n))$，可以接受。
>
> 不必预处理整条对角：以 $(i,j)$ 为起点分别向左上、右下走，用集合去重后取模长之差即可。

我们可以按照题目描述的流程模拟，计算出每个单元格的左上角对角线上不同值的数量 $tl$ 和右下角对角线上不同值的数量 $br$，然后计算它们的差值 $|tl - br|$。

时间复杂度 $O(mn \min(m, n))$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The answer at a cell is the absolute difference between the numbers of distinct values on its top-left and bottom-right diagonals. With sides at most $50$, walking both diagonals from every cell into a set costs $O(mn \min(m,n))$ and fits.
>
> We need not precompute whole diagonals: from $(i,j)$ walk toward the top-left and the bottom-right, take set sizes, and subtract.

We can simulate the process described in the problem statement, calculating the number of distinct values on the top-left diagonal $tl$ and the bottom-right diagonal $br$ for each cell, then compute their difference $|tl - br|$.

The time complexity is $O(mn \min(m, n))$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m×n 矩阵 grid"]) --> A["二重循环枚举每个单元格 (i, j)"]
    A --> B["沿左上对角步进，用集合统计不同值数 tl"]
    B --> C["沿右下对角步进，用集合统计不同值数 br"]
    C --> D["写入结果 ans[i][j] = |tl - br|"]
    D --> E{"遍历完所有单元格?"}
    E -->|"否"| A
    E -->|"是"| Z(["返回结果矩阵 ans"])
```

## 代码实现 / Implementation

> 源码：[2711 Difference of Number of Distinct Values on Diagonals.js](./2711%20Difference%20of%20Number%20of%20Distinct%20Values%20on%20Diagonals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
function differenceOfDistinctValues(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const ans = Array(m).fill(0).map(()=>Array(n).fill(0));
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            let [x, y] = [
                i,
                j
            ];
            const s = new Set();
            while(x && y){
                s.add(grid[--x][--y]);
            }
            const tl = s.size;
            [x, y] = [
                i,
                j
            ];
            s.clear();
            while(x + 1 < m && y + 1 < n){
                s.add(grid[++x][++y]);
            }
            const br = s.size;
            ans[i][j] = Math.abs(tl - br);
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2711](https://leetcode.cn/problems/difference-of-number-of-distinct-values-on-diagonals/description/) · [LeetCode #2711](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/description/)。
