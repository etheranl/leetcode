# [2102. 序列顺序查询 (Sequentially Ordinal Rank Tracker)](https://leetcode.cn/problems/sequentially-ordinal-rank-tracker/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`数据流`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/sequentially-ordinal-rank-tracker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/) | 源码：[JavaScript](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.js) · [Go](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.go) · [Rust](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.rs)

## 题目描述

<p>一个观光景点由它的名字&nbsp;<code>name</code> 和景点评分&nbsp;<code>score</code>&nbsp;组成，其中&nbsp;<code>name</code>&nbsp;是所有观光景点中&nbsp;<strong>唯一</strong>&nbsp;的字符串，<code>score</code>&nbsp;是一个整数。景点按照最好到最坏排序。景点评分 <strong>越高</strong>&nbsp;，这个景点越好。如果有两个景点的评分一样，那么 <strong>字典序较小</strong>&nbsp;的景点更好。</p>

<p>你需要搭建一个系统，查询景点的排名。初始时系统里没有任何景点。这个系统支持：</p>

<ul>
	<li><strong>添加</strong> 景点，每次添加 <strong>一个</strong> 景点。</li>
	<li><strong>查询 </strong>已经添加景点中第&nbsp;<code>i</code>&nbsp;<strong>好</strong>&nbsp;的景点，其中&nbsp;<code>i</code>&nbsp;是系统目前位置查询的次数（包括当前这一次）。
	<ul>
		<li>比方说，如果系统正在进行第 <code>4</code>&nbsp;次查询，那么需要返回所有已经添加景点中第 <code>4</code>&nbsp;好的。</li>
	</ul>
	</li>
</ul>

<p>注意，测试数据保证&nbsp;<strong>任意查询时刻</strong>&nbsp;，查询次数都 <strong>不超过</strong>&nbsp;系统中景点的数目。</p>

<p>请你实现&nbsp;<code>SORTracker</code>&nbsp;类：</p>

<ul>
	<li><code>SORTracker()</code>&nbsp;初始化系统。</li>
	<li><code>void add(string name, int score)</code>&nbsp;向系统中添加一个名为&nbsp;<code>name</code> 评分为&nbsp;<code>score</code>&nbsp;的景点。</li>
	<li><code>string get()</code>&nbsp;查询第 <code>i</code>&nbsp;好的景点，其中 <code>i</code>&nbsp;是目前系统查询的次数（包括当前这次查询）。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["SORTracker", "add", "add", "get", "add", "get", "add", "get", "add", "get", "add", "get", "get"]
[[], ["bradford", 2], ["branford", 3], [], ["alps", 2], [], ["orland", 2], [], ["orlando", 3], [], ["alpine", 2], [], []]
<strong>输出：</strong>
[null, null, null, "branford", null, "alps", null, "bradford", null, "bradford", null, "bradford", "orland"]

<strong>解释：</strong>
SORTracker tracker = new SORTracker(); // 初始化系统
tracker.add("bradford", 2); // 添加 name="bradford" 且 score=2 的景点。
tracker.add("branford", 3); // 添加 name="branford" 且 score=3 的景点。
tracker.get();              // 从好到坏的景点为：branford ，bradford 。
                            // 注意到 branford 比 bradford 好，因为它的 <strong>评分更高</strong> (3 &gt; 2) 。
                            // 这是第 1 次调用 get() ，所以返回最好的景点："branford" 。
tracker.add("alps", 2);     // 添加 name="alps" 且 score=2 的景点。
tracker.get();              // 从好到坏的景点为：branford, alps, bradford 。
                            // 注意 alps 比 bradford 好，虽然它们评分相同，都为 2 。
                            // 这是因为 "alps" <strong>字典序</strong>&nbsp;比 "bradford" 小。
                            // 返回第 2 好的地点 "alps" ，因为当前为第 2 次调用 get() 。
tracker.add("orland", 2);   // 添加 name="orland" 且 score=2 的景点。
tracker.get();              // 从好到坏的景点为：branford, alps, bradford, orland 。
                            // 返回 "bradford" ，因为当前为第 3 次调用 get() 。
tracker.add("orlando", 3);  // 添加 name="orlando" 且 score=3 的景点。
tracker.get();              // 从好到坏的景点为：branford, orlando, alps, bradford, orland 。
                            // 返回 "bradford".
tracker.add("alpine", 2);   // 添加 name="alpine" 且 score=2 的景点。
tracker.get();              // 从好到坏的景点为：branford, orlando, alpine, alps, bradford, orland 。
                            // 返回 "bradford" 。
tracker.get();              // 从好到坏的景点为：branford, orlando, alpine, alps, bradford, orland 。
                            // 返回 "orland" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>name</code>&nbsp;只包含小写英文字母，且每个景点名字互不相同。</li>
	<li><code>1 &lt;= name.length &lt;= 10</code></li>
	<li><code>1 &lt;= score &lt;= 10<sup>5</sup></code></li>
	<li>任意时刻，调用&nbsp;<code>get</code>&nbsp;的次数都不超过调用&nbsp;<code>add</code>&nbsp;的次数。</li>
	<li><strong>总共</strong>&nbsp;调用&nbsp;<code>add</code> 和&nbsp;<code>get</code>&nbsp;不超过&nbsp;<code>4 * 10<sup>4</sup></code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 系统需要在动态插入景点的同时，按「第 $1$ 好、第 $2$ 好、…」严格递增地查询。若每次查询都对全部景点排序，第 $q$ 次查询的代价约为 $O(n \log n)$，总操作次数较大时难以接受。
>
> 查询下标单调递增，且比较键为 $(-\textit{score},\textit{name})$，因此只需一个始终有序的序列，用下标直接取出当前名次。
>
> 为此我们用有序集合按该键维护全部景点，并用计数器 $i$ 记录已查询次数，每次 $\texttt{get}$ 将 $i$ 加一并返回第 $i$ 个元素的名字。

我们可以使用有序集合来存储景点，用一个变量 $i$ 来记录当前查询的次数，初始时 $i = -1$。

调用 `add` 方法时，我们将景点的评分取负数，这样就可以使用有序集合按照评分从大到小排序，如果评分相同，按照景点名字的字典序从小到大排序。

调用 `get` 方法时，我们将 $i$ 加一，然后返回有序集合中第 $i$ 个景点的名字。

每次操作的时间复杂度为 $O(\log n)$，其中 $n$ 为已添加的景点数。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> The tracker must insert attractions while answering queries in strictly increasing rank order. Sorting the whole list on every query costs about $O(n \log n)$ each time and is too heavy under a long operation sequence.
>
> Query indices only increase, and the comparison key is $(-\textit{score},\textit{name})$, so a single ordered sequence with direct index access suffices.
>
> We therefore keep all attractions in a sorted list under that key and a counter $i$ for how many times $\texttt{get}$ has been called, returning the name at index $i$ after incrementing it.

We can use an ordered set to store the attractions, and a variable $i$ to record the current number of queries, initially $i = -1$.

When calling the `add` method, we take the negative of the attraction's rating, so that we can use the ordered set to sort by rating in descending order. If the ratings are the same, sort by the dictionary order of the attraction names in ascending order.

When calling the `get` method, we increment $i$ by one, and then return the name of the $i$-th attraction in the ordered set.

The time complexity of each operation is $O(\log n)$, where $n$ is the number of added attractions. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化小根堆 minH、大根堆 maxH 与 cnt = 0"]) --> A{"当前操作类型?"}
    A -->|"add"| B["按 (-score, name) 将景点入小根堆 minH"]
    B --> C{"minH.size 大于 cnt?"}
    C -->|"是"| D["弹出 minH 堆顶移入 maxH"]
    C -->|"否"| A
    D --> A
    A -->|"get"| E["cnt 加 1, 从 maxH 弹顶入 minH 并返回 minH 堆顶"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2102 Sequentially Ordinal Rank Tracker.js](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/
 */

var SORTracker = function() {
  this.count = 0;
  this.minHeap = new _PQ((a, b) => a[0] - b[0] || b[1].localeCompare(a[1]));
  this.maxHeap = new _PQ((a, b) => b[0] - a[0] || a[1].localeCompare(b[1]));
};

/**
 * @param {string} name
 * @param {number} score
 * @return {void}
 */
SORTracker.prototype.add = function(name, score) {
  this.minHeap.enqueue([score, name]);
  this.maxHeap.enqueue(this.minHeap.dequeue());
};

/**
 * @return {string}
 */
SORTracker.prototype.get = function() {
  const maxElement = this.maxHeap.dequeue();
  this.minHeap.enqueue(maxElement);

  return maxElement[1];
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[2102 Sequentially Ordinal Rank Tracker.go](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.go)

```go
// @desc see:https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/

import "container/heap"

type rankItem struct {
	score int
	name  string
}

type rankHeap struct {
	items []rankItem
	isMin bool
}

func (h rankHeap) Len() int { return len(h.items) }
func (h rankHeap) Less(i, j int) bool {
	a, b := h.items[i], h.items[j]
	if h.isMin {
		if a.score != b.score {
			return a.score < b.score
		}
		return a.name > b.name
	}
	if a.score != b.score {
		return a.score > b.score
	}
	return a.name < b.name
}
func (h rankHeap) Swap(i, j int)       { h.items[i], h.items[j] = h.items[j], h.items[i] }
func (h *rankHeap) Push(x interface{}) { h.items = append(h.items, x.(rankItem)) }
func (h *rankHeap) Pop() interface{} {
	old := h.items
	n := len(old)
	x := old[n-1]
	h.items = old[:n-1]
	return x
}

type SORTracker struct {
	minHeap *rankHeap
	maxHeap *rankHeap
}

func Constructor() SORTracker {
	return SORTracker{
		minHeap: &rankHeap{isMin: true},
		maxHeap: &rankHeap{isMin: false},
	}
}

func (this *SORTracker) Add(name string, score int) {
	heap.Push(this.minHeap, rankItem{score: score, name: name})
	heap.Push(this.maxHeap, heap.Pop(this.minHeap))
}

func (this *SORTracker) Get() string {
	maxElement := heap.Pop(this.maxHeap).(rankItem)
	heap.Push(this.minHeap, maxElement)
	return maxElement.name
}
```

### Rust

> 源码：[2102 Sequentially Ordinal Rank Tracker.rs](./2102%20Sequentially%20Ordinal%20Rank%20Tracker.rs)

```rust
// @desc see:https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::{mem, str};

pub struct SORTracker {
    head: BinaryHeap<(Reverse<u32>, [u8; 10])>,
    tail: BinaryHeap<(u32, Reverse<[u8; 10]>)>,
}

impl SORTracker {
    fn new() -> Self {
        Self {
            head: BinaryHeap::new(),
            tail: BinaryHeap::new(),
        }
    }

    fn add(&mut self, name: String, score: i32) {
        fn parse_name(name: String) -> [u8; 10] {
            let mut result = [0; 10];

            result[..name.len()].copy_from_slice(name.as_bytes());

            result
        }

        let name = parse_name(name);
        let score = score.cast_unsigned();

        let item = self
            .head
            .peek_mut()
            .filter(|top| (score, Reverse(name)) > (top.0.0, Reverse(top.1)))
            .map_or((score, Reverse(name)), |mut top| {
                let (old_score, old_name) = mem::replace(&mut *top, (Reverse(score), name));

                (old_score.0, Reverse(old_name))
            });

        self.tail.push(item);
    }

    fn get(&mut self) -> String {
        let (score, Reverse(name)) = self.tail.pop().unwrap();

        self.head.push((Reverse(score), name));

        let length = name.iter().position(|&c| c == 0).unwrap_or(10);

        str::from_utf8(&name[..length]).unwrap().to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2102](https://leetcode.cn/problems/sequentially-ordinal-rank-tracker/description/) · [LeetCode #2102](https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/)。
