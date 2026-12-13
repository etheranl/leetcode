# [2621. 睡眠函数 (Sleep)](https://leetcode.cn/problems/sleep/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/sleep/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sleep/description/) | 源码：[JavaScript](./2621%20Sleep.js)

## 题目描述

<p>请你编写一个异步函数，它接收一个正整数参数 <code>millis</code>&nbsp;，并休眠 <code>millis</code> 毫秒。要求此函数可以解析任何值。</p>

<p><strong>请注意</strong>，实际睡眠持续时间与&nbsp;<code>millis</code> 之间的微小偏差是可以接受的。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>millis = 100
<b>输出：</b>100
<b>解释：</b>
在 100ms 后此异步函数执行完时返回一个 Promise 对象
let t = Date.now();
sleep(100).then(() =&gt; {
  console.log(Date.now() - t); // 100
});
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>millis = 200
<b>输出：</b>200
<b>解释：</b>在 200ms 后函数执行完时返回一个 Promise 对象
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= millis &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要一个可 `await` 的延时，而 `setTimeout` 本身不返回 Promise。若忙等循环，会阻塞事件循环。
>
> 用 Promise 包装定时器：到期后 `resolve`，调用方即可按异步流程继续。
>
> 因此 `sleep` 返回 `new Promise(r => setTimeout(r, millis))`。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need an awaitable delay; `setTimeout` is not a Promise. A busy loop would block the event loop.
>
> Wrapping the timer in a Promise resolves when it fires, so callers continue asynchronously.
>
> Hence `sleep` returns `new Promise(r => setTimeout(r, millis))`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 async sleep(millis)"]) --> A["构造并返回新的 Promise 对象"]
    A --> B["在执行器内调用 setTimeout(resolve, millis)"]
    B --> C["等待 millis 毫秒定时器到期触发 resolve"]
    C --> Z(["异步任务恢复并结束"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2621 Sleep.js](./2621%20Sleep.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sleep/description/
 */

/**
 * @param {number} millis
 * @return {Promise}
 */
async function sleep(millis) {
    return new Promise(r => setTimeout(r, millis));
}

/**
 * let t = Date.now()
 * sleep(100).then(() => console.log(Date.now() - t)) // 100
 */
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2621](https://leetcode.cn/problems/sleep/description/) · [LeetCode #2621](https://leetcode.com/problems/sleep/description/)。
