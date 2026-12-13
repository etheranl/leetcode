# [327. 区间和的个数 (Count of Range Sum)](https://leetcode.cn/problems/count-of-range-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`二分查找`、`分治`、`有序集合`、`树堆`、`归并排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-of-range-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-of-range-sum/description/) · [源码文件](./327%20Count%20of%20Range%20Sum.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 以及两个整数 <code>lower</code> 和 <code>upper</code> 。求数组中，值位于范围 <code>[lower, upper]</code> （包含 <code>lower</code> 和 <code>upper</code>）之内的 <strong>区间和的个数</strong> 。</p>

<p><strong>区间和</strong> <code>S(i, j)</code> 表示在 <code>nums</code> 中，位置从 <code>i</code> 到 <code>j</code> 的元素之和，包含 <code>i</code> 和 <code>j</code> (<code>i</code> ≤ <code>j</code>)。</p>

<p> </p>
<strong>示例 1：</strong>

<pre>
<strong>输入：</strong>nums = [-2,5,-1], lower = -2, upper = 2
<strong>输出：</strong>3
<strong>解释：</strong>存在三个区间：[0,0]、[2,2] 和 [0,2] ，对应的区间和分别是：-2 、-1 、2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0], lower = 0, upper = 0
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>-2<sup>31</sup> <= nums[i] <= 2<sup>31</sup> - 1</code></li>
	<li><code>-10<sup>5</sup> <= lower <= upper <= 10<sup>5</sup></code></li>
	<li>题目数据保证答案是一个 <strong>32 位</strong> 的整数</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 树状数组

> **思考**
>
> 统计和落在 $[\textit{lower},\textit{upper}]$ 的子数组个数。子数组和为前缀差，枚举两端为 $O(n^2)$。对当前前缀 $x$，需要已知前缀中有多少落在 $[x-\textit{upper},x-\textit{lower}]$。
>
> 把所有 $x$、 $x-\textit{lower}$、 $x-\textit{upper}$ 离散化，树状数组维护已出现前缀的频次。先查询区间个数，再插入当前 $x$，保证只用到左侧前缀。

题目要求区间和，因此我们可以先求出前缀和数组 $s$，其中 $s[i]$ 表示 $\textit{nums}$ 中前 $i$ 个元素的和。那么对于任意的 $i \lt j$， $s[j+1] - s[i]$ 就是 $\textit{nums}$ 中下标在 $[i, j]$ 的元素之和。

而 $\textit{lower} \leq s[j+1] - s[i] \leq \textit{upper}$，可以转换为 $s[j+1] - \textit{upper} \leq s[i] \leq s[j+1] - \textit{lower}$，也就是说，对于当前前缀和 $s[j+1]$，我们需要统计 $s$ 中有多少个下标 $i$ 满足 $s[j+1] - \textit{upper} \leq s[i] \leq s[j+1] - \textit{lower}$。

我们可以用树状数组来维护每个前缀和出现的次数，这样对于每个前缀和 $s[j+1]$，我们只需要查询树状数组中有多少个前缀和 $s[i]$ 满足 $s[j+1] - \textit{upper} \leq s[i] \leq s[j+1] - \textit{lower}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count subarrays whose sum lies in $[\textit{lower},\textit{upper}]$. A sum is a prefix difference; a double loop is $O(n^2)$. For prefix $x$ we need how many earlier prefixes fall in $[x-\textit{upper},x-\textit{lower}]$.
>
> Discretize all $x$, $x-\textit{lower}$, and $x-\textit{upper}$. A Fenwick tree stores frequencies of seen prefixes: query the interval, then insert $x$, so only earlier prefixes count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, lower 与 upper"]) --> A["构建前缀和数组 prefix 并离散化 x, x-upper, x-lower"]
    A --> B["按顺序遍历每个前缀和 x"]
    B --> C["在树状数组中查询 [x-upper, x-lower] 出现频次并累加"]
    C --> D["将当前 x 的离散化下标频次加 1 更新入树状数组"]
    D --> B
    B -->|"全部前缀处理完"| Z(["返回累计合法区间个数"])
```

## 代码实现 / Implementation

> 源码：[327 Count of Range Sum.js](./327%20Count%20of%20Range%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-of-range-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countRangeSum = function (nums, lower, upper) {
  const prefix = new Array(nums.length + 1).fill(0);
  for (let i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];
  const buffer = new Array(prefix.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    let a = mid, b = mid;
    for (let i = lo; i < mid; i++) {
      while (a < hi && prefix[a] - prefix[i] < lower) a++;
      while (b < hi && prefix[b] - prefix[i] <= upper) b++;
      count += b - a;
    }
    let i = lo, j = mid, k = lo;
    while (i < mid && j < hi) buffer[k++] = prefix[i] <= prefix[j] ? prefix[i++] : prefix[j++];
    while (i < mid) buffer[k++] = prefix[i++];
    while (j < hi) buffer[k++] = prefix[j++];
    for (let t = lo; t < hi; t++) prefix[t] = buffer[t];
    return count;
  };
  return sort(0, prefix.length);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #327](https://leetcode.cn/problems/count-of-range-sum/description/) · [LeetCode #327](https://leetcode.com/problems/count-of-range-sum/description/)。
