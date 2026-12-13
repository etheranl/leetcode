# [2625. 扁平化嵌套数组 (Flatten Deeply Nested Array)](https://leetcode.cn/problems/flatten-deeply-nested-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/flatten-deeply-nested-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flatten-deeply-nested-array/description/) | 源码：[JavaScript](./2625%20Flatten%20Deeply%20Nested%20Array.js)

## 题目描述

<p>请你编写一个函数，它接收一个&nbsp;<strong>多维数组&nbsp;</strong><code>arr</code> 和它的深度 <code>n</code> ，并返回该数组的&nbsp;<strong>扁平化&nbsp;</strong>后的结果。</p>

<p><strong>多维数组&nbsp;</strong>是一种包含整数或其他&nbsp;<strong>多维数组&nbsp;</strong>的递归数据结构。</p>

<p>数组 <strong>扁平化</strong> 是对数组的一种操作，定义是将原数组部分或全部子数组删除，并替换为该子数组中的实际元素。只有当嵌套的数组深度小于 <code>n</code> 时，才应该执行扁平化操作。第一层数组中元素的深度被认为是 0。</p>

<p>请在没有使用内置方法&nbsp;<code>Array.flat</code> 的前提下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入</strong>
arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 0
<strong>输出</strong>
[1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]

<strong>解释</strong>
传递深度 n=0 的多维数组将始终得到原始数组。这是因为子数组(0)的最小可能的深度不小于 n = 0。因此，任何子数组都不应该被平面化。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入</strong>
arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 1
<strong>输出</strong>
[1, 2, 3, 4, 5, 6, 7, 8, [9, 10, 11], 12, 13, 14, 15]

<strong>解释</strong>
以 4 、7 和 13 开头的子数组都被扁平化了，这是因为它们的深度为 0， 而 0 小于 1。然而 [9,10,11] 其深度为 1，所以未被扁平化。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入</strong>
arr = [[1, 2, 3], [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]]
n = 2
<strong>输出</strong>
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

<strong>解释</strong>
所有子数组的最大深度都为 1。因此，它们都被扁平化了。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr 的元素个数&nbsp;&lt;=&nbsp;10<sup>5</sup></code></li>
	<li><code>0 &lt;= arr 的子数组个数&nbsp;&lt;=&nbsp;10<sup>5</sup></code></li>
	<li><code>maxDepth &lt;= 1000</code></li>
	<li><code>-1000 &lt;= each number &lt;= 1000</code></li>
	<li><code><font face="monospace">0 &lt;= n &lt;= 1000</font></code></li>
</ul>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 最多展开 $n$ 层，更深的子数组须原样保留。一次性 `flat(Infinity)` 会超过层数限制。嵌套深度有界，递归即可。
>
> $n=0$ 时直接返回原数组；否则对每个子数组递归 $n-1$ 层，非数组元素原样追加。

我们可以使用递归的方法，将多维数组扁平化。

在函数中，我们首先判断 $n$ 是否小于等于 $0$，如果是，直接返回原数组。否则，我们遍历数组的每个元素 $x$，如果 $x$ 是数组，我们递归调用函数，参数为 $(x, n - 1)$，将返回值添加到结果数组中；否则，将 $x$ 添加到结果数组中。最后返回结果数组。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的元素个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Flatten at most $n$ levels; deeper arrays stay nested. `flat(Infinity)` would overshoot. Bounded depth makes recursion natural.
>
> If $n=0$, return the array unchanged; otherwise recurse into each child with $n-1$ and append non-arrays as-is.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入嵌套数组 arr 与深度 n"]) --> A{"当前深度 n ≤ 0?"}
    A -->|"是"| B(["直接返回原数组 arr"])
    A -->|"否"| C["初始化结果数组 ans 并遍历元素 x"]
    C --> D{"x 是数组且 n 大于 0?"}
    D -->|"是"| E["递归调用 flat(x, n - 1) 并展开追加"]
    D -->|"否"| F["直接将 x 推入 ans"]
    E -->|"继续遍历"| C
    F -->|"继续遍历"| C
    C -->|"遍历结束"| Z(["返回扁平化数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2625 Flatten Deeply Nested Array.js](./2625%20Flatten%20Deeply%20Nested%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flatten-deeply-nested-array/description/
 */

/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function(arr, n) {
    if (!n) {
        return arr;
    }
    const ans = [];
    for (const x of arr){
        if (Array.isArray(x) && n) {
            ans.push(...flat(x, n - 1));
        } else {
            ans.push(x);
        }
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2625](https://leetcode.cn/problems/flatten-deeply-nested-array/description/) · [LeetCode #2625](https://leetcode.com/problems/flatten-deeply-nested-array/description/)。
