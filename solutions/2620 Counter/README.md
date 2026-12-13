# [2620. 计数器 (Counter)](https://leetcode.cn/problems/counter/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/counter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/counter/description/) | 源码：[JavaScript](./2620%20Counter.js)

## 题目描述

<p>给定一个整型参数 <code>n</code>，请你编写并返回一个 <code>counter</code><strong>&nbsp;</strong>函数。这个&nbsp;<code>counter</code><strong>&nbsp;</strong>函数最初返回 <code>n</code>，每次调用它时会返回前一个值加 1 的值 ( <code>n</code> ,&nbsp; <code>n + 1</code> ,&nbsp; <code>n + 2</code> ，等等)。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
n = 10 
["call","call","call"]
<strong>输出：</strong>[10,11,12]
<strong>解释：</strong>
counter() = 10 // 第一次调用 counter()，返回 n。
counter() = 11 // 返回上次调用的值加 1。
counter() = 12 // 返回上次调用的值加 1。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
n = -2
["call","call","call","call","call"]
<strong>输出：</strong>[-2,-1,0,1,2]
<strong>解释：</strong>counter() 最初返回 -2。然后在每个后续调用后增加 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-1000<sup>&nbsp;</sup>&lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= calls.length &lt;= 1000</code></li>
	<li><code>calls[i] === "call"</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次调用须返回一个递增整数，且起始值由闭包捕获。若用全局变量，多次 `createCounter` 会互相干扰。
>
> 闭包保存当前值 $i$，每次调用返回后再自增，第一次恰好得到 $n$。
>
> 外层函数只负责初始化，内层函数持有可变状态。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each call must yield the next integer, starting from a captured $n$. A global counter would collide across `createCounter` instances.
>
> A closure holds $i$; post-increment returns the current value, so the first call is $n$.
>
> The outer function only initializes; the inner function owns the mutable state.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 createCounter(n)"]) --> A["在外层闭包中保存状态 i = n"]
    A --> B["返回内部无参计数器函数"]
    B --> C["每次调用读取当前 i 并执行后置自增 i += 1"]
    C --> Z(["返回自增前的整数值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2620 Counter.js](./2620%20Counter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/counter/description/
 */

/**
 * @param {number} n
 * @return {Function} counter
 */
function createCounter(n) {
    let i = n;
    return function() {
        return i++;
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2620](https://leetcode.cn/problems/counter/description/) · [LeetCode #2620](https://leetcode.com/problems/counter/description/)。
