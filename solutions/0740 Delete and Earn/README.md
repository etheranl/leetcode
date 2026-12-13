# [740. 删除并获得点数 (Delete and Earn)](https://leetcode.cn/problems/delete-and-earn/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-and-earn/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-and-earn/description/) · [源码文件](./740%20Delete%20and%20Earn.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，你可以对它进行一些操作。</p>

<p>每次操作中，选择任意一个&nbsp;<code>nums[i]</code>&nbsp;，删除它并获得&nbsp;<code>nums[i]</code>&nbsp;的点数。之后，你必须删除 <strong>所有 </strong>等于&nbsp;<code>nums[i] - 1</code> 和 <code>nums[i] + 1</code>&nbsp;的元素。</p>

<p>开始你拥有 <code>0</code> 个点数。返回你能通过这些操作获得的最大点数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,2]
<strong>输出：</strong>6
<strong>解释：
</strong>你可以执行下列步骤：
- 删除 4 获得 4 个点数，因此 3 也被删除。nums = [2]。
- 之后，删除 2 获得 2 个点数。nums = []。
总共获得 6 个点数。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,3,3,3,4]
<strong>输出：</strong>9
<strong>解释：
</strong>你可以执行下列步骤：
- 删除 3 获得 3 个点数。所有的 2 和 4 也被删除。nums = [3,3]。
- 之后，再次删除 3 获得 3 个点数。nums = [3]。
- 再次删除 3 获得 3 个点数。nums = []。
总共获得 9 个点数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删除一个值 $x$ 会同时删掉所有 $x-1$ 与 $x+1$，并得到所有 $x$ 的总和。 $n\le 2\times 10^4$、值域 $\le 10^4$，按每次选择枚举会重复子问题。
>
> 同一数值要么全拿要么全不拿，相邻数值互斥，这与打家劫舍相同：把每个值的得分预加到 $\textit{total}[x]$，再在值域上做「偷或不偷」。
>
> 滚动两个变量表示处理到 $i-2$、 $i-1$ 的最优， $i$ 取 $\textit{first}+\textit{total}[i]$ 与 $\textit{second}$ 的较大者。时间与值域成正比。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Taking $x$ earns every copy of $x$ and forbids $x-1$ and $x+1$. $n\le 2\times 10^4$ and values $\le 10^4$, so searching each choice repeats work.
>
> Each value is all-or-nothing and neighbors conflict—the house-robber recurrence. Bucket scores into $\textit{total}[x]$, then walk the value line.
>
> Two rolling scalars are the best through $i-2$ and $i-1$; $i$ takes $\max(\textit{first}+\textit{total}[i], \textit{second})$. Time follows the max value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["按值域累加得分到数组 points[x] += x"]
    A --> B["初始化滚动变量 prev2 = 0, prev1 = 0"]
    B --> C["遍历值域每个总分 value"]
    C --> D["状态转移：取 prev1 与 prev2 + value 较大者"]
    D --> E["滚动更新 prev2 与 prev1"]
    E --> Z(["遍历结束返回 prev1"])
```

## 代码实现 / Implementation

> 源码：[740 Delete and Earn.js](./740%20Delete%20and%20Earn.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-and-earn/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var deleteAndEarn = function(nums) {
  const points = new Array(10001).fill(0);
  let previous = 0;
  let result = 0;

  for (const num of nums) {
    points[num] += num;
  }

  for (const value of points) {
    const temp = result;
    result = Math.max(result, previous + value);
    previous = temp;
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #740](https://leetcode.cn/problems/delete-and-earn/description/) · [LeetCode #740](https://leetcode.com/problems/delete-and-earn/description/)。
