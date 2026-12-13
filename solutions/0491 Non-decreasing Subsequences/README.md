# [491. 非递减子序列 (Non-decreasing Subsequences)](https://leetcode.cn/problems/non-decreasing-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/non-decreasing-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/non-decreasing-subsequences/description/) · [源码文件](./491%20Non-decreasing%20Subsequences.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，找出并返回所有该数组中不同的递增子序列，递增子序列中 <strong>至少有两个元素</strong> 。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>数组中可能含有重复元素，如出现两个整数相等，也可以视作递增序列的一种特殊情况。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,6,7,7]
<strong>输出：</strong>[[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,4,3,2,1]
<strong>输出：</strong>[[4,4]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 15</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 所有长度至少为 $2$ 的非严格递增子序列，且结果不能重复。数组未排序，不能先排序再选。
>
> DFS 到下标 $u$：若 $\textit{nums}[u]\ge \textit{last}$ 则可选入；仅当 $\textit{nums}[u]\ne \textit{last}$ 才走「不选」分支。后者避免「跳过一个值再选相同值」与「选了再继续」重复。
>
> $\textit{last}$ 初值为足够小的哨兵，保证第一个数总能被选。长度大于 $1$ 才收录。

DFS 递归枚举每个数字选中或不选中，这里需要满足两个条件：

1. 子序列需要递增（非严格递增），因此序列的后一个数要大于等于前一个数；
1. 子序列需要去重，这里重复的问题在于前后两个数相等并且不选中的情况，我们只在前后两个数不等的情况下，执行不选中的操作即可达到去重的效果。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every non-decreasing subsequence of length at least $2$, without duplicate lists. The array is unsorted, so we cannot sort then pick.
>
> DFS at index $u$: take $\textit{nums}[u]$ when it is $\ge \textit{last}$; skip it only when $\textit{nums}[u]\ne \textit{last}$. That second guard drops the duplicate of “skip a value then take the same value later”.
>
> $\textit{last}$ starts at a tiny sentinel so the first number is always eligible. Only sequences longer than $1$ are kept.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 数组"]) --> A["DFS 枚举起点 start, 初始化同层去重集合 used"]
    A --> B{"path 长度 ≥ 2?"}
    B -->|"是"| C["将当前 path 拷贝加入结果集"]
    B -->|"否"| D["遍历 i = start 到 n - 1"]
    C --> D
    D --> E{"nums[i] 已在 used 或小于 path 末元素?"}
    E -->|"是"| D
    E -->|"否"| F["加入 used 并压入 path, 递归 dfs(i + 1) 后回溯弹出"]
    F --> D
```

## 代码实现 / Implementation

> 源码：[491 Non-decreasing Subsequences.js](./491%20Non-decreasing%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/non-decreasing-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findSubsequences = function (nums) {
  const result = [], path = [];
  const dfs = (start) => {
    if (path.length >= 2) result.push(path.slice());
    const used = new Set();
    for (let i = start; i < nums.length; i++) {
      if (used.has(nums[i]) || (path.length && nums[i] < path[path.length - 1])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #491](https://leetcode.cn/problems/non-decreasing-subsequences/description/) · [LeetCode #491](https://leetcode.com/problems/non-decreasing-subsequences/description/)。
