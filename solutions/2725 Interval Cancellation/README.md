# [2725. 间隔取消 (Interval Cancellation)](https://leetcode.cn/problems/interval-cancellation/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/interval-cancellation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/interval-cancellation/description/) | 源码：[JavaScript](./2725%20Interval%20Cancellation.js)

## 题目描述

<p>现给定一个函数 <code>fn</code>，一个参数数组 <code>args</code> 和一个时间间隔 <code>t</code>，返回一个取消函数 <code>cancelFn</code>。</p>

<p>在经过 <code>cancelTimeMs</code> 毫秒的延迟后，将调用返回的取消函数 <code>cancelFn</code>。</p>

<pre>
setTimeout(cancelFn, cancelTimeMs)
</pre>

<p>函数 <code>fn</code> 应立即使用参数 <code>args</code> 调用，然后每隔 <code>t</code> 毫秒调用一次，直到在 <code>cancelTimeMs</code> 毫秒时调用 <code>cancelFn</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>fn = (x) =&gt; x * 2, args = [4], t = 35, cancelT = 190
<b>输出：</b>
[
   {"time": 0, "returned": 8},
   {"time": 35, "returned": 8},
   {"time": 70, "returned": 8},
   {"time": 105, "returned": 8},
   {"time": 140, "returned": 8},
   {"time": 175, "returned": 8}
]
<strong>解释：</strong> 
const cancelTimeMs = 190;
const cancelFn = cancellable((x) =&gt; x * 2, [4], 35);
setTimeout(cancelFn, cancelTimeMs);

每隔 35ms，调用 fn(4)。直到 t=190ms，然后取消。
第一次调用 fn 是在 0ms。fn(4) 返回 8。
第二次调用 fn 是在 35ms。fn(4) 返回 8。
第三次调用 fn 是在 70ms。fn(4) 返回 8。
第四次调用 fn 是在&nbsp;105ms。fn(4) 返回 8。
第五次调用 fn 是在 140ms。fn(4) 返回 8。
第六次调用 fn 是在 175ms。fn(4) 返回 8。
在 t=190ms 时取消
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>fn = (x1, x2) =&gt; (x1 * x2), args = [2, 5], t = 30, cancelT = 165
<strong>输出：</strong> 
[
   {"time": 0, "returned": 10},
   {"time": 30, "returned": 10},
   {"time": 60, "returned": 10},
   {"time": 90, "returned": 10},
   {"time": 120, "returned": 10},
   {"time": 150, "returned": 10}
]
<strong>解释：</strong>
const cancelTimeMs = 165; 
const cancelFn = cancellable((x1, x2) =&gt; (x1 * x2), [2, 5], 30) 
setTimeout(cancelFn, cancelTimeMs)

每隔 30ms，调用 fn(2, 5)。直到 t=165ms，然后取消。
第一次调用 fn 是在 0ms
第二次调用 fn 是在 30ms
第三次调用 fn 是在 60ms
第四次调用 fn 是在&nbsp;90ms
第五次调用 fn 是在 120ms
第六次调用 fn 是在 150ms
在 165ms 取消
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>fn = (x1, x2, x3) =&gt; (x1 + x2 + x3), args = [5, 1, 3], t = 50, cancelT = 180
<b>输出：</b>
[
   {"time": 0, "returned": 9},
   {"time": 50, "returned": 9},
   {"time": 100, "returned": 9},
   {"time": 150, "returned": 9}
]
<b>解释：</b>
const cancelTimeMs = 180;
const cancelFn = cancellable((x1, x2, x3) =&gt; (x1 + x2 + x3), [5, 1, 3], 50)
setTimeout(cancelFn, cancelTimeMs)

每隔 50ms，调用 fn(5, 1, 3)。直到 t=180ms，然后取消。
第一次调用 fn 是在 0ms
第二次调用 fn 是在 50ms
第三次调用 fn 是在 100ms
第四次调用 fn 是在&nbsp;150ms
在 180ms 取消
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>fn</code> 是一个函数</li>
	<li><code>args</code> 是一个有效的 JSON 数组</li>
	<li><code>1 &lt;= args.length &lt;= 10</code></li>
	<li><code><font face="monospace">30 &lt;= t &lt;= 100</font></code></li>
	<li><code><font face="monospace">10 &lt;= cancelT &lt;= 500</font></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要立即执行一次 $fn$，此后每隔 $t$ 毫秒再执行，并允许随时取消。只用 $\textit{setTimeout}$ 递归预约，取消时要清掉下一拍，逻辑更绕。
>
> 先同步调用一次，再用 $\textit{setInterval}$ 重复同一调用；返回的函数对同一句柄 $\textit{clearInterval}$，即可停掉后续触发。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Call $fn$ immediately, then every $t$ milliseconds, and allow cancel at any time. Chaining $\textit{setTimeout}$ would require clearing the next tick by hand.
>
> Invoke once synchronously, then $\textit{setInterval}$ the same call. The returned function $\textit{clearInterval}$s that handle and stops further firings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 fn, args 与周期 t"]) --> A["立即同步调用一次 fn(...args)"]
    A --> B["调用 setInterval 注册每 t 毫秒的周期任务"]
    B --> C["保存定时器句柄 time 并返回取消函数"]
    C --> D["调用取消函数时执行 clearInterval(time)"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2725 Interval Cancellation.js](./2725%20Interval%20Cancellation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/interval-cancellation/description/
 */

/**
 * @param {Function} fn
 * @param {Array} args
 * @param {number} t
 * @return {Function}
 */
function cancellable(fn, args, t) {
    fn(...args);
    const time = setInterval(()=>fn(...args), t);
    return ()=>clearInterval(time);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2725](https://leetcode.cn/problems/interval-cancellation/description/) · [LeetCode #2725](https://leetcode.com/problems/interval-cancellation/description/)。
