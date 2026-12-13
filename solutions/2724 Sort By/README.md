# [2724. 排序方式 (Sort By)](https://leetcode.cn/problems/sort-by/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-by/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-by/description/) | 源码：[JavaScript](./2724%20Sort%20By.js)

## 题目描述

<p>给定一个数组 <code>arr</code> 和一个函数 <code>fn</code>，返回一个排序后的数组 <code>sortedArr</code>。你可以假设 <code>fn</code> 只返回数字，并且这些数字决定了 <code>sortedArr</code> 的排序顺序。<code>sortedArr</code> 必须按照 <code>fn</code> 的输出值&nbsp;<strong>升序</strong> 排序。</p>

<p>你可以假设对于给定的数组，<code>fn</code> 不会返回重复的数字。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>arr = [5, 4, 1, 2, 3], fn = (x) =&gt; x
<b>输出：</b>[1, 2, 3, 4, 5]
<b>解释：</b>fn 只是返回传入的数字，因此数组按升序排序。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>arr = [{"x": 1}, {"x": 0}, {"x": -1}], fn = (d) =&gt; d.x
<b>输出：</b>[{"x": -1}, {"x": 0}, {"x": 1}]
<b>解释：</b>fn 返回 "x" 键的值，因此数组根据该值排序。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>arr = [[3, 4], [5, 2], [10, 1]], fn = (x) =&gt; x[1]
<b>输出：</b>[[10, 1], [5, 2], [3, 4]]
<b>解释：</b>数组按照索引为 1 处的数字升序排序。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>arr</code> 是一个有效的 JSON 数组</li>
	<li><code>fn</code> 是一个函数，返回一个数字</li>
	<li><code>1 &lt;=&nbsp;arr.length &lt;= 5 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按 $fn(\textit{item})$ 的数值升序排列原数组。自己实现比较器与稳定排序并无必要，语言提供的排序已按数值差工作。
>
> 把比较函数写成 $fn(a)-fn(b)$ 交给 $\textit{sort}$，即可得到题目要求的顺序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Sort the array by the numeric key $fn(\textit{item})$. A hand-rolled comparator or an extra stable sort is unnecessary.
>
> Passing $fn(a)-fn(b)$ to $\textit{sort}$ yields the required order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与键函数 fn"]) --> A["调用原生 arr.sort 传入自定义比较器"]
    A --> B["对任意元素对 (a, b) 计算差值 fn(a) - fn(b)"]
    B --> C["依据正负号按 fn 映射值升序就地重排"]
    C --> Z(["返回排序后的数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2724 Sort By.js](./2724%20Sort%20By.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-by/description/
 */

/**
 * @param {Array} arr
 * @param {Function} fn
 * @return {Array}
 */
function sortBy(arr, fn) {
    return arr.sort((a, b)=>fn(a) - fn(b));
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2724](https://leetcode.cn/problems/sort-by/description/) · [LeetCode #2724](https://leetcode.com/problems/sort-by/description/)。
