# [2805. 自定义间隔 (Custom Interval) 🔒](https://leetcode.cn/problems/custom-interval/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/custom-interval/description/) · [LeetCode 英文题面](https://leetcode.com/problems/custom-interval/description/) | 源码：[JavaScript](./2805%20Custom%20Interval.js)

## 题目描述

<p><strong>函数</strong>&nbsp;<code>customInterval</code></p>

<p>给定一个函数 <code>fn</code>、一个数字 <code>delay</code> 和一个数字 <code>period</code>，返回一个数字 <code>id</code>。<code>customInterval</code> 是一个函数，它应该根据公式 <code>delay + period * count</code> 在间隔中执行提供的函数 <code>fn</code>，公式中的 <code>count</code> 表示从初始值 <code>0</code> 开始执行间隔的次数。</p>

<p><strong>函数</strong> <code>customClearInterval</code></p>

<p>给定 <code>id</code>。<code>id</code> 是从函数 <code>customInterval</code> 返回的值。<code>customClearInterval</code> 应该停止在间隔中执行提供的函数 <code>fn</code>。</p>

<p><strong>注意：</strong>在 Node.js 中，<code>setTimeout</code> 和 <code>setInterval</code> 函数返回一个对象，而不是一个数字。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：</strong>delay = 50, period = 20, stopTime = 225
<strong>输出：</strong>[50,120,210]
<strong>解释：</strong>
const t = performance.now()&nbsp;&nbsp;
const result = []
&nbsp; &nbsp; &nbsp; &nbsp;&nbsp;
const fn = () =&gt; {
    result.push(Math.floor(performance.now() - t))
}
const id = customInterval(fn, delay, period)
        
setTimeout(() =&gt; {
    customClearInterval(id)
}, 225)

50 + 20 * 0 = 50 // 50ms - 第一个函数调用
50 + 20&nbsp;* 1 = 70 // 50ms + 70ms = 120ms - 第二个函数调用
50 + 20 * 2 = 90 // 50ms + 70ms + 90ms = 210ms - 第三个函数调用
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>delay = 20, period = 20, stopTime = 150
<strong>输出：</strong>[20,60,120]
<strong>解释：</strong>
20 + 20 * 0 = 20 // 20ms - 第一个函数调用
20 + 20&nbsp;* 1 = 40 // 20ms + 40ms = 60ms - 第二个函数调用
20 + 20 * 2 = 60 // 20ms + 40ms + 60ms = 120ms - 第三个函数调用
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>delay = 100, period = 200, stopTime = 500
<strong>输出：</strong>[100,400]
<strong>解释：</strong>
100 + 200 * 0 = 100 // 100ms - 第一个函数调用
100 + 200&nbsp;* 1 = 300 // 100ms + 300ms = 400ms - 第二个函数调用
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>20 &lt;= delay, period &lt;= 250</code></li>
	<li><code>20 &lt;= stopTime &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 第 $\textit{count}$ 次触发的等待为 $\textit{delay}+\textit{period}\cdot \textit{count}$，并非固定周期，`setInterval` 无法直接表达。用递归 `setTimeout` 在每次回调后按当前 $\textit{count}$ 计算下一次延迟，并以映射保存标识，从而 `customClearInterval` 可以取消尚未触发的定时器。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The wait before the $\textit{count}$-th firing is $\textit{delay}+\textit{period}\cdot \textit{count}$, so a constant-period `setInterval` does not apply. Recursively schedule `setTimeout` with that delay, store the handle in a map keyed by an identifier, and let `customClearInterval` cancel the pending timeout.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 customInterval(fn, delay, period)"]) --> A["初始化 count = 0 与唯一 id"]
    A --> B["按 delay + period × count 设 setTimeout"]
    B --> C["将定时器句柄存入 intervalMap[id]"]
    C --> D["到时执行 fn，count 加 1 并递归调度"]
    D --> B
    C --> E["customClearInterval(id) 查表 clearTimeout"]
    E --> Z(["返回 id 或取消后续调度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2805 Custom Interval.js](./2805%20Custom%20Interval.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/custom-interval/description/
 */

const intervalMap = new Map();
function customInterval(fn, delay, period) {
    let count = 0;
    function recursiveTimeout() {
        intervalMap.set(id, setTimeout(()=>{
            fn();
            count++;
            recursiveTimeout();
        }, delay + period * count));
    }
    const id = Date.now();
    recursiveTimeout();
    return id;
}
function customClearInterval(id) {
    if (intervalMap.has(id)) {
        clearTimeout(intervalMap.get(id));
        intervalMap.delete(id);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2805](https://leetcode.cn/problems/custom-interval/description/) · [LeetCode #2805](https://leetcode.com/problems/custom-interval/description/)。
