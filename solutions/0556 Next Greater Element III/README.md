# [556. 下一个更大元素 III (Next Greater Element III)](https://leetcode.cn/problems/next-greater-element-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/next-greater-element-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-greater-element-iii/description/) · [源码文件](./556%20Next%20Greater%20Element%20III.js)

## 题目描述

<p>给你一个正整数 <code>n</code> ，请你找出符合条件的最小整数，其由重新排列 <code>n</code><strong> </strong>中存在的每位数字组成，并且其值大于 <code>n</code> 。如果不存在这样的正整数，则返回 <code>-1</code> 。</p>

<p><strong>注意</strong> ，返回的整数应当是一个 <strong>32 位整数</strong> ，如果存在满足题意的答案，但不是 <strong>32 位整数</strong> ，同样返回 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 12
<strong>输出：</strong>21
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 21
<strong>输出：</strong>-1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要找比 $n$ 大的最小整数，且所用数字是 $n$ 的一个排列。下一个排列算法正好做这件事。
>
> 从右找第一个下降位置 $i$（ $cs[i] < cs[i+1]$），再从右找刚好比 $cs[i]$ 大的 $j$，交换后把 $i$ 右侧反转成升序。若不存在下降位置则已是最大排列，返回 $-1$。结果超出 $32$ 位整数也返回 $-1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the next greater integer that is a permutation of $n$'s digits. That is exactly the next-permutation algorithm.
>
> Find the rightmost descent $i$, then the rightmost $j$ that is larger than $cs[i]$, swap, and reverse the suffix into increasing order. No descent means $n$ is already maximal. Overflow past $32$-bit also yields $-1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["将数字拆为字符数组 digits"]
    A --> B["从右向左找首个下降位 i 满足 digits[i] 小于 digits[i+1]"]
    B --> C{"i 小于 0?"}
    C -->|"是"| Z(["已是最大排列返回 -1"])
    C -->|"否"| D["从右找首个大于 digits[i] 的下标 j 并交换二者"]
    D --> E["反转 i + 1 到末尾使后缀升序, 检查 32 位整数上限后返回"]
```

## 代码实现 / Implementation

> 源码：[556 Next Greater Element III.js](./556%20Next%20Greater%20Element%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-greater-element-iii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var nextGreaterElement = function (n) {
  const digits = String(n).split('');
  let i = digits.length - 2;
  while (i >= 0 && digits[i] >= digits[i + 1]) i--;
  if (i < 0) return -1;
  let j = digits.length - 1;
  while (digits[j] <= digits[i]) j--;
  [digits[i], digits[j]] = [digits[j], digits[i]];
  const result = Number(digits.slice(0, i + 1).concat(digits.slice(i + 1).reverse()).join(''));
  return result > 2 ** 31 - 1 ? -1 : result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #556](https://leetcode.cn/problems/next-greater-element-iii/description/) · [LeetCode #556](https://leetcode.com/problems/next-greater-element-iii/description/)。
