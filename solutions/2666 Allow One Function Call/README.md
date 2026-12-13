# [2666. 只允许一次函数调用 (Allow One Function Call)](https://leetcode.cn/problems/allow-one-function-call/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/allow-one-function-call/description/) · [LeetCode 英文题面](https://leetcode.com/problems/allow-one-function-call/description/) | 源码：[JavaScript](./2666%20Allow%20One%20Function%20Call.js)

## 题目描述

<p>给定一个函数 <code>fn</code> ，它返回一个新的函数，返回的函数与原始函数完全相同，只不过它确保 <code>fn</code> 最多被调用一次。</p>

<ul>
	<li>第一次调用返回的函数时，它应该返回与 <code>fn</code> 相同的结果。</li>
	<li>第一次后的每次调用，它应该返回 <code>undefined</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>fn = (a,b,c) =&gt; (a + b + c), calls = [[1,2,3],[2,3,6]]
<b>输出：</b>[{"calls":1,"value":6}]
<strong>解释：</strong>
const onceFn = once(fn);
onceFn(1, 2, 3); // 6
onceFn(2, 3, 6); // undefined, fn 没有被调用
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>fn = (a,b,c) =&gt; (a * b * c), calls = [[5,7,4],[2,3,6],[4,6,8]]
<b>输出：</b>[{"calls":1,"value":140}]
<strong>解释：</strong>
const onceFn = once(fn);
onceFn(5, 7, 4); // 140
onceFn(2, 3, 6); // undefined, fn 没有被调用
onceFn(4, 6, 8); // undefined, fn 没有被调用
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>calls</code> 是一个有效的 JSON 数组</li>
	<li><code>1 &lt;= calls.length &lt;= 10</code></li>
	<li><code>1 &lt;= calls[i].length &lt;= 100</code></li>
	<li><code>2 &lt;= JSON.stringify(calls).length &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 包装后的函数只应生效一次。若无标志位，每次都会再进原函数。
>
> 闭包布尔 $\textit{called}$ 在首次调用后置位，其后直接返回 `undefined`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The wrapper must run the original function only once. Without a flag, every call would enter it again.
>
> A closed-over $\textit{called}$ flips after the first invocation; later calls return `undefined`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 once(fn)"]) --> A["闭包初始化标志位 called = false"]
    A --> B["返回包装函数 wrapper(...args)"]
    B --> C{"!called 成立?"}
    C -->|"是"| D["置 called = true，调用并返回 fn(...args)"]
    C -->|"否"| Z(["直接返回 undefined"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2666 Allow One Function Call.js](./2666%20Allow%20One%20Function%20Call.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/allow-one-function-call/description/
 */

/**
 * @param {Function} fn
 * @return {Function}
 */
var once = function (fn) {
    let called = false;
    return function (...args) {
        if (!called) {
            called = true;
            return fn(...args);
        }
    };
};

/**
 * let fn = (a,b,c) => (a + b + c)
 * let onceFn = once(fn)
 *
 * onceFn(1,2,3); // 6
 * onceFn(2,3,6); // returns undefined without calling fn
 */
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2666](https://leetcode.cn/problems/allow-one-function-call/description/) · [LeetCode #2666](https://leetcode.com/problems/allow-one-function-call/description/)。
