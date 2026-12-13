# [78. 子集 (Subsets)](https://leetcode.cn/problems/subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsets/description/) · [源码文件](./78%20Subsets.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> ，数组中的元素 <strong>互不相同</strong> 。返回该数组所有可能的<span data-keyword="subset">子集</span>（幂集）。</p>

<p>解集 <strong>不能</strong> 包含重复的子集。你可以按 <strong>任意顺序</strong> 返回解集。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0]
<strong>输出：</strong>[[],[0]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10</code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
	<li><code>nums</code> 中的所有元素 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：DFS(回溯)

> **思考**
>
> 每个元素只有选与不选两种可能，子集共 $2^n$ 个。 $n \le 10$，全部列出即可。
>
> 递归可以按元素下标展开这棵决策树：从下标 $i$ 出发，先不选 $\textit{nums}[i]$，再选中并回溯弹出。当 $i = n$ 时将当前路径拷入答案。题目保证元素互不相同，因此不会产生重复子集。

我们设计一个函数 $\textit{dfs}(i)$，表示从数组的第 $i$ 个元素开始搜索所有子集。函数 $\textit{dfs}(i)$ 的执行逻辑如下：

- 如果 $i=n$，表示当前已经搜索结束，将当前得到的子集 $t$ 加入答案数组 $\textit{ans}$ 中，然后返回；
- 否则，我们可以选择不选择当前元素，直接执行 $\textit{dfs}(i+1)$；也可以选择当前元素，即把当前元素 $\textit{nums}[i]$ 加入子集 $t$，然后执行 $\textit{dfs}(i+1)$，注意要在执行 $\textit{dfs}(i+1)$ 以后再将 $\textit{nums}[i]$ 从子集 $t$ 中移除（回溯）。

在主函数中，我们调用 $\textit{dfs}(0)$，即从数组的第一个元素开始搜索所有子集。最后返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。一共有 $2^n$ 个子集，每个子集需要 $O(n)$ 的时间来构造。

## Solution Explanation (English)

### Solution 1: DFS (Backtracking)

> **Thinking**
>
> A subset is a choose/skip for each element, $2^n$ of them. $n \le 10$, so listing all is fine. We could rebuild from each mask, or recurse.
>
> Recursion is the direct picture: from index $i$, skip $\textit{nums}[i]$ then take it and pop. At $i=n$ copy the path into the answer. Distinct elements mean no duplicate subsets.

We design a function $\textit{dfs}(i)$, which represents starting the search from the $i$th element of the array for all subsets. The execution logic of the function $\textit{dfs}(i)$ is as follows:

- If $i = n$, it means the current search has ended. Add the current subset $t$ to the answer array $\textit{ans}$, and then return.
- Otherwise, we can choose not to select the current element and directly execute $\textit{dfs}(i + 1)$; or we can choose the current element, i.e., add the current element $\textit{nums}[i]$ to the subset $t$, and then execute $\textit{dfs}(i + 1)$. Note that we need to remove $\textit{nums}[i]$ from the subset $t$ after executing $\textit{dfs}(i + 1)$ (backtracking).

In the main function, we call $\textit{dfs}(0)$, i.e., start searching all subsets from the first element of the array. Finally, return the answer array $\textit{ans}$.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the array. There are a total of $2^n$ subsets, and each subset takes $O(n)$ time to construct.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入互异数组 nums"]) --> A["初始化结果集 res = [空集]"]
    A --> B{"遍历下一个元素 num"}
    B -->|"遍历结束"| Z(["返回全部子集 res"])
    B -->|"存在"| C["记录当前 res 长度 size"]
    C --> D["复制前 size 个子集并追加 num"]
    D --> E["将新生成子集并入 res"]
    E --> B
```

## 代码实现 / Implementation

> 源码：[78 Subsets.js](./78%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsets/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function (nums) {
  const result = [[]];
  for (const num of nums) {
    const size = result.length;
    for (let i = 0; i < size; i++) result.push([...result[i], num]);
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #78](https://leetcode.cn/problems/subsets/description/) · [LeetCode #78](https://leetcode.com/problems/subsets/description/)。
