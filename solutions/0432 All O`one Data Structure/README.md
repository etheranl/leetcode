# [432. 全 O(1) 的数据结构 (All O`one Data Structure)](https://leetcode.cn/problems/all-oone-data-structure/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`链表`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/all-oone-data-structure/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-oone-data-structure/description/) · [源码文件](./432%20All%20O%60one%20Data%20Structure.js)

## 题目描述

<p>请你设计一个用于存储字符串计数的数据结构，并能够返回计数最小和最大的字符串。</p>

<p>实现 <code>AllOne</code> 类：</p>

<ul>
	<li><code>AllOne()</code> 初始化数据结构的对象。</li>
	<li><code>inc(String key)</code> 字符串 <code>key</code> 的计数增加 <code>1</code> 。如果数据结构中尚不存在 <code>key</code> ，那么插入计数为 <code>1</code> 的 <code>key</code> 。</li>
	<li><code>dec(String key)</code> 字符串 <code>key</code> 的计数减少 <code>1</code> 。如果 <code>key</code> 的计数在减少后为 <code>0</code> ，那么需要将这个 <code>key</code> 从数据结构中删除。测试用例保证：在减少计数前，<code>key</code> 存在于数据结构中。</li>
	<li><code>getMaxKey()</code> 返回任意一个计数最大的字符串。如果没有元素存在，返回一个空字符串 <code>""</code> 。</li>
	<li><code>getMinKey()</code> 返回任意一个计数最小的字符串。如果没有元素存在，返回一个空字符串 <code>""</code> 。</li>
</ul>

<p><strong>注意：</strong>每个函数都应当满足 <code>O(1)</code> 平均时间复杂度。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["AllOne", "inc", "inc", "getMaxKey", "getMinKey", "inc", "getMaxKey", "getMinKey"]
[[], ["hello"], ["hello"], [], [], ["leet"], [], []]
<strong>输出</strong>
[null, null, null, "hello", "hello", null, "hello", "leet"]

<strong>解释</strong>
AllOne allOne = new AllOne();
allOne.inc("hello");
allOne.inc("hello");
allOne.getMaxKey(); // 返回 "hello"
allOne.getMinKey(); // 返回 "hello"
allOne.inc("leet");
allOne.getMaxKey(); // 返回 "hello"
allOne.getMinKey(); // 返回 "leet"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= key.length &lt;= 10</code></li>
	<li><code>key</code> 由小写英文字母组成</li>
	<li>测试用例保证：在每次调用 <code>dec</code> 时，数据结构中总存在 <code>key</code></li>
	<li>最多调用 <code>inc</code>、<code>dec</code>、<code>getMaxKey</code> 和 <code>getMinKey</code> 方法 <code>5 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{inc}/\textit{dec}/\textit{getMaxKey}/\textit{getMinKey}$ 都要求均摊常数。哈希表能 $O(1)$ 改计数，却无法 $O(1)$ 取最大最小；单独的有序集合取端点是对数级。
>
> 把相同计数的键放在一个双向链表结点里，结点按计数递增排成环。哈希表 $\textit{key}\to$ 所在结点。增加或减少时，键只在相邻计数结点之间移动，必要时插入或删除空桶。
>
> 环的后继、前驱分别是最小与最大计数，端点查询为 $O(1)$。键只在相邻桶间移动，才不必扫描整条链。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{inc}$, $\textit{dec}$, $\textit{getMaxKey}$ and $\textit{getMinKey}$ all need amortized $O(1)$. A hash map updates a count in $O(1)$ but cannot report the extremes; an ordered set would take logarithmic time.
>
> Keys that share a count sit in one doubly linked bucket, and buckets form a ring ordered by count. A map sends each key to its bucket. Increment and decrement move a key only to an adjacent count, inserting or deleting an empty bucket when needed.
>
> The ring's successor and predecessor are the min and max counts. Keys never jump over buckets, so the list is never scanned.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化双向链表桶与 key 映射表"]) --> A{"收到 inc dec 还是极值查询?"}
    A -->|"inc 或 dec"| B["定位 key 所在旧桶并计算目标计数"]
    B --> C["若目标计数桶不存在则插入新桶节点"]
    C --> D["将 key 移入新桶并更新哈希映射"]
    D --> E{"旧桶是否变空?"}
    E -->|"是"| F["从双向链表中移除空桶"]
    E -->|"否"| G(["操作完成返回"])
    F --> G
    A -->|"getMaxKey 或 getMinKey"| H(["直接读取链表尾桶或首桶任一键"])
```

## 代码实现 / Implementation

> 源码：[432 All O`one Data Structure.js](./432%20All%20O%60one%20Data%20Structure.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-oone-data-structure/description/
 */

var AllOne = function () {
  this.head = { count: 0, keys: new Set(), prev: null, next: null };
  this.tail = { count: Infinity, keys: new Set(), prev: this.head, next: null };
  this.head.next = this.tail;
  this.buckets = new Map();
};

AllOne.prototype.leave = function (key, bucket) {
  if (bucket === this.head) return;
  bucket.keys.delete(key);
  if (bucket.keys.size === 0) {
    bucket.prev.next = bucket.next;
    bucket.next.prev = bucket.prev;
  }
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.inc = function (key) {
  const cur = this.buckets.get(key) || this.head;
  let next = cur.next;
  if (next.count !== cur.count + 1) {
    next = { count: cur.count + 1, keys: new Set(), prev: cur, next: cur.next };
    cur.next.prev = next;
    cur.next = next;
  }
  next.keys.add(key);
  this.buckets.set(key, next);
  this.leave(key, cur);
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.dec = function (key) {
  const cur = this.buckets.get(key);
  if (cur.count === 1) this.buckets.delete(key);
  else {
    let prev = cur.prev;
    if (prev.count !== cur.count - 1) {
      prev = { count: cur.count - 1, keys: new Set(), prev: cur.prev, next: cur };
      cur.prev.next = prev;
      cur.prev = prev;
    }
    prev.keys.add(key);
    this.buckets.set(key, prev);
  }
  this.leave(key, cur);
};

/**
 * @return {string}
 */
AllOne.prototype.getMaxKey = function () {
  return this.tail.prev === this.head ? '' : this.tail.prev.keys.values().next().value;
};

/**
 * @return {string}
 */
AllOne.prototype.getMinKey = function () {
  return this.head.next === this.tail ? '' : this.head.next.keys.values().next().value;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #432](https://leetcode.cn/problems/all-oone-data-structure/description/) · [LeetCode #432](https://leetcode.com/problems/all-oone-data-structure/description/)。
