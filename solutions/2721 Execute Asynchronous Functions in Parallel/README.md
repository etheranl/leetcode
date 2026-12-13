# [2721. 并行执行异步函数 (Execute Asynchronous Functions in Parallel)](https://leetcode.cn/problems/execute-asynchronous-functions-in-parallel/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/execute-asynchronous-functions-in-parallel/description/) · [LeetCode 英文题面](https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/description/) | 源码：[JavaScript](./2721%20Execute%20Asynchronous%20Functions%20in%20Parallel.js)

## 题目描述

<p>给定一个异步函数数组 <code>functions</code>，返回一个新的 promise 对象&nbsp;<code>promise</code>。数组中的每个函数都不接受参数并返回一个 promise。所有的 promise 都应该并行执行。</p>

<p><code>promise</code> resolve 条件：</p>

<ul>
	<li>当所有从 <code>functions</code> 返回的 promise 都成功的并行解析时。<code>promise</code> 的解析值应该是一个按照它们在 <code>functions</code> 中的顺序排列的 promise 的解析值数组。<code>promise</code> 应该在数组中的所有异步函数并行执行完成时解析。</li>
</ul>

<p><code>promise</code>&nbsp;reject 条件：</p>

<ul>
	<li>当任何从 <code>functions</code> 返回的 promise 被拒绝时。<code>promise</code> 也会被拒绝，并返回第一个拒绝的原因。</li>
</ul>

<p>请在不使用内置的 <code>Promise.all</code> 函数的情况下解决。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>functions = [
&nbsp; () =&gt; new Promise(resolve =&gt; setTimeout(() =&gt; resolve(5), 200))
]
<b>输出：</b>{"t": 200, "resolved": [5]}
<b>解释：</b>
promiseAll(functions).then(console.log); // [5]

单个函数在 200 毫秒后以值 5 成功解析。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>functions = [
    () =&gt; new Promise(resolve =&gt; setTimeout(() =&gt; resolve(1), 200)), 
    () =&gt; new Promise((resolve, reject) =&gt; setTimeout(() =&gt; reject("Error"), 100))
]
<b>输出：</b>{"t": 100, "rejected": "Error"}
<b>解释：</b>由于其中一个 promise 被拒绝，返回的 promise 也在同一时间被拒绝并返回相同的错误。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>functions = [
    () =&gt; new Promise(resolve =&gt; setTimeout(() =&gt; resolve(4), 50)), 
    () =&gt; new Promise(resolve =&gt; setTimeout(() =&gt; resolve(10), 150)), 
    () =&gt; new Promise(resolve =&gt; setTimeout(() =&gt; resolve(16), 100))
]
<b>输出：</b>{"t": 150, "resolved": [4, 10, 16]}
<b>解释：</b>所有的 promise 都成功执行。当最后一个 promise 被解析时，返回的 promise 也被解析了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>函数 <code>functions</code> 是一个返回 promise 的函数数组</li>
	<li><code>1 &lt;= functions.length &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 需要实现与 $\textit{Promise}.\textit{all}$ 相同的语义：全部成功则按原顺序给出结果，任一失败则立即拒绝。串行 $\textit{await}$ 会拉长总时间，且先失败的函数无法尽早暴露。
>
> 对每个工厂函数立即调用，在对应下标写入结果；用计数器统计已结算的成功次数，满员后 $\textit{resolve}$。任一 $\textit{reject}$ 直接拒绝外层 Promise，下标写入保证顺序与启动顺序一致。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The semantics match $\textit{Promise}.\textit{all}$: resolve with results in the original order, or reject on the first failure. Awaiting one by one would stretch the latency and hide an early rejection.
>
> Invoke every factory immediately and store its value at the matching index. A counter tracks fulfilled calls and resolves when it matches the length. Any rejection fails the outer promise; index writes keep the order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入异步工厂数组 functions"]) --> A["创建外层 Promise，初始化计数 cnt = 0 与结果 ans"]
    A --> B["并发启动每个工厂 f = functions[i]()"]
    B --> C{"f() 执行结果?"}
    C -->|"成功 res"| D["置 ans[i] = res，cnt++；满长度则 resolve(ans)"]
    C -->|"失败 err"| Z(["立即调用 reject(err) 拒绝外层 Promise"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2721 Execute Asynchronous Functions in Parallel.js](./2721%20Execute%20Asynchronous%20Functions%20in%20Parallel.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/description/
 */

/**
 * @param {Array<Function>} functions
 * @return {Promise<any>}
 */
async function promiseAll(functions) {
    return new Promise((resolve, reject)=>{
        let cnt = 0;
        const ans = new Array(functions.length);
        for(let i = 0; i < functions.length; ++i){
            const f = functions[i];
            f().then((res)=>{
                ans[i] = res;
                cnt++;
                if (cnt === functions.length) {
                    resolve(ans);
                }
            }).catch((err)=>{
                reject(err);
            });
        }
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2721](https://leetcode.cn/problems/execute-asynchronous-functions-in-parallel/description/) · [LeetCode #2721](https://leetcode.com/problems/execute-asynchronous-functions-in-parallel/description/)。
