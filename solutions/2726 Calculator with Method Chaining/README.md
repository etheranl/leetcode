# [2726. 使用方法链的计算器 (Calculator with Method Chaining)](https://leetcode.cn/problems/calculator-with-method-chaining/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/calculator-with-method-chaining/description/) · [LeetCode 英文题面](https://leetcode.com/problems/calculator-with-method-chaining/description/) | 源码：[JavaScript](./2726%20Calculator%20with%20Method%20Chaining.js)

## 题目描述

<p>设计一个类 <code>Calculator</code> 。该类应提供加法、减法、乘法、除法和乘方等数学运算功能。同时，它还应支持连续操作的方法链式调用。<code>Calculator</code> 类的构造函数应接受一个数字作为 <code>result</code> 的初始值。</p>

<p>你的 <code>Calculator</code> 类应包含以下方法：</p>

<ul>
	<li><code>add</code> - 将给定的数字 <code>value</code> 与 <code>result</code> 相加，并返回更新后的 <code>Calculator</code> 对象。</li>
	<li><code>subtract</code> - 从 <code>result</code> 中减去给定的数字 <code>value</code>&nbsp;，并返回更新后的 <code>Calculator</code> 对象。</li>
	<li><code>multiply</code> - 将 <code>result</code> 乘以给定的数字 <code>value</code> ，并返回更新后的&nbsp;<code>Calculator</code> 对象。</li>
	<li><code>divide</code> - 将 <code>result</code> 除以给定的数字 <code>value</code> ，并返回更新后的&nbsp;<code>Calculator</code> 对象。如果传入的值为 <code>0</code> ，则抛出错误 <code>"Division by zero is not allowed"</code> 。</li>
	<li><code>power</code> - 计算 <code>result</code> 的幂，指数为给定的数字 <code>value</code> ，并返回更新后的&nbsp;<code>Calculator</code> 对象。（<code>result = result ^ value</code> ）</li>
	<li><code>getResult</code> - 返回 <code>result</code> 的值。</li>
</ul>

<p>结果与实际结果相差在 <code>10<sup>-5</sup></code><sup>&nbsp;</sup>范围内的解被认为是正确的。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>actions = ["Calculator", "add", "subtract", "getResult"], 
values = [10, 5, 7]
<b>输出：</b>8
<b>解释：</b>
new Calculator(10).add(5).subtract(7).getResult() // 10 + 5 - 7 = 8
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>actions = ["Calculator", "multiply", "power", "getResult"], 
values = [2, 5, 2]
<b>输出：</b>100
<b>解释：</b>
new Calculator(2).multiply(5).power(2).getResult() // (2 * 5) ^ 2 = 100
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>actions = ["Calculator", "divide", "getResult"], 
values = [20, 0]
<b>输出：</b>"Division by zero is not allowed"
<b>解释：</b>
new Calculator(20).divide(0).getResult() // 20 / 0 

由于不能除以零，因此应抛出错误。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>actions</code>&nbsp;是一个有效的 JSON 字符串数组</li>
	<li><code>values</code>&nbsp;是一个有效的 JSON 字符串数组</li>
	<li><code>2 &lt;= actions.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= values.length &lt;= 2 * 10<sup>4</sup>&nbsp;- 1</code></li>
	<li><code>actions[i]</code>&nbsp;是 "Calculator", "add", "subtract", "multiply", "divide", "power", 和 "getResult" 其中的元素</li>
	<li>第一个操作总是 "Calculator"</li>
	<li>最后一个操作总是&nbsp;"getResult"</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 计算器要在同一实例上连续加减乘除与幂运算，最后取出结果；除数为 $0$ 时抛出指定错误。每次运算若返回新对象，链式调用仍可用，但会丢失「一份状态」的语义。
>
> 内部保存当前值 $x$，每个运算更新 $x$ 并返回 $\textit{this}$； $\textit{divide}$ 在除数为 $0$ 时抛错。 $\textit{getResult}$ 读出 $x$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The calculator must chain add, subtract, multiply, divide, and power on one instance and expose the result; division by zero throws a fixed error. Returning a new object each time would still chain, but would not keep a single piece of state.
>
> Store the running value $x$, update it in each method, and return $\textit{this}$. $\textit{divide}$ throws when the divisor is $0$. $\textit{getResult}$ reads $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 Calculator(value)"]) --> A["内部维护当前状态 this.x = value"]
    A --> B{"调用链式运算方法?"}
    B -->|"加/减/乘/幂"| C["更新 this.x 后返回 this"]
    B -->|"divide(v)"| D{"v == 0?"}
    D -->|"是"| Z1(["抛出除以零异常"])
    D -->|"否"| C
    B -->|"getResult()"| Z2(["返回最终结果 this.x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2726 Calculator with Method Chaining.js](./2726%20Calculator%20with%20Method%20Chaining.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/calculator-with-method-chaining/description/
 */

class Calculator {
    x;
    constructor(value){
        this.x = value;
    }
    add(value) {
        this.x += value;
        return this;
    }
    subtract(value) {
        this.x -= value;
        return this;
    }
    multiply(value) {
        this.x *= value;
        return this;
    }
    divide(value) {
        if (value === 0) {
            throw new Error('Division by zero is not allowed');
        }
        this.x /= value;
        return this;
    }
    power(value) {
        this.x **= value;
        return this;
    }
    getResult() {
        return this.x;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2726](https://leetcode.cn/problems/calculator-with-method-chaining/description/) · [LeetCode #2726](https://leetcode.com/problems/calculator-with-method-chaining/description/)。
