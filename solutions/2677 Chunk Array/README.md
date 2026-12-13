# [2677. 分块数组 (Chunk Array)](https://leetcode.cn/problems/chunk-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/chunk-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/chunk-array/description/) | 源码：[JavaScript](./2677%20Chunk%20Array.js)

## 题目描述

<p>给定一个数组&nbsp;<code>arr</code>&nbsp;和一个块大小&nbsp;<code>size</code>&nbsp;，返回一个 <strong>分块</strong>&nbsp;的数组。</p>

<p><strong>分块</strong>&nbsp;的数组包含了&nbsp;<code>arr</code>&nbsp;中的原始元素，但是每个子数组的长度都是&nbsp;<code>size</code>&nbsp;。如果&nbsp;<code>arr.length</code>&nbsp;不能被&nbsp;<code>size</code>&nbsp;整除，那么最后一个子数组的长度可能小于&nbsp;<code>size</code>&nbsp;。</p>

<p>你可以假设该数组是&nbsp;<code>JSON.parse</code>&nbsp;的输出结果。换句话说，它是有效的JSON。</p>

<p>请你在不使用 lodash 的函数&nbsp;<code>_.chunk</code>&nbsp;的情况下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>arr = [1,2,3,4,5], size = 1
<b>输出：</b>[[1],[2],[3],[4],[5]]
<b>解释：</b>数组 <code>arr </code>被分割成了每个只有一个元素的子数组。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>arr = [1,9,6,3,2], size = 3
<b>输出：</b>[[1,9,6],[3,2]]
<b>解释：</b>数组 <code>arr </code>被分割成了每个有三个元素的子数组。然而，第二个子数组只有两个元素。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>arr = [8,5,3,2,6], size = 6
<b>输出：</b>[[8,5,3,2,6]]
<b>解释：</b><code>size </code>大于 <code>arr.length </code>，因此所有元素都在第一个子数组中。
</pre>

<p><strong class="example">示例 4：</strong></p>

<pre>
<b>输入：</b>arr = [], size = 1
<b>输出：</b>[]
<b>解释：</b>没有元素需要分块，因此返回一个空数组。</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>arr</code>&nbsp;是一个合法 JSON 数组。</li>
	<li><code>2 &lt;= JSON.stringify(arr).length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= size &lt;= arr.length + 1</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按固定长度切分数组，末块可较短。下标每次加 $\textit{size}$ 并 `slice`，边界由 `slice` 自动截断，无需特判最后一块。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array is split into runs of length $\textit{size}$, the last run possibly shorter. Stepping by $\textit{size}$ and `slice` lets the method clip the tail, so the last chunk needs no special case.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与块大小 size"]) --> A["初始化结果 ans = []，下标 i = 0"]
    A --> B{"i 小于 arr.length?"}
    B -->|"是"| C["截取分块 arr.slice(i, i + size) 放入 ans"]
    C --> D["下标前进 i += size"]
    D --> B
    B -->|"否"| Z(["返回二维分块数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2677 Chunk Array.js](./2677%20Chunk%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/chunk-array/description/
 */

/**
 * @param {Array} arr
 * @param {number} size
 * @return {Array[]}
 */
var chunk = function (arr, size) {
    const ans = [];
    for (let i = 0, n = arr.length; i < n; i += size) {
        ans.push(arr.slice(i, i + size));
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2677](https://leetcode.cn/problems/chunk-array/description/) · [LeetCode #2677](https://leetcode.com/problems/chunk-array/description/)。
