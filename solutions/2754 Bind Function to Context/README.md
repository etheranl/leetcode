# [2754. 将函数绑定到上下文 (Bind Function to Context) 🔒](https://leetcode.cn/problems/bind-function-to-context/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/bind-function-to-context/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bind-function-to-context/description/) | 源码：[JavaScript](./2754%20Bind%20Function%20to%20Context.js)

## 题目描述

<p>编写一个所有函数都支持的方法&nbsp;<code>bindPolyfill</code> 。当 <code>bindPolyfill</code> 方法被调用并传递了一个对象 <code>obj</code> 时，该对象将成为函数的 <code>this</code> 上下文。</p>

<p>例如，如果你有以下代码：</p>

<pre>
function f() {
  console.log('My context is ' + this.ctx);
}
f();
</pre>

<p>&nbsp;它的输出是 <code>"My context is undefined"</code> 。然而，如果你绑定了该函数：</p>

<pre>
function f() {
  console.log('My context is ' + this.ctx);
}
const boundFunc = f.boundPolyfill({ "ctx": "My Object" })
boundFunc();
</pre>

<p>它的输出应为 <code>"My context is My Object"</code> 。</p>

<p>你可以假设传递给 <code>bindPolyfill</code> 方法的是一个非空对象。</p>

<p>请在不使用内置的 <code>Function.bind</code> 方法的情况下解决该问题。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>
fn = function f(multiplier) { 
&nbsp; return this.x * multiplier; 
}
obj = {"x": 10}
inputs = [5]
<b>输出：</b>50
<strong>解释：</strong>
const boundFunc = f.bindPolyfill({"x": 10});
boundFunc(5); // 50
传递了一个乘数 5 作为参数。 
上下文设置为 <code>{"x": 10}</code>。 
将这两个数字相乘得到 50。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
fn = function speak() { 
&nbsp; return "My name is " + this.name; 
}
obj = {"name": "Kathy"}
inputs = []
<b>输出：</b>"My name is Kathy"
<strong>解释：</strong>
const boundFunc = f.bindPolyfill({"name": "Kathy"});
boundFunc(); // "My name is Kathy"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obj</code> 是一个非空对象</li>
	<li><code>0 &lt;= inputs.length &lt;= 100</code></li>
</ul>

<p>&nbsp;</p>
<b>你能在不使用任何内置方法的情况下解决这个问题吗？</b>

## 解题思路（中文）

### 方法一

> **思考**
>
> 实现 $\textit{bind}$：返回的函数以给定对象作为 $\textit{this}$ 调用原函数。包一层普通函数会丢掉箭头函数对 $\textit{this}$ 的词法绑定需求，这里要用显式 $\textit{call}$。
>
> 在原型上返回箭头函数，内部 $\textit{this}.\textit{call}(\textit{obj}, ...\textit{args})$，这样无论外层如何调用，绑定对象都固定为 $\textit{obj}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Implement $\textit{bind}$: the returned function should invoke the original with a given $\textit{this}$. A thin wrapper that relies on its own $\textit{this}$ would not lock the context.
>
> Install an arrow function on the prototype that $\textit{this}.\textit{call}$s $\textit{obj}$ with the forwarded arguments, so the bound object stays $\textit{obj}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["在 Function.prototype 上定义 bindPolyfill(obj)"]) --> A["捕获外层词法 this（即原函数）"]
    A --> B["返回接收不定参数 (...args) 的箭头函数"]
    B --> C["调用时内部执行 this.call(obj, ...args)"]
    C --> Z(["返回绑定固定上下文后的执行结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2754 Bind Function to Context.js](./2754%20Bind%20Function%20to%20Context.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bind-function-to-context/description/
 */

Function.prototype.bindPolyfill = function(obj) {
    return (...args)=>{
        return this.call(obj, ...args);
    };
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2754](https://leetcode.cn/problems/bind-function-to-context/description/) · [LeetCode #2754](https://leetcode.com/problems/bind-function-to-context/description/)。
