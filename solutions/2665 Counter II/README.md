# [2665. 计数器 II (Counter II)](https://leetcode.cn/problems/counter-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/counter-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/counter-ii/description/) | 源码：[JavaScript](./2665%20Counter%20II.js)

## 题目描述

<p>请你写一个函数&nbsp;<code>createCounter</code>。这个函数接收一个初始的整数值 <code>init</code>。并返回一个包含三个函数的对象。</p>

<p>这三个函数是：</p>

<ul>
	<li><code>increment()</code>&nbsp;将当前值加 1 并返回。</li>
	<li><code>decrement()</code>&nbsp;将当前值减 1 并返回。</li>
	<li><code>reset()</code>&nbsp;将当前值设置为 <code>init</code> 并返回。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>init = 5, calls = ["increment","reset","decrement"]
<strong>输出：</strong>[6,5,4]
<strong>解释：</strong>
const counter = createCounter(5);
counter.increment(); // 6
counter.reset(); // 5
counter.decrement(); // 4
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>init = 0, calls = ["increment","increment","decrement","reset","reset"]
<strong>输出：</strong>[1,2,1,0,0]
<strong>解释：</strong>
const counter = createCounter(0);
counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1
counter.reset(); // 0
counter.reset(); // 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-1000 &lt;= init &lt;= 1000</code></li>
	<li><code>0 &lt;= calls.length &lt;= 1000</code></li>
	<li><code>calls[i]</code> 是 “increment”、“decrement” 和 “reset” 中的一个</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要增减与复位三个操作共享同一计数。三个全局函数会冲突，闭包内的 $\textit{val}$ 把状态关在实例里。
>
> `increment`/`decrement` 改 $\textit{val}$ 并返回新值，`reset` 写回初始 $\textit{init}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Increment, decrement, and reset must share one counter. Separate globals would collide; a closed-over $\textit{val}$ keeps state per instance.
>
> `increment`/`decrement` update $\textit{val}$ and return it; `reset` writes the original $\textit{init}$ back.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 createCounter(init)"]) --> A["闭包保存内部状态 val = init"]
    A --> B{"调用哪个方法?"}
    B -->|"increment"| C["执行 ++val 并返回新值"]
    B -->|"decrement"| D["执行 --val 并返回新值"]
    B -->|"reset"| E["重置 val = init 并返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2665 Counter II.js](./2665%20Counter%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/counter-ii/description/
 */

/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
function createCounter(init) {
    let val = init;
    return {
        increment () {
            return ++val;
        },
        decrement () {
            return --val;
        },
        reset () {
            return val = init;
        }
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2665](https://leetcode.cn/problems/counter-ii/description/) · [LeetCode #2665](https://leetcode.com/problems/counter-ii/description/)。
