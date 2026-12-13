# [2756. 批处理查询 (Query Batching) 🔒](https://leetcode.cn/problems/query-batching/description/)

> **难度**：困难 (`Hard`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/query-batching/description/) · [LeetCode 英文题面](https://leetcode.com/problems/query-batching/description/) | 源码：[JavaScript](./2756%20Query%20Batching.js)

## 题目描述

<p>将多个小查询批处理为单个大查询可以是一种有用的优化。请编写一个名为&nbsp;<code>QueryBatcher</code>&nbsp;的类来实现这个功能。</p>

<p>它的构造函数应接受两个参数：</p>

<ul>
	<li>一个异步函数&nbsp;<code>queryMultiple</code>&nbsp;，它接受一个字符串键的数组作为输入。它将返回一个与输入数组长度相同的值数组。每个索引对应于与&nbsp;<code>input[i]</code>&nbsp;相关联的值。可以假设该异步函数永远不会被拒绝。</li>
	<li>一个以毫秒为单位的节流时间<code>t</code>。</li>
</ul>

<p>该类有一个方法：</p>

<ul>
	<li><code>async getValue(key)</code>：接受一个字符串键，并返回一个解析后的字符串值。传递给此函数的键值最终应传递给&nbsp;<code>queryMultiple</code>&nbsp;函数。在&nbsp;<code>t</code>&nbsp;毫秒内不应连续调用&nbsp;<code>queryMultiple</code>&nbsp;。第一次调用&nbsp;<code>getValue</code>&nbsp;时，应立即使用该单个键调用&nbsp;<code>queryMultiple</code>&nbsp;。如果在&nbsp;<code>t</code>&nbsp;毫秒后再次调用了&nbsp;<code>getValue</code>&nbsp;，则所有传递的键应传递给&nbsp;<code>queryMultiple</code>&nbsp;，并返回最终结果。可以假设传递给该方法的每个键都是唯一的。</li>
</ul>

<p>下图说明了节流算法的工作原理。每个矩形代表 100毫秒。节流时间为 400毫秒。</p>

<p><img alt="Throttle info" src="./images/throttle.png" style="width: 622px; height: 200px;" /></p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
queryMultiple = async function(keys) { 
&nbsp; return keys.map(key =&gt; key + '!');
}
t = 100 
calls = [
&nbsp;{"key": "a", "time": 10}, 
&nbsp;{"key": "b", "time": 20}, 
&nbsp;{"key": "c", "time": 30}
]
<b>输出：</b>[
&nbsp;{"resolved": "a!", "time": 10},
&nbsp;{"resolved": "b!", "time": 110},
&nbsp;{"resolved": "c!", "time": 110}
]
<strong>解释：</strong>
const batcher = new QueryBatcher(queryMultiple, 100);
setTimeout(() =&gt; batcher.getValue('a'), 10); // "a!" at t=10ms
setTimeout(() =&gt; batcher.getValue('b'), 20); // "b!" at t=110ms
setTimeout(() =&gt; batcher.getValue('c'), 30); // "c!" at t=110ms

<code>queryMultiple </code>简单地给键添加了"!"。 
在 t=10ms 时，调用 <code>getValue('a')</code>，立即调用 <code>queryMultiple(['a']) </code>并立即返回结果。 
在 t=20ms 时，调用 <code>getValue('b')</code>，但查询需要等待。 
在 t=30ms 时，调用 <code>getValue('c')</code>，但查询需要等待。 
在 t=110ms 时，调用 <code>queryMultiple(['b', 'c']) </code>并立即返回结果。
</pre>

<p><strong class="example">示例 2；</strong></p>

<pre>
<b>输入：</b>
queryMultiple = async function(keys) {
&nbsp; await new Promise(res =&gt; setTimeout(res, 100));
&nbsp; return keys.map(key =&gt; key + '!');
}
t = 100
calls = [
&nbsp;{"key": "a", "time": 10},
&nbsp;{"key": "b", "time": 20},
&nbsp;{"key": "c", "time": 30}
]
<b>输出：</b>[
&nbsp; {"resolved": "a!", "time": 110},
&nbsp; {"resolved": "b!", "time": 210},
&nbsp; {"resolved": "c!", "time": 210}
]
<strong>解释：</strong>
这个例子与示例 1 相同，只是在 <code>queryMultiple </code>中有一个 100ms 的延迟。结果也相同，只是 promise 的解析时间延迟了 100ms。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>
queryMultiple = async function(keys) { 
&nbsp; await new Promise(res =&gt; setTimeout(res, keys.length * 100)); 
&nbsp; return keys.map(key =&gt; key + '!');
}
t = 100
calls = [
&nbsp; {"key": "a", "time": 10}, 
  {"key": "b", "time": 20}, 
&nbsp; {"key": "c", "time": 30}, 
  {"key": "d", "time": 40}, 
&nbsp; {"key": "e", "time": 250}
&nbsp; {"key": "f", "time": 300}
]
<b>输出：</b>[
&nbsp; {"resolved":"a!","time":110},
&nbsp; {"resolved":"e!","time":350},
&nbsp; {"resolved":"b!","time":410},
&nbsp; {"resolved":"c!","time":410},
&nbsp; {"resolved":"d!","time":410},
  {"resolved":"f!","time":450}
]
<strong>解释：
</strong>在 t=10ms 时，调用 <code>queryMultiple(['a']) </code>，在 t=110ms 时解析。 
在 t=110ms 时，调用 <code>queryMultiple(['b', 'c', 'd']) </code>，在 t=410ms 时解析。 
在 t=250ms 时，调用 <code>queryMultiple(['e']) </code>，在 t=350ms 时解析。 
在 t=350ms 时，调用 <code>queryMultiple(['f']) </code>，在 t=450ms 时解析。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= t &lt;= 1000</code></li>
	<li><code>0 &lt;= calls.length &lt;= 10</code></li>
	<li><code>1 &lt;= key.length&nbsp;&lt;= 100</code></li>
	<li>所有的键值都是唯一的</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 多次 $\textit{getValue}$ 要在节流窗口 $t$ 内合并成一次 $\textit{queryMultiple}$，且首次调用立即发出。对每个键单独请求正确但浪费；无节流则会把并发键拆成多次往返。
>
> 记录上次实际发出的时间：若距今不少于 $t$ 或尚无在途批次，立刻用当前键调用；否则把键与对应 $\textit{resolve}$ 推进队列，在窗口结束时一次性提交。返回的 Promise 在批次结果按键位对齐后兑现。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Calls to $\textit{getValue}$ inside a throttle window $t$ must share one $\textit{queryMultiple}$, and the first call goes out immediately. One request per key is correct but wasteful; without a throttle, concurrent keys become many round trips.
>
> Remember the last flush time. If at least $t$ has elapsed, fire the current key at once; otherwise enqueue the key and its $\textit{resolve}$, and submit the whole batch when the window ends. Each Promise fulfills with the value at the matching index.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 QueryBatcher(queryMultiple, t)"]) --> A["收到 getValue(key)，计算距上次执行的间隔"]
    A --> B{"无在途定时器且间隔 ≥ t?"}
    B -->|"是"| C["立即调用 queryMultiple([key]) 并更新时间戳"]
    B -->|"否"| D["将 (key, resolve) 推入待处理队列"]
    D --> E{"是否已启动窗口定时器?"}
    E -->|"否"| F["设定时器在剩余窗口到期后批量请求并逐一 resolve"]
    E -->|"是"| Z(["返回等待兑现的 Promise"])
    C --> Z
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2756 Query Batching.js](./2756%20Query%20Batching.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/query-batching/description/
 */

/**
 * @param {Function} queryMultiple
 * @param {number} t
 * @return {void}
 */
var QueryBatcher = function(queryMultiple, t) {
  this.queryMultiple = queryMultiple;
  this.throttleTime = t;
  this.pendingRequests = [];
  this.batchTimer = null;
  this.lastExecutionTime = 0;
};

/**
 * @param {string} key
 * @return {Promise<string>}
 */
QueryBatcher.prototype.getValue = function(key) {
  return new Promise((resolve) => {
    const currentTime = Date.now();
    const timeSinceLastExecution = currentTime - this.lastExecutionTime;
    const remainingDelay = Math.max(0, this.throttleTime - timeSinceLastExecution);

    this.lastExecutionTime = currentTime + remainingDelay;

    this.pendingRequests.push({ key, resolve });

    if (!this.batchTimer) {
      clearTimeout(this.batchTimer);
      this.batchTimer = setTimeout(() => this.executeBatch(), remainingDelay);
    }
  });
};

/**
 * @return {Promise<void>}
 */
QueryBatcher.prototype.executeBatch = async function() {
  const currentBatch = this.pendingRequests.slice();
  this.pendingRequests = [];
  this.batchTimer = null;

  const keys = currentBatch.map((request) => request.key);
  const resolvers = currentBatch.map((request) => request.resolve);

  this.lastExecutionTime = Date.now();
  const results = await this.queryMultiple(keys);

  for (let i = 0; i < keys.length; i++) {
    resolvers[i](results[i]);
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2756](https://leetcode.cn/problems/query-batching/description/) · [LeetCode #2756](https://leetcode.com/problems/query-batching/description/)。
