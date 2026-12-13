# [2715. 执行可取消的延迟函数 (Timeout Cancellation)](https://leetcode.cn/problems/timeout-cancellation/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/timeout-cancellation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/timeout-cancellation/description/) | 源码：[JavaScript](./2715%20Timeout%20Cancellation.js)

## 题目描述

<p>给定一个函数 <code>fn</code>&nbsp;，一个参数数组 <code>args</code> 和一个以毫秒为单位的超时时间 <code>t</code> ，返回一个取消函数 <code>cancelFn</code> 。</p>

<p>在 <code>cancelTimeMs</code>&nbsp;的延迟后，返回的取消函数 <code>cancelFn</code> 将被调用。</p>

<pre>
setTimeout(cancelFn, cancelTimeMs)
</pre>

<p>最初，函数 <code>fn</code> 的执行应该延迟 <code>t</code> 毫秒。</p>

<p>如果在 <code>t</code> 毫秒的延迟之前调用了函数 <code>cancelFn</code>，它应该取消 <code>fn</code> 的延迟执行。否则，如果在指定的延迟 <code>t</code> 内没有调用 <code>cancelFn</code>，则应执行 <code>fn</code>，并使用提供的 <code>args</code> 作为参数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<b>输入：</b>fn = (x) =&gt; x * 5, args = [2], t = 20
<b>输出：</b>[{"time": 20, "returned": 10}]
<b>解释：</b>
const cancelTimeMs = 50;
const cancelFn = cancellable((x) =&gt; x * 5, [2], 20);
setTimeout(cancelFn, cancelTimeMs);

取消操作被安排在延迟了 cancelTimeMs（50毫秒）后进行，这发生在 fn(2) 在20毫秒时执行之后。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>fn = (x) =&gt; x**2, args = [2], t = 100
<b>输出：</b>[]
<b>解释：</b>
const cancelTimeMs = 50;
const cancelFn = cancellable((x) =&gt; x**2, [2], 100);
setTimeout(cancelFn, cancelTimeMs);

取消操作被安排在延迟了 cancelTimeMs（50毫秒）后进行，这发生在 fn(2) 在100毫秒时执行之前，导致 fn(2) 从未被调用。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>fn = (x1, x2) =&gt; x1 * x2, args = [2,4], t = 30
<b>输出：</b>[{"time": 30, "returned": 8}]
<b>解释：</b>
const cancelTimeMs = 100;
const cancelFn = cancellable((x1, x2) =&gt; x1 * x2, [2,4], 30);
setTimeout(cancelFn, cancelTimeMs);

取消操作被安排在延迟了 cancelTimeMs（100毫秒）后进行，这发生在 fn(2,4) 在30毫秒时执行之后。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>fn</code> 是一个函数</li>
	<li><code>args</code> 是一个有效的 JSON 数组</li>
	<li><code>1 &lt;= args.length &lt;= 10</code></li>
	<li><code><font face="monospace">20 &lt;= t &lt;= 1000</font></code></li>
	<li><code><font face="monospace">10 &lt;= cancelTimeMs&nbsp;&lt;= 1000</font></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要在 $t$ 毫秒后调用 $fn$，并允许在触发前取消。若把取消做成轮询标志，定时器仍会到期。
>
> 用 $\textit{setTimeout}$ 预约调用，返回的取消函数对同一句柄 $\textit{clearTimeout}$。取消发生在触发之后则定时器已执行，符合「超时后取消无效」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must invoke $fn$ after $t$ milliseconds and allow a cancel before it fires. A polled flag would still let the timer expire.
>
> $\textit{setTimeout}$ schedules the call; the returned cancel function $\textit{clearTimeout}$s the same handle. A cancel after firing is a no-op, as required.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 fn, args 与延迟 t"]) --> A["调用 setTimeout(() → fn(...args), t)"]
    A --> B["保存返回的定时器句柄 timer"]
    B --> C["构造并返回取消函数 cancelFn"]
    C --> D{"在 t 毫秒前调用 cancelFn?"}
    D -->|"是"| E["执行 clearTimeout(timer) 取消任务"]
    D -->|"否"| Z(["到期自动执行 fn(...args)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2715 Timeout Cancellation.js](./2715%20Timeout%20Cancellation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/timeout-cancellation/description/
 */

/**
 * @param {Function} fn
 * @param {Array} args
 * @param {number} t
 * @return {Function}
 */
var cancellable = function (fn, args, t) {
    const timer = setTimeout(() => fn(...args), t);
    return () => {
        clearTimeout(timer);
    };
};

/**
 *  const result = []
 *
 *  const fn = (x) => x * 5
 *  const args = [2], t = 20, cancelT = 50
 *
 *  const start = performance.now()
 *
 *  const log = (...argsArr) => {
 *      const diff = Math.floor(performance.now() - start);
 *      result.push({"time": diff, "returned": fn(...argsArr))
 *  }
 *
 *  const cancel = cancellable(log, args, t);
 *
 *  const maxT = Math.max(t, cancelT)
 *
 *  setTimeout(() => {
 *     cancel()
 *  }, cancelT)
 *
 *  setTimeout(() => {
 *     console.log(result) // [{"time":20,"returned":10}]
 *  }, maxT + 15)
 */
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2715](https://leetcode.cn/problems/timeout-cancellation/description/) · [LeetCode #2715](https://leetcode.com/problems/timeout-cancellation/description/)。
