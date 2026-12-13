# [2693. 使用自定义上下文调用函数 (Call Function with Custom Context)](https://leetcode.cn/problems/call-function-with-custom-context/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/call-function-with-custom-context/description/) · [LeetCode 英文题面](https://leetcode.com/problems/call-function-with-custom-context/description/) | 源码：[JavaScript](./2693%20Call%20Function%20with%20Custom%20Context.js)

## 题目描述

<p>增强所有函数，使其具有&nbsp;<code>callPolyfill</code>&nbsp;方法。该方法接受一个对象&nbsp;<code>obj</code>&nbsp;作为第一个参数，以及任意数量的附加参数。<code>obj</code>&nbsp;成为函数的&nbsp;<code>this</code>&nbsp;上下文。附加参数将传递给该函数（即&nbsp;<code>callPolyfill</code>&nbsp;方法所属的函数）。</p>

<p>例如，如果有以下函数：</p>

<pre>
function tax(price, taxRate) {
  const totalCost = price * (1 + taxRate);
&nbsp; console.log(`The cost of ${this.item} is ${totalCost}`);
}
</pre>

<p>调用&nbsp;<code>tax(10, 0.1)</code>&nbsp;将输出&nbsp;<code>"The cost of undefined is 11"</code>&nbsp;。这是因为&nbsp;<code>this</code>&nbsp;上下文未定义。</p>

<p>然而，调用&nbsp;<code>tax.callPolyfill({item: "salad"}, 10, 0.1)</code>&nbsp;将输出&nbsp;<code>"The cost of salad is 11"</code>&nbsp;。<code>this</code>&nbsp;上下文被正确设置，函数输出了适当的结果。</p>

<p>请在不使用内置的&nbsp;<code>Function.call</code>&nbsp;方法的情况下解决这个问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>
fn = function add(b) {
  return this.a + b;
}
args = [{"a": 5}, 7]
<b>输出：</b>12
<strong>解释：</strong>
fn.callPolyfill({"a": 5}, 7); // 12
<code>callPolyfill </code>将 "this" 上下文设置为 <code>{"a": 5} </code>，并将 7 作为参数传递。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
fn = function tax(price, taxRate) { 
&nbsp;return `The cost of the ${this.item} is ${price * taxRate}`; 
}
args = [{"item": "burger"}, 10, 1,1]
<b>输出：</b>"The cost of the burger is 11"
<b>解释：</b><code>callPolyfill </code>将 "this" 上下文设置为 <code>{"item": "burger"} </code>，并将 10 和 1.1 作为附加参数传递。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul style="list-style-type:square;">
	<li><code><font face="monospace">typeof args[0] == 'object' and args[0] != null</font></code></li>
	<li><code>1 &lt;= args.length &lt;= 100</code></li>
	<li><code>2 &lt;= JSON.stringify(args[0]).length &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要实现 `call`：以给定对象为 `this` 执行函数。手动挂临时属性会污染对象。`bind(context)` 产生绑定函数后再传入剩余参数，即可复用引擎的 `this` 绑定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must implement `call`: run the function with a given `this`. Hanging a temporary property would mutate the object. `bind(context)` builds a bound function; applying the remaining arguments reuses the engine's `this` binding.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 fn.callPolyfill(context, ...args)"]) --> A["调用 this.bind(context) 绑定目标 this"]
    A --> B["将剩余实参 ...args 传入绑定后的新函数"]
    B --> C["在目标上下文中执行原函数逻辑"]
    C --> Z(["返回函数执行结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2693 Call Function with Custom Context.js](./2693%20Call%20Function%20with%20Custom%20Context.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/call-function-with-custom-context/description/
 */

/**
 * @param {Object} context
 * @param {Array} args
 * @return {null|boolean|number|string|Array|Object}
 */
Function.prototype.callPolyfill = function(context, ...args) {
    const fn = this.bind(context);
    return fn(...args);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2693](https://leetcode.cn/problems/call-function-with-custom-context/description/) · [LeetCode #2693](https://leetcode.com/problems/call-function-with-custom-context/description/)。
