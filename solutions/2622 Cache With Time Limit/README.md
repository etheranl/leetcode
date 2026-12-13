# [2622. 有时间限制的缓存 (Cache With Time Limit)](https://leetcode.cn/problems/cache-with-time-limit/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/cache-with-time-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cache-with-time-limit/description/) | 源码：[JavaScript](./2622%20Cache%20With%20Time%20Limit.js)

## 题目描述

<p>编写一个类，它允许获取和设置键-值对，并且每个键都有一个&nbsp;<strong>过期时间</strong>&nbsp;。</p>

<p>该类有三个公共方法：</p>

<p><code>set(key, value, duration)</code>&nbsp;：接收参数为整型键 <code>key</code> 、整型值 <code>value</code> 和以毫秒为单位的持续时间 <code>duration</code> 。一旦 <code>duration</code>&nbsp;到期后，这个键就无法访问。如果相同的未过期键已经存在，该方法将返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。如果该键已经存在，则它的值和持续时间都应该被覆盖。</p>

<p><code>get(key)</code>&nbsp;：如果存在一个未过期的键，它应该返回这个键相关的值。否则返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><code>count()</code>&nbsp;：返回未过期键的总数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
actions = ["TimeLimitedCache", "set", "get", "count", "get"]
values = [[], [1, 42, 100], [1], [], [1]]
timeDelays = [0, 0, 50, 50, 150]
<strong>输出：</strong> [null, false, 42, 1, -1]
<strong>解释：</strong>
在 t=0 时，缓存被构造。
在 t=0 时，添加一个键值对 (1: 42) ，过期时间为 100ms 。因为该值不存在，因此返回false。
在 t=50 时，请求 key=1 并返回值 42。
在 t=50 时，调用 count() ，缓存中有一个未过期的键。
在 t=100 时，key=1 到期。
在 t=150 时，调用 get(1) ，返回 -1，因为缓存是空的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
actions = ["TimeLimitedCache", "set", "set", "get", "get", "get", "count"]
values = [[], [1, 42, 50], [1, 50, 100], [1], [1], [1], []]
timeDelays = [0, 0, 40, 50, 120, 200, 250]
<strong>输出：</strong> [null, false, true, 50, 50, -1]
<strong>解释：</strong>
在 t=0 时，缓存被构造。
在 t=0 时，添加一个键值对 (1: 42) ，过期时间为 50ms。因为该值不存在，因此返回false。
当 t=40 时，添加一个键值对 (1: 50) ，过期时间为 100ms。因为一个未过期的键已经存在，返回 true 并覆盖这个键的旧值。
在 t=50 时，调用 get(1) ，返回 50。
在 t=120 时，调用 get(1) ，返回 50。
在 t=140 时，key=1 过期。
在 t=200 时，调用 get(1) ，但缓存为空，因此返回 -1。
在 t=250 时，count() 返回0 ，因为缓存是空的，没有未过期的键。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= key, value &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= duration &lt;= 1000</code></li>
	<li><code>1 &lt;= actions.length &lt;= 100</code></li>
	<li><code>actions.length === values.length</code></li>
	<li><code>actions.length === timeDelays.length</code></li>
	<li><code>0 &lt;= timeDelays[i] &lt;= 1450</code></li>
	<li><code>actions[i]</code> 是 "TimeLimitedCache"、"set"、"get" 和 "count" 中的一个。</li>
	<li>第一个操作始终是 "TimeLimitedCache" 而且一定会以 0 毫秒的延迟立即执行</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 键值带过期时间，查询与计数都须忽略过期项。若每次操作扫描全表删除， $n$ 增大后常数变差；题目规模允许，但过期判断本身只需看时间戳。
>
> 哈希表存 $[\textit{value}, \textit{expire}]$，读取时比较 `Date.now()` 与过期时刻。`set` 始终写入新的值与期限，仅当该键尚未过期时返回 $\textit{true}$。
>
> `count` 过滤尚未过期的条目即可，无需预先清表。

我们用哈希表 $\textit{cache}$ 记录键值对，其中键为整型键 $\textit{key}$，值为一个数组，数组的第一个元素为整型值 $\textit{value}$，第二个元素为元素的过期时间 $\textit{expire}$。

`set` 直接覆盖该键的值与过期时刻，并返回覆盖前是否存在未过期的同键。`get` 在键不存在或已过期时返回 $-1$。`count` 统计尚未过期的键。过期项留在表中，由后续访问判断。

$\textit{set}$ 与 $\textit{get}$ 的时间复杂度为 $O(1)$， $\textit{count}$ 的时间复杂度为 $O(n)$，空间复杂度为 $O(n)$。其中 $n$ 为哈希表 $\textit{cache}$ 的大小。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Entries expire; reads and counts must ignore stale keys. Sweeping the whole map on every call is allowed at this size, but expiry is just a timestamp check.
>
> Store $[\textit{value}, \textit{expire}]$ and compare `Date.now()` on access. `set` always stores the new value and deadline, and returns true only when that key was already present and still unexpired.
>
> `count` filters entries that are still live; an eager purge is unnecessary.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 TimeLimitedCache"]) --> A["内部维护 Map 存储 key 到 [value, expireAt]"]
    A --> B{"执行哪类操作?"}
    B -->|"set"| C["检查是否未过期, 写入新值与过期时刻返回布尔"]
    B -->|"get"| D["判断当前时间 ≥ expireAt 则返 -1, 否则返 value"]
    B -->|"count"| E["遍历 Map 过滤统计未过期条目总数"]
    C --> Z(["操作完成"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2622 Cache With Time Limit.js](./2622%20Cache%20With%20Time%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cache-with-time-limit/description/
 */

class TimeLimitedCache {
    #cache = new Map();
    set(key, value, duration) {
        const isExist = this.#cache.has(key) && !this.#isExpired(key);
        this.#cache.set(key, [
            value,
            Date.now() + duration
        ]);
        return isExist;
    }
    get(key) {
        if (this.#isExpired(key)) return -1;
        const res = this.#cache.get(key)?.[0] ?? -1;
        return res;
    }
    count() {
        const xs = Array.from(this.#cache).filter(([key])=>!this.#isExpired(key));
        return xs.length;
    }
    #isExpired = (key)=>this.#cache.has(key) && (this.#cache.get(key)?.[1] ?? Number.NEGATIVE_INFINITY) < Date.now();
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2622](https://leetcode.cn/problems/cache-with-time-limit/description/) · [LeetCode #2622](https://leetcode.com/problems/cache-with-time-limit/description/)。
