# [1439. 有序矩阵中的第 k 个最小数组和 (Find the Kth Smallest Sum of a Matrix With Sorted Rows)](https://leetcode.cn/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`矩阵`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/) · [源码文件](./1439%20Find%20the%20Kth%20Smallest%20Sum%20of%20a%20Matrix%20With%20Sorted%20Rows.js)

## 题目描述

<p>给你一个 <code>m&nbsp;* n</code> 的矩阵 <code>mat</code>，以及一个整数 <code>k</code> ，矩阵中的每一行都以非递减的顺序排列。</p>

<p>你可以从每一行中选出 1 个元素形成一个数组。返回所有可能数组中的第 k 个 <strong>最小</strong> 数组和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>mat = [[1,3,11],[2,4,6]], k = 5
<strong>输出：</strong>7
<strong>解释：</strong>从每一行中选出一个元素，前 k 个和最小的数组分别是：
[1,2], [1,4], [3,2], [3,4], [1,6]。其中第 5 个的和是 7 。  </pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>mat = [[1,3,11],[2,4,6]], k = 9
<strong>输出：</strong>17
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>mat = [[1,10,10],[1,4,5],[2,3,6]], k = 7
<strong>输出：</strong>9
<strong>解释：</strong>从每一行中选出一个元素，前 k 个和最小的数组分别是：
[1,1,2], [1,1,3], [1,4,2], [1,4,3], [1,1,6], [1,5,2], [1,5,3]。其中第 7 个的和是 9 。 
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>mat = [[1,1,10],[2,2,9]], k = 7
<strong>输出：</strong>12
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat.length[i]</code></li>
	<li><code>1 &lt;= m, n &lt;= 40</code></li>
	<li><code>1 &lt;= k &lt;= min(200, n ^&nbsp;m)</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 5000</code></li>
	<li><code>mat[i]</code> 是一个非递减数组</li>
</ul>

## 解题思路（中文）

### 方法一：逐行遍历 + 排序

> **思考**
>
> 每行选一个数求和， $n^m$ 种组合而 $k\le 200$。只需保留前 $k$ 小的部分和。行已有序，与下一行相加时只需用到该行前 $k$ 个元素。
>
> 设 $\textit{pre}$ 为已处理行的前 $k$ 小和，与当前行做笛卡尔加后排序截断前 $k$ 项。处理完所有行后 $\textit{pre}[k-1]$ 即为答案。

根据题目描述，我们需要找出前 $m$ 行的所有可能数组中的第 $k$ 个最小数组和。

如果我们能够找出前 $m - 1$ 行的所有可能数组中的前 $k$ 个最小数组和，那么我们可以将第 $m$ 行的每个元素与前 $m - 1$ 行的前 $k$ 个最小数组和相加，将得到的所有结果排序后，取前 $k$ 个最小值，即为前 $m$ 行的所有可能数组中的前 $k$ 个最小值。

因此，我们可以定义一个数组 $\textit{pre}$，用于存储此前遍历到的行的前 $k$ 个最小数组和，初始时 $\textit{pre}$ 只有一个元素 $0$。

然后，我们遍历 $\textit{mat}$ 的每一行 $\textit{cur}$，将 $\textit{cur}$ 中的每个元素与 $\textit{pre}$ 中的每个元素相加，将得到的所有结果排序后，取前 $k$ 个最小值作为新的 $\textit{pre}$。继续遍历下一行，直到遍历完所有行。

最后返回 $\textit{pre}$ 中的第 $k$ 个数（下标 $k-1$）即可。

时间复杂度 $O(mnk \log (nk))$，空间复杂度 $O(nk)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One value per row yields $n^m$ sums, but $k\le 200$. We only need the $k$ smallest partial sums. Rows are sorted, so combining with the next row uses at most its first $k$ entries.
>
> Let $\textit{pre}$ be the $k$ smallest sums so far. Cartesian-add the current row, sort, and keep $k$ values. After the last row, $\textit{pre}[k-1]$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序矩阵 mat 与整数 k"]) --> A["初始化前序和列表 pre = [0]"]
    A --> B["逐行遍历矩阵当前行 cur"]
    B --> C["计算 pre 与 cur 中元素的两两之和存入 next"]
    C --> D["对 next 升序排序并截断保留前 k 小项作新 pre"]
    D --> E{"是否处理完所有行?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 pre[k - 1]"])
```

## 代码实现 / Implementation

> 源码：[1439 Find the Kth Smallest Sum of a Matrix With Sorted Rows.js](./1439%20Find%20the%20Kth%20Smallest%20Sum%20of%20a%20Matrix%20With%20Sorted%20Rows.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/
 */

/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number}
 */
function kthSmallest(mat, k) {
    let pre = [
        0
    ];
    for (const cur of mat){
        const next = [];
        for (const a of pre){
            for (const b of cur){
                next.push(a + b);
            }
        }
        pre = next.sort((a, b)=>a - b).slice(0, k);
    }
    return pre[k - 1];
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1439](https://leetcode.cn/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/) · [LeetCode #1439](https://leetcode.com/problems/find-the-kth-smallest-sum-of-a-matrix-with-sorted-rows/description/)。
