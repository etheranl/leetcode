# [2627. 函数防抖 (Debounce)](https://leetcode.cn/problems/debounce/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/debounce/description/) · [LeetCode 英文题面](https://leetcode.com/problems/debounce/description/) | 源码：[JavaScript](./2627%20Debounce.js)

## 题目描述

<p>请你编写一个函数，接收参数为另一个函数和一个以毫秒为单位的时间 <code>t</code> ，并返回该函数的&nbsp;<b>函数防抖&nbsp;</b>后的结果。</p>

<p><b>函数防抖 </b>方法是一个函数，它的执行被延迟了 <code>t</code> 毫秒，如果在这个时间窗口内再次调用它，它的执行将被取消。你编写的防抖函数也应该接收传递的参数。</p>

<p>例如，假设 <code>t = 50ms</code> ，函数分别在 <code>30ms</code> 、 <code>60ms</code> 和 <code>100ms</code> 时调用。前两个函数调用将被取消，第三个函数调用将在 <code>150ms</code> 执行。如果改为 <code>t = 35ms</code> ，则第一个调用将被取消，第二个调用将在 <code>95ms</code> 执行，第三个调用将在 <code>135ms</code> 执行。</p>

<p><img alt="Debounce Schematic" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2600-2699/2627.Debounce/images/screen-shot-2023-04-08-at-11048-pm.png" style="width: 800px; height: 242px;" /></p>

<p>上图展示了了防抖函数是如何转换事件的。其中，每个矩形表示 100ms，反弹时间为 400ms。每种颜色代表一组不同的输入。</p>

<p>请在不使用 lodash 的 <code>_.debounce()</code> 函数的前提下解决该问题。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
t = 50
calls = [
&nbsp; {"t": 50, inputs: [1]},
&nbsp; {"t": 75, inputs: [2]}
]
<b>输出：</b>[{"t": 125, inputs: [2]}]
<strong>解释：</strong>
let start = Date.now();
function log(...inputs) { 
&nbsp; console.log([Date.now() - start, inputs ])
}
const dlog = debounce(log, 50);
setTimeout(() =&gt; dlog(1), 50);
setTimeout(() =&gt; dlog(2), 75);

第一次调用被第二次调用取消，因为第二次调用发生在 100ms 之前
第二次调用延迟 50ms，在 125ms 执行。输入为 (2)。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
t = 20
calls = [
&nbsp; {"t": 50, inputs: [1]},
&nbsp; {"t": 100, inputs: [2]}
]
<b>输出：</b>[{"t": 70, inputs: [1]}, {"t": 120, inputs: [2]}]
<strong>解释：</strong>
第一次调用延迟到 70ms。输入为 (1)。
第二次调用延迟到 120ms。输入为 (2)。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>
t = 150
calls = [
&nbsp; {"t": 50, inputs: [1, 2]},
&nbsp; {"t": 300, inputs: [3, 4]},
&nbsp; {"t": 300, inputs: [5, 6]}
]
<b>输出：</b>[{"t": 200, inputs: [1,2]}, {"t": 450, inputs: [5, 6]}]
<strong>解释：</strong>
第一次调用延迟了 150ms，运行时间为 200ms。输入为 (1, 2)。
第二次调用被第三次调用取消
第三次调用延迟了 150ms，运行时间为 450ms。输入为 (5, 6)。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= t &lt;= 1000</code></li>
	<li><code>1 &lt;= calls.length &lt;= 10</code></li>
	<li><code>0 &lt;= calls[i].t &lt;= 1000</code></li>
	<li><code>0 &lt;= calls[i].inputs.length &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 连续触发时只应在安静 $t$ 毫秒后执行最后一次。若每次都立刻调用，无法合并抖动。
>
> 保存最近一次定时器：新调用先清除旧定时器再重新计时，到期后用最新参数调用原函数。
>
> 闭包同时保留 `this`，以便作为方法使用。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Bursts should collapse to one call $t$ milliseconds after the last trigger. Immediate invocation cannot coalesce.
>
> Keep the latest timer: a new call clears the previous one and restarts it, then invokes with the newest arguments.
>
> The closure also preserves `this` so the wrapper works as a method.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 debounce(fn, t)"]) --> A["初始化闭包定时器句柄 timeout"]
    A --> B["每次触发防抖包装函数接收 ...args"]
    B --> C{"旧定时器 timeout 是否存在?"}
    C -->|"是"| D["调用 clearTimeout(timeout) 取消旧任务"]
    C -->|"否"| E["新建 setTimeout 延时 t 毫秒执行 fn.apply"]
    D --> E
    E --> Z(["等待安静期结束触发最后一次调用"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2627 Debounce.js](./2627%20Debounce.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/debounce/description/
 */

/**
 * @param {Function} fn
 * @param {number} t milliseconds
 * @return {Function}
 */
function debounce(fn, t) {
    let timeout;
    return function(...args) {
        if (timeout !== undefined) {
            clearTimeout(timeout);
        }
        timeout = setTimeout(()=>{
            fn.apply(this, args);
        }, t);
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2627](https://leetcode.cn/problems/debounce/description/) · [LeetCode #2627](https://leetcode.com/problems/debounce/description/)。
