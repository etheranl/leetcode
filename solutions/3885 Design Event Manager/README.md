# [3885. 设计事件管理器 (Design Event Manager)](https://leetcode.cn/problems/design-event-manager/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-event-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-event-manager/description/) | 源码：[JavaScript](./3885%20Design%20Event%20Manager.js) · [Go](./3885%20Design%20Event%20Manager.go) · [Rust](./3885%20Design%20Event%20Manager.rs)

## 题目描述

<p>给你一组初始事件列表，其中每个事件有一个唯一的 <code>eventId</code> 和一个 <code>priority</code>（优先级）。</p>

<p>实现 <code>EventManager</code> 类：</p>

<ul>
	<li><code>EventManager(int[][] events)</code> 使用给定事件初始化管理器，其中 <code>events[i] = [eventId<sub>i</sub>, priority<sub>i</sub>]</code>。</li>
	<li><code>void updatePriority(int eventId, int newPriority)</code> 更新具有 id 为 <code>eventId</code> 的<strong>&nbsp;活跃&nbsp;</strong>事件的优先级为 <code>newPriority</code>。</li>
	<li><code>int pollHighest()</code> 移除并返回具有&nbsp;<strong>最高优先级&nbsp;</strong>的<strong>&nbsp;活跃事件&nbsp;</strong>的 <code>eventId</code>。如果有多个活动事件具有相同的优先级，则返回 <code>eventId</code> 最小的事件。如果没有活跃事件，则返回 -1。</li>
</ul>

<p>如果一个事件没有被 <code>pollHighest()</code> 移除，则称其为&nbsp;<strong>活跃事件</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["EventManager", "pollHighest", "updatePriority", "pollHighest", "pollHighest"]<br />
[[[[5, 7], [2, 7], [9, 4]]], [], [9, 7], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, 2, null, 5, 9] </span></p>

<p><strong>解释</strong></p>
EventManager eventManager = new EventManager([[5,7], [2,7], [9,4]]); // 使用三个事件初始化管理器<br />
eventManager.pollHighest(); // 两个事件 5 和 2 的优先级均为 7，因此返回 id 最小的事件 2<br />
eventManager.updatePriority(9, 7); // 将事件 9 的优先级更新为 7<br />
eventManager.pollHighest(); // 剩下的优先级最高的事件是 5 和 9，返回 5<br />
eventManager.pollHighest(); // 返回 9</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["EventManager", "pollHighest", "pollHighest", "pollHighest"]<br />
[[[[4, 1], [7, 2]]], [], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, 7, 4, -1] </span></p>

<p><strong>解释</strong></p>
EventManager eventManager = new EventManager([[4,1], [7,2]]); // 使用两个事件初始化管理器<br />
eventManager.pollHighest(); // 返回 7<br />
eventManager.pollHighest(); // 返回 4<br />
eventManager.pollHighest(); // 没有剩余事件，返回 -1</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= events.length &lt;= 10<sup>5</sup></code></li>
	<li><code>events[i] = [eventId, priority]</code></li>
	<li><code>1 &lt;= eventId &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= priority &lt;= 10<sup>9</sup></code></li>
	<li><code>events</code> 中的所有 <code>eventId</code> 值都是&nbsp;<strong>唯一的&nbsp;</strong>。</li>
	<li><code>1 &lt;= newPriority &lt;= 10<sup>9</sup></code></li>
	<li>对每次调用 <code>updatePriority</code>，<code>eventId</code> 都指向一个<strong>&nbsp;活跃事件</strong>。</li>
	<li>对 <code>updatePriority</code> 和 <code>pollHighest</code> 的总调用次数最多为 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 需按最高优先级取事件，并列取最小 $\textit{eventId}$，并支持改优先级。操作达 $10^5$。
>
> 取最高等价于有序集合的端点；改优先级必须先删旧键再插新键。
>
> 存 $(-\textit{priority},\textit{eventId})$ 使「优先级高、编号小」排在最前，哈希表记下当前优先级以便定位删除。
>
> 弹出时同步删除哈希项。

我们定义一个有序集合 $sl$ 来存储所有活跃事件的优先级和 id 的元组 $(-\textit{priority}, \textit{eventId})$，定义一个哈希表 $d$ 来存储每个事件的优先级。

初始时，我们遍历给定的事件列表，将所有事件的优先级和 id 的元组加入有序集合 $sl$ 中，并将每个事件的优先级存储在哈希表 $d$ 中。

对于 $\textit{updatePriority}(\textit{eventId}, \textit{newPriority})$ 操作，我们首先从哈希表 $d$ 中获取事件的旧优先级，然后从有序集合 $sl$ 中移除旧优先级和事件 id 的元组，接着将新优先级和事件 id 的元组加入有序集合 $sl$ 中，并更新哈希表 $d$ 中事件的优先级。

对于 $\textit{pollHighest}()$ 操作，我们首先检查有序集合 $sl$ 是否为空。如果为空，返回 -1。否则，我们从有序集合 $sl$ 中获取优先级最高的事件（即第一个元素），移除该事件的元组，并从哈希表 $d$ 中删除该事件的优先级信息，最后返回该事件的 id。

时间复杂度方面，初始化操作需要 $O(n \log n)$ 的时间，其中 $n$ 是初始事件的数量。每次调用 $\textit{updatePriority}$ 和 $\textit{pollHighest}$ 操作的时间复杂度为 $O(\log n)$。空间复杂度为 $O(n)$，其中 $n$ 是活跃事件的数量。

## Solution Explanation (English)

### Solution 1: Sorted Set

> **Thinking**
>
> Poll the highest-priority live event, breaking ties by smallest $\textit{eventId}$, and support priority updates. Up to $10^5$ operations.
>
> The max is an ordered-set endpoint; an update must erase the old key and insert the new one.
>
> Store $(-\textit{priority},\textit{eventId})$ so higher priority and smaller id come first, and a hash map remembers the current priority for deletion.
>
> A poll also drops the hash entry.

We define a sorted set $sl$ to store tuples of priority and id $(-\textit{priority}, \textit{eventId})$ for all active events, and a hash map $d$ to store the priority of each event.

During initialization, we iterate over the given event list, add the tuple of priority and id for each event into the sorted set $sl$, and store each event's priority in the hash map $d$.

For the $\textit{updatePriority}(\textit{eventId}, \textit{newPriority})$ operation, we first retrieve the old priority of the event from the hash map $d$, then remove the tuple of the old priority and event id from the sorted set $sl$, add the tuple of the new priority and event id into $sl$, and update the event's priority in $d$.

For the $\textit{pollHighest}()$ operation, we first check whether the sorted set $sl$ is empty. If it is, return -1. Otherwise, we retrieve the event with the highest priority (i.e., the first element) from $sl$, remove its tuple, delete the event's priority information from $d$, and return the event's id.

In terms of time complexity, initialization takes $O(n \log n)$ time, where $n$ is the number of initial events. Each call to $\textit{updatePriority}$ and $\textit{pollHighest}$ takes $O(\log n)$ time. The space complexity is $O(n)$, where $n$ is the number of active events.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 EventManager"]) --> A["维护活跃优先级表 priorityMap 与大根堆 (-priority, id)"]
    A --> B{"执行操作类型?"}
    B -->|"updatePriority"| C["更新 priorityMap 并向堆懒惰压入新元组"]
    B -->|"pollHighest"| D["弹出堆顶直至其优先级与 priorityMap 一致"]
    D --> E{"堆非空且找到有效事件?"}
    E -->|"是"| F["从 priorityMap 删除该事件并返回 eventId"]
    E -->|"否"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3885 Design Event Manager.js](./3885%20Design%20Event%20Manager.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-event-manager/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[][]} events
 */
var EventManager = function(events) {
  this.active = new Map();
  this.heap = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : a[1] - b[1]));
  for (const [id, priority] of events) {
    this.active.set(id, priority);
    this.heap.push([priority, id]);
  }
};

/** 
 * @param {number} eventId 
 * @param {number} newPriority
 * @return {void}
 */
EventManager.prototype.updatePriority = function(eventId, newPriority) {
  this.active.set(eventId, newPriority);
  this.heap.push([newPriority, eventId]);
};

/**
 * @return {number}
 */
EventManager.prototype.pollHighest = function() {
  while (this.heap.size > 0) {
    const [priority, id] = this.heap.pop();
    if (this.active.get(id) === priority) {
      this.active.delete(id);
      return id;
    }
  }
  return -1;
};
```

### Go

> 源码：[3885 Design Event Manager.go](./3885%20Design%20Event%20Manager.go)

```go
// @desc see:https://leetcode.com/problems/design-event-manager/description/

import "container/heap"

type eventItem struct {
	priority int
	id       int
}

type eventHeap []eventItem

func (h eventHeap) Len() int { return len(h) }
func (h eventHeap) Less(i, j int) bool {
	if h[i].priority != h[j].priority {
		return h[i].priority > h[j].priority
	}
	return h[i].id < h[j].id
}
func (h eventHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *eventHeap) Push(x any)   { *h = append(*h, x.(eventItem)) }
func (h *eventHeap) Pop() any {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type EventManager struct {
	active map[int]int
	h      eventHeap
}

func Constructor(events [][]int) EventManager {
	active := make(map[int]int, len(events))
	h := make(eventHeap, 0, len(events))
	for _, e := range events {
		id, p := e[0], e[1]
		active[id] = p
		h = append(h, eventItem{priority: p, id: id})
	}
	heap.Init(&h)
	return EventManager{active: active, h: h}
}

func (this *EventManager) UpdatePriority(eventId int, newPriority int) {
	this.active[eventId] = newPriority
	heap.Push(&this.h, eventItem{priority: newPriority, id: eventId})
}

func (this *EventManager) PollHighest() int {
	for this.h.Len() > 0 {
		top := heap.Pop(&this.h).(eventItem)
		if p, ok := this.active[top.id]; ok && p == top.priority {
			delete(this.active, top.id)
			return top.id
		}
	}
	return -1
}
```

### Rust

> 源码：[3885 Design Event Manager.rs](./3885%20Design%20Event%20Manager.rs)

```rust
// @desc see:https://leetcode.com/problems/design-event-manager/description/

use std::cell::RefCell;
use std::cmp::Reverse;
use std::collections::{BTreeSet, HashMap};

struct EventManager {
    inner: RefCell<(BTreeSet<(Reverse<i32>, i32)>, HashMap<i32, i32>)>,
}

impl EventManager {
    fn new(events: Vec<Vec<i32>>) -> Self {
        let mut set = BTreeSet::new();
        let mut map = HashMap::with_capacity(events.len());
        for e in events {
            let (id, p) = (e[0], e[1]);
            set.insert((Reverse(p), id));
            map.insert(id, p);
        }
        Self {
            inner: RefCell::new((set, map)),
        }
    }

    fn update_priority(&self, event_id: i32, new_priority: i32) {
        let mut guard = self.inner.borrow_mut();
        let (set, map) = &mut *guard;
        if let Some(old) = map.insert(event_id, new_priority) {
            set.remove(&(Reverse(old), event_id));
        }
        set.insert((Reverse(new_priority), event_id));
    }

    fn poll_highest(&self) -> i32 {
        let mut guard = self.inner.borrow_mut();
        let (set, map) = &mut *guard;
        if let Some((_, id)) = set.pop_first() {
            map.remove(&id);
            id
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3885](https://leetcode.cn/problems/design-event-manager/description/) · [LeetCode #3885](https://leetcode.com/problems/design-event-manager/description/)。
