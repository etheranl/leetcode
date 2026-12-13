# [2723. 两个 Promise 对象相加 (Add Two Promises)](https://leetcode.cn/problems/add-two-promises/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/add-two-promises/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-two-promises/description/) | 源码：[JavaScript](./2723%20Add%20Two%20Promises.js)

## 题目描述

给定两个 promise 对象&nbsp;<code>promise1</code> 和 <code>promise2</code>，返回一个新的 promise。<code>promise1</code> 和 <code>promise2</code> 都会被解析为一个数字。返回的 Promise 应该解析为这两个数字的和。
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
promise1 = new Promise(resolve =&gt; setTimeout(() =&gt; resolve(2), 20)), 
promise2 = new Promise(resolve =&gt; setTimeout(() =&gt; resolve(5), 60))
<b>输出：</b>7
<b>解释：</b>两个输入的 Promise 分别解析为值 2 和 5。返回的 Promise 应该解析为 2 + 5 = 7。返回的 Promise 解析的时间不作为判断条件。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>
promise1 = new Promise(resolve =&gt; setTimeout(() =&gt; resolve(10), 50)), 
promise2 = new Promise(resolve =&gt; setTimeout(() =&gt; resolve(-12), 30))
<b>输出：</b>-2
<b>解释：</b>两个输入的 Promise 分别解析为值 10 和 -12。返回的 Promise 应该解析为 10 + -12 = -2。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>promise1 和 promise2</code> 都是被解析为一个数字的 promise 对象</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 两个 Promise 都兑现后返回其数值之和。写成 $\textit{Promise}.\textit{all}$ 再相加可以得到结果，同时会多一次数组包装。
>
> 依次 $\textit{await}$ 两个 Promise 后相加即可；后一个在前一个仍未完成时已在飞行，总等待仍是较慢者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After both promises fulfill, return the sum of their numbers. $\textit{Promise}.\textit{all}$ plus a sum is correct but wraps an extra array.
>
> Awaiting the two promises in turn and adding the values is enough; the second is already in flight, so the wait is still the slower of the two.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 promise1 与 promise2"]) --> A["在 async 函数中 await promise1 获取值 v1"]
    A --> B["继续 await promise2 获取值 v2"]
    B --> C["计算数值之和 v1 + v2"]
    C --> Z(["返回兑现为 v1 + v2 的 Promise"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2723 Add Two Promises.js](./2723%20Add%20Two%20Promises.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-two-promises/description/
 */

/**
 * @param {Promise} promise1
 * @param {Promise} promise2
 * @return {Promise}
 */
var addTwoPromises = async function (promise1, promise2) {
    return (await promise1) + (await promise2);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2723](https://leetcode.cn/problems/add-two-promises/description/) · [LeetCode #2723](https://leetcode.com/problems/add-two-promises/description/)。
