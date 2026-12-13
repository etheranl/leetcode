# [1536. 排布二进制网格的最少交换次数 (Minimum Swaps to Arrange a Binary Grid)](https://leetcode.cn/problems/minimum-swaps-to-arrange-a-binary-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-arrange-a-binary-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/description/) · [源码文件](./1536%20Minimum%20Swaps%20to%20Arrange%20a%20Binary%20Grid.js)

## 题目描述

<p>给你一个&nbsp;<code>n&nbsp;x n</code>&nbsp;的二进制网格&nbsp;<code>grid</code>，每一次操作中，你可以选择网格的&nbsp;<strong>相邻两行</strong>&nbsp;进行交换。</p>

<p>一个符合要求的网格需要满足主对角线以上的格子全部都是 <strong>0</strong>&nbsp;。</p>

<p>请你返回使网格满足要求的最少操作次数，如果无法使网格符合要求，请你返回 <strong>-1</strong>&nbsp;。</p>

<p>主对角线指的是从&nbsp;<code>(1, 1)</code>&nbsp;到&nbsp;<code>(n, n)</code>&nbsp;的这些格子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/fw.jpg" style="height: 141px; width: 750px;"></p>

<pre><strong>输入：</strong>grid = [[0,0,1],[1,1,0],[1,0,0]]
<strong>输出：</strong>3
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/e2.jpg" style="height: 270px; width: 270px;"></p>

<pre><strong>输入：</strong>grid = [[0,1,1,0],[0,1,1,0],[0,1,1,0],[0,1,1,0]]
<strong>输出：</strong>-1
<strong>解释：</strong>所有行都是一样的，交换相邻行无法使网格符合要求。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/e3.jpg" style="height: 210px; width: 210px;"></p>

<pre><strong>输入：</strong>grid = [[1,0,0],[1,1,0],[1,1,1]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 200</code></li>
	<li><code>grid[i][j]</code>&nbsp;要么是&nbsp;<code>0</code>&nbsp;要么是&nbsp;<code>1</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 通过交换相邻行，使第 $i$ 行在对角线右侧全为 $0$。只关心每行最右一个 $1$ 的位置：该位置 $\le i$ 时第 $i$ 行才合法。 $n\le 200$，可按行贪心。
>
> 对每个 $i$，在尚未使用的行中找第一个最右 $1$ 下标 $\le i$ 的行 $k$，再通过相邻交换把它换到第 $i$ 行，代价为 $k-i$。若不存在这样的行则无解。先满足更靠上的行不会妨碍后面，因为后面需要的尾零更少。

我们逐行处理，对于第 $i$ 行，最后一个 $1$ 所在的位置必须小于等于 $i$，我们在 $[i, n)$ 中找到第一个满足条件的行，记为 $k$。然后从第 $k$ 行开始，依次向上交换相邻的两行，直到第 $i$ 行。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是网格的边长。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Adjacent row swaps must make every row $i$ all zeros to the right of the diagonal. Only the rightmost $1$ in a row matters: it is legal for row $i$ iff that index is at most $i$. $n\le 200$ allows a per-row greedy.
>
> For each $i$, among unused rows take the first whose rightmost $1$ is at most $i$, then bubble it to position $i$ at cost $k-i$. If none exists the instance is impossible. Satisfying upper rows first does not block later ones, which require fewer trailing zeros.

We process row by row. For the $i$-th row, the position of the last '1' must be less than or equal to $i$. We find the first row that meets the condition in $[i, n)$, denoted as $k$. Then, starting from the $k$-th row, we swap the adjacent two rows upwards until the $i$-th row.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the side length of the grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 二进制矩阵 grid"]) --> A["记录每行最右 1 的列下标 pos[i]"]
    A --> B["逐行 i = 0..n - 1 寻找首个 pos[k] ≤ i 的未用行 k ≥ i"]
    B --> C{"找到合法行 k?"}
    C -->|"否"| D(["无解，返回 -1"])
    C -->|"是"| E["将第 k 行冒泡移至第 i 行，累加交换次数 k - i"]
    E --> Z(["所有行排布合法返回总次数"])
```

## 代码实现 / Implementation

> 源码：[1536 Minimum Swaps to Arrange a Binary Grid.js](./1536%20Minimum%20Swaps%20to%20Arrange%20a%20Binary%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function minSwaps(grid) {
    const n = grid.length;
    const pos = Array(n).fill(-1);
    for(let i = 0; i < n; ++i){
        for(let j = n - 1; ~j; --j){
            if (grid[i][j] === 1) {
                pos[i] = j;
                break;
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let k = -1;
        for(let j = i; j < n; ++j){
            if (pos[j] <= i) {
                ans += j - i;
                k = j;
                break;
            }
        }
        if (k === -1) {
            return -1;
        }
        for(; k > i; --k){
            [pos[k], pos[k - 1]] = [
                pos[k - 1],
                pos[k]
            ];
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1536](https://leetcode.cn/problems/minimum-swaps-to-arrange-a-binary-grid/description/) · [LeetCode #1536](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/description/)。
