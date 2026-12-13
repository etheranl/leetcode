# [2619. 数组原型对象的最后一个元素 (Array Prototype Last)](https://leetcode.cn/problems/array-prototype-last/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/array-prototype-last/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-prototype-last/description/) | 源码：[JavaScript](./2619%20Array%20Prototype%20Last.js)

## 题目描述

<p>请你编写一段代码实现一个数组方法，使任何数组都可以调用 <code>array.last()</code> 方法，这个方法将返回数组最后一个元素。如果数组中没有元素，则返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>你可以假设数组是 <code>JSON.parse</code> 的输出结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums = [null, {}, 3]
<b>输出：</b>3
<b>解释</b>：调用 nums.last() 后返回最后一个元素： 3。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums = []
<b>输出：</b>-1
<strong>解释：</strong>因为此数组没有元素，所以应该返回 -1。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>arr</code> 是一个有效的 JSON 数组</li>
	<li><code>0 &lt;= arr.length &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要给数组增加取末元的方法，空数组约定返回 $-1$。若每次拷贝再弹出，多余且改变语义。
>
> 长度已知时末元下标为 $n-1$，`at(-1)` 直接读取。空则走约定返回值。
>
> 挂到 `Array.prototype` 后，所有数组实例即可调用。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Arrays need a last-element accessor; the empty case returns $-1$. Copying and popping is wasteful and mutates.
>
> The last index is $n-1$, so `at(-1)` reads it; the empty array uses the sentinel.
>
> Attaching the method to `Array.prototype` makes it available on every instance.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 arr.last()"]) --> A["挂载方法至 Array.prototype.last"]
    A --> B{"检查 this.length 大于 0?"}
    B -->|"是"| C(["通过 this.at(-1) 返回末尾元素"])
    B -->|"否"| D(["数组为空返回约定值 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2619 Array Prototype Last.js](./2619%20Array%20Prototype%20Last.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-prototype-last/description/
 */

/**
 * @return {null|boolean|number|string|Array|Object}
 */
Array.prototype.last = function() {
    return this.length ? this.at(-1) : -1;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2619](https://leetcode.cn/problems/array-prototype-last/description/) · [LeetCode #2619](https://leetcode.com/problems/array-prototype-last/description/)。
