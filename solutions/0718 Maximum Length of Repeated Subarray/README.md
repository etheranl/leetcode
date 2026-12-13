# [718. 最长重复子数组 (Maximum Length of Repeated Subarray)](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/) · [源码文件](./718%20Maximum%20Length%20of%20Repeated%20Subarray.js)

## 题目描述

<p>给两个整数数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;，返回 <em>两个数组中 <strong>公共的</strong> 、长度最长的子数组的长度&nbsp;</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,3,2,1], nums2 = [3,2,1,4,7]
<strong>输出：</strong>3
<strong>解释：</strong>长度最长的公共子数组是 [3,2,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [0,0,0,0,0], nums2 = [0,0,0,0,0]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 求两个数组的最长公共连续子数组。长度均为 $1000$，枚举起点再匹配最坏 $O(n^3)$，不能接受；公共子序列的 DP 也不要求连续。
>
> 连续意味着只有在两端字符相等时，长度才能由「去掉末元后的公共后缀」加一得到，否则这段后缀长度为 $0$。
>
> 令 $f[i][j]$ 为以 $\textit{nums1}[i-1]$、 $\textit{nums2}[j-1]$ 结尾的公共后缀长，相等则 $f[i-1][j-1]+1$，否则为 $0$。遍历取全局最大。时间 $O(mn)$。

我们定义 $f[i][j]$ 表示以 $\textit{nums1}[i - 1]$ 和 $\textit{nums2}[j - 1]$ 结尾的最长公共子数组的长度，那么我们可以得到状态转移方程：

$$
f[i][j]=
\begin{cases}
0, & \textit{nums1}[i - 1] \neq \textit{nums2}[j - 1] \\
f[i - 1][j - 1] + 1, & \textit{nums1}[i - 1] = \textit{nums2}[j - 1]
\end{cases}
$$

最终的答案即为所有 $f[i][j]$ 中的最大值。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Find the longest common contiguous subarray. Lengths are $1000$, so matching from every pair of starts is too slow, and LCS DP does not enforce contiguity.
>
> Contiguity means a suffix grows only when the current pair matches: it is one plus the suffix of the prefixes, otherwise zero.
>
> Let $f[i][j]$ be the common suffix ending at $\textit{nums1}[i-1]$ and $\textit{nums2}[j-1]$. Take the global maximum. Time $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["初始化 DP 表 f 与最大长度 ans = 0"]
    A --> B["双层遍历 i = 1..m, j = 1..n"]
    B --> C{"nums1[i-1] 等于 nums2[j-1]?"}
    C -->|"是"| D["f[i][j] = f[i-1][j-1] + 1 并更新 ans"]
    C -->|"否"| E["置 f[i][j] = 0"]
    D --> B
    E --> B
    B --> Z(["返回全局最大长度 ans"])
```

## 代码实现 / Implementation

> 源码：[718 Maximum Length of Repeated Subarray.js](./718%20Maximum%20Length%20of%20Repeated%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function (nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    const f = Array.from({ length: m + 1 }, _ => new Array(n + 1).fill(0));
    let ans = 0;
    for (let i = 1; i <= m; ++i) {
        for (let j = 1; j <= n; ++j) {
            if (nums1[i - 1] == nums2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
                ans = Math.max(ans, f[i][j]);
            }
        }
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #718](https://leetcode.cn/problems/maximum-length-of-repeated-subarray/description/) · [LeetCode #718](https://leetcode.com/problems/maximum-length-of-repeated-subarray/description/)。
