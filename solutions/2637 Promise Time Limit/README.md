# [2637. 有时间限制的 Promise 对象 (Promise Time Limit)](https://leetcode.cn/problems/promise-time-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/promise-time-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/promise-time-limit/description/) | 源码：[JavaScript](./2637%20Promise%20Time%20Limit.js)

## 题目描述

<p>请你编写一个函数，它接受一个异步函数 <code>fn</code>&nbsp;和一个以毫秒为单位的时间 <code>t</code>。它应根据限时函数返回一个有 <strong>限时</strong> 效果的函数。函数 <code>fn</code> 接受提供给 <strong>限时</strong> 函数的参数。</p>

<p><strong>限时</strong> 函数应遵循以下规则：</p>

<ul>
	<li>如果 <code>fn</code> 在 <code>t</code> 毫秒的时间限制内完成，<strong>限时</strong> 函数应返回结果。</li>
	<li>如果 <code>fn</code> 的执行超过时间限制，<strong>限时&nbsp;</strong>函数应拒绝并返回字符串 <code>"Time Limit Exceeded"</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：</strong>
fn = async (n) =&gt; { 
&nbsp; await new Promise(res =&gt; setTimeout(res, 100)); 
&nbsp; return n * n; 
}
inputs = [5]
t = 50
<strong>输出：</strong>{"rejected":"Time Limit Exceeded","time":50}
<strong>解释：</strong>
const limited = timeLimit(fn, t)
const start = performance.now()
let result;
try {
&nbsp; &nbsp;const res = await limited(...inputs)
&nbsp; &nbsp;result = {"resolved": res, "time": Math.floor(performance.now() - start)};
} catch (err) {
&nbsp;  result = {"rejected": err, "time": Math.floor(performance.now() - start)};
}
console.log(result) // 输出结果
<b>
</b>提供的函数设置在 100ms 后执行完成，但是设置的超时时间为 50ms，所以在 t=50ms 时拒绝因为达到了超时时间。
</pre>

<p><b>示例 2：</b></p>

<pre>
<strong>输入：</strong>
fn = async (n) =&gt; { 
&nbsp; await new Promise(res =&gt; setTimeout(res, 100)); 
&nbsp; return n * n; 
}
inputs = [5]
t = 150
<strong>输出：</strong>{"resolved":25,"time":100}
<strong>解释：</strong>
在 t=100ms 时执行 5*5=25 ，没有达到超时时间。
</pre>

<p><b>示例 3：</b></p>

<pre>
<strong>输入：</strong>
fn = async (a, b) =&gt; { 
&nbsp; await new Promise(res =&gt; setTimeout(res, 120)); 
&nbsp; return a + b; 
}
inputs = [5,10]
t = 150
<strong>输出：</strong>{"resolved":15,"time":120}
<strong>解释：</strong><b>
</b>在 t=120ms 时执行 5+10=15，没有达到超时时间。
</pre>

<p><b>示例 4：</b></p>

<pre>
<strong>输入：</strong>
fn = async () =&gt; { 
&nbsp; throw "Error";
}
inputs = []
t = 1000
<strong>输出：</strong>{"rejected":"Error","time":0}
<strong>解释：</strong>
此函数始终丢出 Error</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>0 &lt;= inputs.length &lt;= 10</code></li>
	<li><code>0 &lt;= t &lt;= 1000</code></li>
	<li><code>fn</code> 返回一个 Promise 对象</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 原函数若在 $t$ 毫秒内未完成须拒绝。单独 `await fn` 无法限时。
>
> `Promise.race` 让函数结果与超时拒绝竞争，先完成者决定包装后的 Promise。超时文案按题面固定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The wrapper must reject if the original function exceeds $t$ milliseconds. A bare `await fn` cannot time out.
>
> `Promise.race` pits the function against a rejecting timer; the first to settle wins. The rejection text is the required literal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入异步函数 fn 与时限 t"]) --> A["返回接收 ...args 的异步包装函数"]
    A --> B["启动原异步任务 p1 = fn(...args)"]
    A --> C["启动超时定时器 p2 在 t 毫秒后拒绝"]
    B --> D["调用 Promise.race([p1, p2]) 竞速"]
    C --> D
    D --> Z(["返回最先落定的结果或超时错误"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2637 Promise Time Limit.js](./2637%20Promise%20Time%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/promise-time-limit/description/
 */

/**
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
function timeLimit(fn, t) {
    return async function(...args) {
        return Promise.race([
            fn(...args),
            new Promise((_, reject)=>setTimeout(()=>reject('Time Limit Exceeded'), t))
        ]);
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2637](https://leetcode.cn/problems/promise-time-limit/description/) · [LeetCode #2637](https://leetcode.com/problems/promise-time-limit/description/)。
