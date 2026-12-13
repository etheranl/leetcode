# [2122. 还原原数组 (Recover the Original Array)](https://leetcode.cn/problems/recover-the-original-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/recover-the-original-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/recover-the-original-array/description/) · [源码文件](./2122%20Recover%20the%20Original%20Array.js)

## 题目描述

<p>Alice 有一个下标从 <strong>0</strong> 开始的数组 <code>arr</code> ，由 <code>n</code> 个正整数组成。她会选择一个任意的 <strong>正整数 </strong><code>k</code> 并按下述方式创建两个下标从 <strong>0</strong> 开始的新整数数组 <code>lower</code> 和 <code>higher</code> ：</p>

<ol>
	<li>对每个满足 <code>0 &lt;= i &lt; n</code> 的下标 <code>i</code> ，<code>lower[i] = arr[i] - k</code></li>
	<li>对每个满足 <code>0 &lt;= i &lt; n</code> 的下标 <code>i</code> ，<code>higher[i] = arr[i] + k</code></li>
</ol>

<p>不幸地是，Alice 丢失了全部三个数组。但是，她记住了在数组 <code>lower</code> 和 <code>higher</code> 中出现的整数，但不知道每个整数属于哪个数组。请你帮助 Alice 还原原数组。</p>

<p>给你一个由 2n 个整数组成的整数数组 <code>nums</code> ，其中 <strong>恰好</strong> <code>n</code> 个整数出现在 <code>lower</code> ，剩下的出现在 <code>higher</code> ，还原并返回 <strong>原数组</strong> <code>arr</code> 。如果出现答案不唯一的情况，返回 <strong>任一</strong> 有效数组。</p>

<p><strong>注意：</strong>生成的测试用例保证存在 <strong>至少一个</strong> 有效数组 <code>arr</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,10,6,4,8,12]
<strong>输出：</strong>[3,7,11]
<strong>解释：</strong>
如果 arr = [3,7,11] 且 k = 1 ，那么 lower = [2,6,10] 且 higher = [4,8,12] 。
组合 lower 和 higher 得到 [2,6,10,4,8,12] ，这是 nums 的一个排列。
另一个有效的数组是 arr = [5,7,9] 且 k = 3 。在这种情况下，lower = [2,4,6] 且 higher = [8,10,12] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,3,3]
<strong>输出：</strong>[2,2]
<strong>解释：</strong>
如果 arr = [2,2] 且 k = 1 ，那么 lower = [1,1] 且 higher = [3,3] 。
组合 lower 和 higher 得到 [1,1,3,3] ，这是 nums 的一个排列。
注意，数组不能是 [1,3] ，因为在这种情况下，获得 [1,1,3,3] 唯一可行的方案是 k = 0 。
这种方案是无效的，k 必须是一个正整数。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [5,435]
<strong>输出：</strong>[220]
<strong>解释：</strong>
唯一可行的组合是 arr = [220] 且 k = 215 。在这种情况下，lower = [5] 且 higher = [435] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 * n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li>生成的测试用例保证存在 <strong>至少一个</strong> 有效数组 <code>arr</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{nums}$ 是原数组每个元素加减 $k$ 后的多重集合。 $k$ 未知，若枚举所有可能的配对，状态过多。较低的一半与较高的一半应能按同一 $k$ 一一匹配。
>
> 排序后最小元素必是某个 $a_i-k$，因而 $k$ 只能是 $(\textit{nums}[i]-\textit{nums}[0])/2$，其中 $i$ 取使差为正偶数的位置。对每个候选 $k$，用双指针在有序数组上贪心配对 $x$ 与 $x+2k$。
>
> 一旦配出 $n/2$ 对，均值序列即为原数组。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{nums}$ is the multiset of every original value plus or minus $k$. $k$ is unknown; trying all pairings is too large. The lower and upper halves must match under one common $k$.
>
> After sorting, the smallest value is some $a_i-k$, so every candidate $k$ is $(\textit{nums}[i]-\textit{nums}[0])/2$ for a positive even difference. For each such $k$, two pointers greedily pair $x$ with $x+2k$ on the sorted array.
>
> The first pairing of $n/2$ pairs yields the original array as the pairwise means.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长 2n 的 nums 并升序排序"]) --> A["枚举 i = 1..2n-1, 令 diff = nums[i] - nums[0]"]
    A --> B{"diff 大于 0 且为偶数?"}
    B -->|"否"| A
    B -->|"是"| C["令 2k = diff, 双指针与 used 数组贪心匹配 (x, x + 2k)"]
    C --> D{"成功匹配满 n 对元素?"}
    D -->|"否"| A
    D -->|"是"| Z(["取每对均值 x + k 还原原数组并返回"])
```

## 代码实现 / Implementation

> 源码：[2122 Recover the Original Array.js](./2122%20Recover%20the%20Original%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/recover-the-original-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var recoverArray = function(nums) {
  const n = nums.length / 2;
  nums.sort((a, b) => a - b);

  for (let i = 1; i < 2 * n; i++) {
    const k = nums[i] - nums[0];
    if (k <= 0 || k % 2 !== 0) continue;

    const original = [];
    const used = new Array(2 * n).fill(false);
    let count = 0;

    for (let left = 0, right = i; right < 2 * n && count < n; right++) {
      while (left < right && used[left]) left++;
      if (left >= right) continue;

      if (nums[right] - nums[left] === k) {
        original.push(nums[left] + k / 2);
        used[left] = used[right] = true;
        count++;
        left++;
      }
    }

    if (count === n) return original;
  }

  return [];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2122](https://leetcode.cn/problems/recover-the-original-array/description/) · [LeetCode #2122](https://leetcode.com/problems/recover-the-original-array/description/)。
