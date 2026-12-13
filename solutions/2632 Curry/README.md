# [2632. 柯里化 (Curry) 🔒](https://leetcode.cn/problems/curry/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/curry/description/) · [LeetCode 英文题面](https://leetcode.com/problems/curry/description/) | 源码：[JavaScript](./2632%20Curry.js)

## 题目描述

<p>请你编写一个函数，它接收一个其他的函数，并返回该函数的&nbsp;<strong>柯里化&nbsp;</strong>后的形式。</p>

<p><strong>柯里化&nbsp;</strong>函数的定义是接受与原函数相同数量或更少数量的参数，并返回另一个 <strong>柯里化</strong> 后的函数或与原函数相同的值。</p>

<p>实际上，当你调用原函数，如 <code>sum(1,2,3)</code>&nbsp;时，它将调用 <strong>柯里化</strong> 函数的某个形式，如 <code>csum(1)(2)(3)</code>， <code>csum(1)(2,3)</code>， <code>csum(1,2)(3)</code>，或 <code>csum(1,2,3)</code> 。所有调用 <strong>柯里化</strong> 函数的方法都应该返回与原始函数相同的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
fn = function sum(a, b, c) { return a + b + c; }
inputs = [[1],[2],[3]]
<b>输出：</b>6
<strong>解释：</strong>
执行的代码是：
const curriedSum = curry(fn);
curriedSum(1)(2)(3) === 6;
curriedSum(1)(2)(3) 应该返回像原函数 sum(1, 2, 3) 一样的值。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
fn = function sum(a, b, c) { return a + b + c; }
inputs = [[1,2],[3]]]
<b>输出：</b>6
<strong>解释：</strong>
curriedSum(1, 2)(3) 应该返回像原函数 sum(1, 2, 3) 一样的值。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>
fn = function sum(a, b, c) { return a + b + c; }
inputs = [[],[],[1,2,3]]
<b>输出：</b>6
<strong>解释：</strong>
你应该能够以任何方式传递参数，包括一次性传递所有参数或完全不传递参数。
curriedSum()()(1, 2, 3) 应该返回像原函数 sum(1, 2, 3) 一样的值。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>
fn = function life() { return 42; }
inputs = [[]]
<b>输出：</b>42
<strong>解释：</strong>
柯里化一个没有接收参数，没做有效操作的函数。
curriedLife() === 42
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= inputs.length &lt;= 1000</code></li>
	<li><code>0 &lt;= inputs[i][j] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= fn.length &lt;= 1000</code></li>
	<li><code>inputs.flat().length == fn.length</code></li>
	<li><code>函数参数需要被显式定义</code></li>
	<li>如果&nbsp;<code>fn.length &gt; 0</code>&nbsp;则最后一个数组&nbsp;<code>inputs</code>&nbsp;不为空</li>
	<li>如果&nbsp;<code>fn.length === 0</code>&nbsp;则&nbsp;<code>inputs.length === 1</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 参数可分若干次传入，凑满原函数 arity 后再求值。若每次都立即调用，无法支持 `csum(1)(2)` 这种形式。
>
> 比较已收集参数个数与 `fn.length`：不足则返回继续收集的函数，足够则一次展开调用。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Arguments may arrive in several calls and should evaluate only after the original arity is met. Immediate invocation cannot support `csum(1)(2)`.
>
> Compare collected arguments with `fn.length`: return another collector if short, otherwise apply the function once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标函数 fn"]) --> A["定义收集器 curried(...args)"]
    A --> B{"已收集个数 args.length ≥ fn.length?"}
    B -->|"是"| C(["立即展开执行并返回 fn(...args)"])
    B -->|"否"| D["返回新函数拼接后续参数 (...nextArgs)"]
    D --> E["递归调用 curried(...args, ...nextArgs)"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2632 Curry.js](./2632%20Curry.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/curry/description/
 */

function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }
        return (...nextArgs)=>curried(...args, ...nextArgs);
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2632](https://leetcode.cn/problems/curry/description/) · [LeetCode #2632](https://leetcode.com/problems/curry/description/)。
