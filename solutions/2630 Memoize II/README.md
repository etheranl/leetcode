# [2630. 记忆函数 II (Memoize II)](https://leetcode.cn/problems/memoize-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/memoize-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/memoize-ii/description/) | 源码：[JavaScript](./2630%20Memoize%20II.js)

## 题目描述

<p>现给定一个函数 <code>fn</code> ，返回该函数的一个 <strong>记忆化</strong> 版本。</p>

<p>一个 <strong>记忆化</strong> 的函数是一个函数，它不会被相同的输入调用两次。而是会返回一个缓存的值。</p>

<p>函数 <code>fn</code> 可以是任何函数，对它所接受的值类型没有任何限制。如果两个输入值在 JavaScript 中使用 <code>===</code>&nbsp;运算符比较时相等，则它们被视为相同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
getInputs = () =&gt; [[2,2],[2,2],[1,2]]
fn = function (a, b) { return a + b; }
<b>输出：</b>[{"val":4,"calls":1},{"val":4,"calls":1},{"val":3,"calls":2}]
<strong>解释：</strong>
const inputs = getInputs();
const memoized = memoize(fn);
for (const arr of inputs) {
  memoized(...arr);
}

对于参数为 (2, 2) 的输入: 2 + 2 = 4，需要调用 fn() 。
对于参数为 (2, 2) 的输入: 2 + 2 = 4，这些输入之前已经出现过，因此不需要再次调用 fn()。
对于参数为 (1, 2) 的输入: 1 + 2 = 3，需要再次调用 fn()，总共调用了 2 次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>
getInputs = () =&gt; [[{},{}],[{},{}],[{},{}]] 
fn = function (a, b) { return a + b; }
<b>输出：</b>[{"val":{},"calls":1},{"val":{},"calls":2},{"val":{},"calls":3}]
<strong>解释：</strong>
将两个空对象合并总是会得到一个空对象。尽管看起来应该缓存命中并只调用一次 <code>fn()</code>，但是这些空对象彼此之间都不是 <code>===</code> 相等的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong> 
getInputs = () =&gt; { const o = {}; return [[o,o],[o,o],[o,o]]; }
fn = function (a, b) { return ({...a, ...b}); }
<b>输出：</b>[{"val":{},"calls":1},{"val":{},"calls":1},{"val":{},"calls":1}]
<strong>解释：</strong>
将两个空对象合并总是会得到一个空对象。因为传入的每个对象都是相同的，所以第二个和第三个函数调用都会命中缓存。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= inputs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= inputs.flat().length &lt;= 10<sup>5</sup></code></li>
	<li><code>inputs[i][j] != NaN</code></li>
</ul>

## 解题思路（中文）

### 方法一：双哈希表

> **思考**
>
> 参数可为任意对象，且须按引用区分。把对象直接 `JSON.stringify` 会把不同引用却同内容的对象当成相同键，不符合题意。
>
> 给每个出现过的参数分配递增编号，再把编号序列拼成缓存键，这样比较的是身份而非结构。
>
> 两张表分别做「值到编号」与「编号串到结果」。

我们用两个哈希表，其中：

- `idxMap` 用于记录每个参数对应的索引，索引从 $0$ 开始逐渐递增；
- `cache` 用于记录每个函数参数调用的结果。

对于每个函数参数，我们将其转换为索引序列，然后将其转换为字符串作为 `cache` 的键，将函数调用的结果作为 `cache` 的值。每一次函数调用，我们都先判断 `cache` 中是否存在该键，如果存在，则直接返回对应的值，否则调用函数并将结果存入 `cache` 中。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 为函数参数的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Arguments may be arbitrary objects and must be distinguished by reference. `JSON.stringify` would collapse distinct objects with the same contents.
>
> Assign each seen value an increasing id and join those ids into the cache key, so equality is identity, not structure.
>
> One map stores value-to-id, the other id-string-to-result.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 memoize(fn)"]) --> A["创建引用编号表 idxMap 与结果表 cache"]
    A --> B["对传入参数列表按引用分配唯一编号并拼成 key"]
    B --> C{"cache 是否包含 key?"}
    C -->|"是"| D(["直接返回缓存值 cache.get(key)"])
    C -->|"否"| E["调用原函数 res = fn(...params)"]
    E --> F["存入 cache.set(key, res) 并返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2630 Memoize II.js](./2630%20Memoize%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/memoize-ii/description/
 */

/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
    const idxMap = new Map();
    const cache = new Map();
    const getIdx = (obj)=>{
        if (!idxMap.has(obj)) {
            idxMap.set(obj, idxMap.size);
        }
        return idxMap.get(obj);
    };
    return function(...params) {
        const key = params.map(getIdx).join(',');
        if (!cache.has(key)) {
            cache.set(key, fn(...params));
        }
        return cache.get(key);
    };
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2630](https://leetcode.cn/problems/memoize-ii/description/) · [LeetCode #2630](https://leetcode.com/problems/memoize-ii/description/)。
