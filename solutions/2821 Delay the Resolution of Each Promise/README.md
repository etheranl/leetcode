# [2821. 延迟每个 Promise 对象的解析 (Delay the Resolution of Each Promise) 🔒](https://leetcode.cn/problems/delay-the-resolution-of-each-promise/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/delay-the-resolution-of-each-promise/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delay-the-resolution-of-each-promise/description/) | 源码：[JavaScript](./2821%20Delay%20the%20Resolution%20of%20Each%20Promise.js)

## 题目描述

<p>给定一个函数数组 <code>functions</code> 和一个数字 <code>ms</code>，返回一个新的函数数组。</p>

<ul>
	<li><code>functions</code> 是一个返回 Promise 对象的函数数组。</li>
	<li><code>ms</code> 表示延迟的时间，以毫秒为单位。它决定了在新数组中的每个函数返回的 Promise 在解析之前等待的时间。</li>
</ul>

<p>新数组中的每个函数应该返回一个 Promise 对象，在延迟了 <code>ms</code> 毫秒后解析，保持原始 <code>functions</code> 数组中的顺序。<code>delayAll</code> 函数应确保从 <code>functions</code> 中的每个 Promise 都被延迟执行，形成返回延迟的 Promise 的函数的新数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
functions = [
&nbsp;  () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 30))
], 
ms = 50
<b>输出：</b>[80]
<b>解释：</b>数组中的 Promise 在 30 毫秒后解析，但被延迟了 50 毫秒，所以总共延迟了 30 毫秒 + 50 毫秒 = 80 毫秒。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
functions = [
&nbsp;   () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 50)),
&nbsp;   () =&gt; new Promise((resolve) =&gt; setTimeout(resolve, 80))
], 
ms = 70
<b>输出：</b>[120,150]
<b>解释：</b>数组中的 Promise 在 50 毫秒和 80 毫秒后解析，但它们被延迟了 70 毫秒，所以总共延迟了 50 毫秒 + 70 毫秒 = 120 毫秒 和 80 毫秒 + 70 毫秒 = 150 毫秒。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>functions</code>&nbsp;是一个返回 Promise 对象的函数数组</li>
	<li><code>10 &lt;= ms &lt;= 500</code></li>
	<li><code>1 &lt;= functions.length &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要让每个函数在 $ms$ 毫秒之后才开始执行。先 `await` 定时器再调用原函数，用 `map` 包一层即可，不必改动原函数内部。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each function should start only after $ms$ milliseconds. Map every function to an async wrapper that awaits a timer and then calls the original, leaving the original body unchanged.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入函数数组 functions 与延迟 ms"]) --> A["使用 map 遍历每个函数 fn"]
    A --> B["返回一个新的 async 包装函数"]
    B --> C["内部先 await setTimeout(resolve, ms)"]
    C --> D["等待完成后再执行并返回 fn()"]
    D --> Z(["返回包装后的函数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2821 Delay the Resolution of Each Promise.js](./2821%20Delay%20the%20Resolution%20of%20Each%20Promise.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delay-the-resolution-of-each-promise/description/
 */

function delayAll(functions, ms) {
    return functions.map((fn)=>{
        return async function() {
            await new Promise((resolve)=>setTimeout(resolve, ms));
            return fn();
        };
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2821](https://leetcode.cn/problems/delay-the-resolution-of-each-promise/description/) · [LeetCode #2821](https://leetcode.com/problems/delay-the-resolution-of-each-promise/description/)。
