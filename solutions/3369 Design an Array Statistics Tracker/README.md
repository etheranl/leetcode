# [3369. 设计数组统计跟踪器 (Design an Array Statistics Tracker ) 🔒](https://leetcode.cn/problems/design-an-array-statistics-tracker/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`哈希表`、`二分查找`、`数据流`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-an-array-statistics-tracker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-an-array-statistics-tracker/description/) | 源码：[JavaScript](./3369%20Design%20an%20Array%20Statistics%20Tracker.js) · [Go](./3369%20Design%20an%20Array%20Statistics%20Tracker.go) · [Rust](./3369%20Design%20an%20Array%20Statistics%20Tracker.rs)

## 题目描述

<p>设计一个数据结构来跟踪它其中的值，并回答一些有关其平均值、中位数和众数的询问。</p>

<p>实现&nbsp;<code>StatisticsTracker</code> 类。</p>

<ul>
	<li><code>StatisticsTracker()</code>：用空数组初始化&nbsp;<code>StatisticsTracker</code>&nbsp;对象。</li>
	<li><code>void addNumber(int number)</code>：将&nbsp;<code>number</code>&nbsp;添加到数据结构中。</li>
	<li><code>void removeFirstAddedNumber()</code>：从数据结构删除最早添加的数字。</li>
	<li><code>int getMean()</code>：返回数据结构中数字向下取整的 <strong>平均值</strong>。</li>
	<li><code>int getMedian()</code>：返回数据结构中数字的 <strong>中位数</strong>。</li>
	<li><code>int getMode()</code>：返回数据结构中数字的 <strong>众数</strong>。如果有多个众数，返回最小的那个。</li>
</ul>

<p><b>注意：</b></p>

<ul>
	<li>数组的 <strong>平均值</strong> 是所有值的和除以数组中值的数量。</li>
	<li>数组的 <strong>中位数</strong> 是在非递减顺序排序后数组的中间元素。如果中位数有两个选择，则取两个值中较大的一个。</li>
	<li>数组的 <strong>众数</strong>&nbsp;是数组中出现次数最多的元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["StatisticsTracker", "addNumber", "addNumber", "addNumber", "addNumber", "getMean", "getMedian", "getMode", "removeFirstAddedNumber", "getMode"]<br />
[[], [4], [4], [2], [3], [], [], [], [], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, null, null, 3, 4, 4, null, 2] </span></p>

<p><strong>解释：</strong></p>
StatisticsTracker statisticsTracker = new StatisticsTracker();<br />
statisticsTracker.addNumber(4); // 现在数据结构中有 [4]<br />
statisticsTracker.addNumber(4); // 现在数据结构中有 [4, 4]<br />
statisticsTracker.addNumber(2); // 现在数据结构中有 [4, 4, 2]<br />
statisticsTracker.addNumber(3); // 现在数据结构中有 [4, 4, 2, 3]<br />
statisticsTracker.getMean(); // return 3<br />
statisticsTracker.getMedian(); // return 4<br />
statisticsTracker.getMode(); // return 4<br />
statisticsTracker.removeFirstAddedNumber(); // 现在数据结构中有 [4, 2, 3]<br />
statisticsTracker.getMode(); // return 2</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["StatisticsTracker", "addNumber", "addNumber", "getMean", "removeFirstAddedNumber", "addNumber", "addNumber", "removeFirstAddedNumber", "getMedian", "addNumber", "getMode"]<br />
[[], [9], [5], [], [], [5], [6], [], [], [8], []]</span></p>

<p><strong>输出：</strong><br />
<span class="example-io">[null, null, null, 7, null, null, null, null, 6, null, 5] </span></p>

<p><strong>解释：</strong></p>
StatisticsTracker statisticsTracker = new StatisticsTracker();<br />
statisticsTracker.addNumber(9); // 现在数据结构中有 [9]<br />
statisticsTracker.addNumber(5); // 现在数据结构中有 [9, 5]<br />
statisticsTracker.getMean(); // return 7<br />
statisticsTracker.removeFirstAddedNumber(); // 现在数据结构中有 [5]<br />
statisticsTracker.addNumber(5); // 现在数据结构中有 [5, 5]<br />
statisticsTracker.addNumber(6); // 现在数据结构中有 [5, 5, 6]<br />
statisticsTracker.removeFirstAddedNumber(); // 现在数据结构中有 [5, 6]<br />
statisticsTracker.getMedian(); // return 6<br />
statisticsTracker.addNumber(8); // 现在数据结构中有 [5, 6, 8]<br />
statisticsTracker.getMode(); // return 5</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= number &lt;= 10<sup>9</sup></code></li>
	<li><code>addNumber</code>，<code>removeFirstAddedNumber</code>，<code>getMean</code>，<code>getMedian</code>&nbsp;和&nbsp;<code>getMode</code>&nbsp;的总调用次数最多为&nbsp;<code>10<sup>5</sup></code>。</li>
	<li><code>removeFirstAddedNumber</code>，<code>getMean</code>，<code>getMedian</code>&nbsp;和&nbsp;<code>getMode</code>&nbsp;只会在数据结构中至少有一个元素时被调用。</li>
</ul>

## 解题思路（中文）

### 方法一：队列 + 哈希表 + 有序集合

> **思考**
>
> 需支持入队、删最早元素，以及 $O(\log n)$ 查询均值、中位数与众数。操作次数至 $10^5$。
>
> 队列保序，总和 $s$ 支撑均值；有序表 $sl$ 按下标取中位数；另一有序表按 $(-\textit{cnt},\textit{value})$ 取众数。
>
> 更新频率时先删旧对再插新对，保证众数集合与计数一致。

我们定义一个队列 $q$，用来存储添加的数字，一个变量 $s$，用来存储所有数字的和，一个哈希表 $\textit{cnt}$，用来存储每个数字的出现次数，一个有序集合 $sl$，用来存储所有数字，一个有序集合 $\textit{sl2}$，用来存储所有数字及其出现次数，按照出现次数降序、数值升序的顺序。

在 $\textit{addNumber}$ 方法中，我们将数字添加到队列 $q$ 中，将数字添加到有序集合 $sl$ 中，然后先将数字及其出现次数从有序集合 $\textit{sl2}$ 中删除，再更新数字的出现次数，最后将数字及其出现次数添加到有序集合 $\textit{sl2}$ 中，并更新所有数字的和。时间复杂度为 $O(\log n)$。

在 $\textit{removeFirstAddedNumber}$ 方法中，我们从队列 $q$ 中删除最早添加的数字，从有序集合 $sl$ 中删除数字，然后先将数字及其出现次数从有序集合 $\textit{sl2}$ 中删除，再更新数字的出现次数，最后将数字及其出现次数添加到有序集合 $\textit{sl2}$ 中，并更新所有数字的和。时间复杂度为 $O(\log n)$。

在 $\textit{getMean}$ 方法中，我们返回所有数字的和除以数字的数量，时间复杂度为 $O(1)$。

在 $\textit{getMedian}$ 方法中，我们返回有序集合 $sl$ 中的第 $\textit{len}(q) / 2$ 个数字，时间复杂度为 $O(1)$ 或 $O(\log n)$。

在 $\textit{getMode}$ 方法中，我们返回有序集合 $\textit{sl2}$ 中的第一个数字，时间复杂度 $O(1)$。

> 在 Python 中，我们可以直接按下标获取有序集合中的元素，在其它语言中，我们可以通过对顶堆实现。

空间复杂度 $O(n)$。其中 $n$ 为添加的数字的数量。

## Solution Explanation (English)

### Solution 1: Queue + Hash Table + Ordered Set

> **Thinking**
>
> We must enqueue, drop the oldest value, and query mean, median, and mode in $O(\log n)$ over $10^5$ operations.
>
> A queue keeps insertion order; $s$ is the sum for the mean; $sl$ is a sorted list for the median; another sorted list ordered by $(-\textit{cnt},\textit{value})$ yields the mode.
>
> Frequency updates delete the old pair before inserting the new one so the mode set stays consistent.

We define a queue $q$ to store the added numbers, a variable $s$ to store the sum of all numbers, a hash table $\textit{cnt}$ to store the occurrence count of each number, an ordered set $sl$ to store all numbers, and an ordered set $\textit{sl2}$ to store all numbers and their occurrence counts, sorted by occurrence count in descending order and by value in ascending order.

In the $\textit{addNumber}$ method, we add the number to the queue $q$, add the number to the ordered set $sl$, then remove the number and its occurrence count from the ordered set $\textit{sl2}$, update the occurrence count of the number, and finally add the number and its updated occurrence count to the ordered set $\textit{sl2}$, and update the sum of all numbers. The time complexity is $O(\log n)$.

In the $\textit{removeFirstAddedNumber}$ method, we remove the earliest added number from the queue $q$, remove the number from the ordered set $sl$, then remove the number and its occurrence count from the ordered set $\textit{sl2}$, update the occurrence count of the number, and finally add the number and its updated occurrence count to the ordered set $\textit{sl2}$, and update the sum of all numbers. The time complexity is $O(\log n)$.

In the $\textit{getMean}$ method, we return the sum of all numbers divided by the number of numbers. The time complexity is $O(1)$.

In the $\textit{getMedian}$ method, we return the $\textit{len}(q) / 2$-th number in the ordered set $sl$. The time complexity is $O(1)$ or $O(\log n)$.

In the $\textit{getMode}$ method, we return the first number in the ordered set $\textit{sl2}$. The time complexity is $O(1)$.

> In Python, we can directly access elements in an ordered set by index. In other languages, we can implement this using a heap.

The space complexity is $O(n)$, where $n$ is the number of added numbers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化队列、总和与多结构"]) --> A{"接收操作类型?"}
    A -->|"入队"| B["加数入队并更新总和、频次表及双堆/集合"]
    A -->|"出队"| C["弹出队首并在结构中扣减或惰性删除"]
    A -->|"查均值"| D(["返回总和除以当前长度"])
    A -->|"查中位数"| E(["弹出堆顶过期元素后返回双堆中间值"])
    A -->|"查众数"| F(["弹出频率堆顶过期对后返回最高频数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3369 Design an Array Statistics Tracker.js](./3369%20Design%20an%20Array%20Statistics%20Tracker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-an-array-statistics-tracker/description/
 */

var StatisticsTracker = function() {
  this.deque = [];
  this.count = new Map();
  this.frequencyHeap = new _PQ((a, b) => {
    if (a[0] !== b[0]) return b[0] - a[0];
    return a[1] - b[1];
  });
  this.total = 0;

  this.smallHeap = new _PQ((a, b) => b - a);
  this.largeHeap = new _PQ((a, b) => a - b);
  this.largeRemove = new Map();
  this.smallRemove = new Map();
  this.balance = 0;
};

/**
 * @param {number} number
 * @return {void}
 */
StatisticsTracker.prototype.addNumber = function(number) {
  this.deque.push(number);
  this.total += number;

  const currentCount = this.count.get(number) || 0;
  this.count.set(number, currentCount + 1);
  this.frequencyHeap.enqueue([this.count.get(number), number]);

  if (this.largeHeap.isEmpty() || number >= this.largeHeap.front()) {
    this.largeHeap.enqueue(number);
    this.balance += 1;
  } else {
    this.smallHeap.enqueue(number);
    this.balance -= 1;
  }

  this.keepBalance();
};

/**
 * @return {void}
 */
StatisticsTracker.prototype.removeFirstAddedNumber = function() {
  const value = this.deque.shift();

  const currentCount = this.count.get(value);
  this.count.set(value, currentCount - 1);
  if (this.count.get(value) > 0) {
    this.frequencyHeap.enqueue([this.count.get(value), value]);
  }

  this.total -= value;

  if (!this.largeHeap.isEmpty() && value >= this.largeHeap.front()) {
    this.largeRemove.set(value, (this.largeRemove.get(value) || 0) + 1);
    this.balance -= 1;
  } else {
    this.smallRemove.set(value, (this.smallRemove.get(value) || 0) + 1);
    this.balance += 1;
  }

  this.keepBalance();
};

/**
 * @return {void}
 */
StatisticsTracker.prototype.keepBalance = function() {
  if (this.balance > 1) {
    this.smallHeap.enqueue(this.largeHeap.dequeue());
    this.balance -= 2;
  }
  if (this.balance < 0) {
    this.largeHeap.enqueue(this.smallHeap.dequeue());
    this.balance += 2;
  }

  while (!this.smallHeap.isEmpty() && (this.smallRemove.get(this.smallHeap.front()) || 0) > 0) {
    const removed = this.smallHeap.dequeue();
    this.smallRemove.set(removed, this.smallRemove.get(removed) - 1);
  }

  while (!this.largeHeap.isEmpty() && (this.largeRemove.get(this.largeHeap.front()) || 0) > 0) {
    const removed = this.largeHeap.dequeue();
    this.largeRemove.set(removed, this.largeRemove.get(removed) - 1);
  }
};

/**
 * @return {number}
 */
StatisticsTracker.prototype.getMean = function() {
  return Math.floor(this.total / this.deque.length);
};

/**
 * @return {number}
 */
StatisticsTracker.prototype.getMedian = function() {
  return this.largeHeap.front();
};

/**
 * @return {number}
 */
StatisticsTracker.prototype.getMode = function() {
  while (!this.frequencyHeap.isEmpty()) {
    const [frequency, value] = this.frequencyHeap.front();
    if (this.count.get(value) === frequency) {
      return value;
    } else {
      this.frequencyHeap.dequeue();
    }
  }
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

> 源码：[3369 Design an Array Statistics Tracker.go](./3369%20Design%20an%20Array%20Statistics%20Tracker.go)

```go
// @desc see:https://leetcode.com/problems/design-an-array-statistics-tracker/description/

import "container/heap"

type freqEntry struct {
	freq int
	val  int
}

type freqMaxHeap []freqEntry

func (h freqMaxHeap) Len() int { return len(h) }
func (h freqMaxHeap) Less(i, j int) bool {
	if h[i].freq != h[j].freq {
		return h[i].freq > h[j].freq
	}
	return h[i].val < h[j].val
}
func (h freqMaxHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *freqMaxHeap) Push(x any)   { *h = append(*h, x.(freqEntry)) }
func (h *freqMaxHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type intMinHeap []int

func (h intMinHeap) Len() int           { return len(h) }
func (h intMinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h intMinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *intMinHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *intMinHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type intMaxHeap []int

func (h intMaxHeap) Len() int           { return len(h) }
func (h intMaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h intMaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *intMaxHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *intMaxHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type StatisticsTracker struct {
	deque         []int
	head          int
	count         map[int]int
	frequencyHeap freqMaxHeap
	total         int64
	smallHeap     intMaxHeap
	largeHeap     intMinHeap
	smallRemove   map[int]int
	largeRemove   map[int]int
	balance       int
}

func Constructor() StatisticsTracker {
	return StatisticsTracker{
		count:       make(map[int]int),
		smallRemove: make(map[int]int),
		largeRemove: make(map[int]int),
	}
}

func (this *StatisticsTracker) AddNumber(number int) {
	this.deque = append(this.deque, number)
	this.total += int64(number)

	this.count[number]++
	heap.Push(&this.frequencyHeap, freqEntry{this.count[number], number})

	if len(this.largeHeap) == 0 || number >= this.largeHeap[0] {
		heap.Push(&this.largeHeap, number)
		this.balance++
	} else {
		heap.Push(&this.smallHeap, number)
		this.balance--
	}

	this.keepBalance()
}

func (this *StatisticsTracker) RemoveFirstAddedNumber() {
	value := this.deque[this.head]
	this.head++
	if this.head > 1024 && this.head*2 >= len(this.deque) {
		this.deque = append([]int(nil), this.deque[this.head:]...)
		this.head = 0
	}

	this.count[value]--
	if this.count[value] > 0 {
		heap.Push(&this.frequencyHeap, freqEntry{this.count[value], value})
	}

	this.total -= int64(value)

	if len(this.largeHeap) > 0 && value >= this.largeHeap[0] {
		this.largeRemove[value]++
		this.balance--
	} else {
		this.smallRemove[value]++
		this.balance++
	}

	this.keepBalance()
}

func (this *StatisticsTracker) keepBalance() {
	if this.balance > 1 {
		heap.Push(&this.smallHeap, heap.Pop(&this.largeHeap).(int))
		this.balance -= 2
	}
	if this.balance < 0 {
		heap.Push(&this.largeHeap, heap.Pop(&this.smallHeap).(int))
		this.balance += 2
	}

	for len(this.smallHeap) > 0 && this.smallRemove[this.smallHeap[0]] > 0 {
		removed := heap.Pop(&this.smallHeap).(int)
		this.smallRemove[removed]--
	}

	for len(this.largeHeap) > 0 && this.largeRemove[this.largeHeap[0]] > 0 {
		removed := heap.Pop(&this.largeHeap).(int)
		this.largeRemove[removed]--
	}
}

func (this *StatisticsTracker) GetMean() int {
	return int(this.total / int64(len(this.deque)-this.head))
}

func (this *StatisticsTracker) GetMedian() int {
	return this.largeHeap[0]
}

func (this *StatisticsTracker) GetMode() int {
	for len(this.frequencyHeap) > 0 {
		top := this.frequencyHeap[0]
		if this.count[top.val] == top.freq {
			return top.val
		}
		heap.Pop(&this.frequencyHeap)
	}
	return 0
}
```

### Rust

> 源码：[3369 Design an Array Statistics Tracker.rs](./3369%20Design%20an%20Array%20Statistics%20Tracker.rs)

```rust
// @desc see:https://leetcode.com/problems/design-an-array-statistics-tracker/description/

use std::cmp::Reverse;
use std::collections::{BTreeSet, HashMap, VecDeque};

struct StatisticsTracker {
    queue: VecDeque<(i32, usize)>,
    next_id: usize,
    total: i64,
    count: HashMap<i32, i32>,
    freq_set: BTreeSet<(i32, Reverse<i32>)>,
    small: BTreeSet<(i32, usize)>,
    large: BTreeSet<(i32, usize)>,
}

impl StatisticsTracker {
    fn new() -> Self {
        Self {
            queue: VecDeque::new(),
            next_id: 0,
            total: 0,
            count: HashMap::new(),
            freq_set: BTreeSet::new(),
            small: BTreeSet::new(),
            large: BTreeSet::new(),
        }
    }

    fn rebalance(&mut self) {
        while self.large.len() > self.small.len() + 1 {
            if let Some(x) = self.large.pop_first() {
                self.small.insert(x);
            }
        }
        while self.small.len() > self.large.len() {
            if let Some(x) = self.small.pop_last() {
                self.large.insert(x);
            }
        }
    }

    fn add_number(&mut self, number: i32) {
        let id = self.next_id;
        self.next_id += 1;
        self.queue.push_back((number, id));
        self.total += number as i64;

        let old_cnt = self.count.get(&number).copied().unwrap_or(0);
        if old_cnt > 0 {
            self.freq_set.remove(&(old_cnt, Reverse(number)));
        }
        let new_cnt = old_cnt + 1;
        self.count.insert(number, new_cnt);
        self.freq_set.insert((new_cnt, Reverse(number)));

        let item = (number, id);
        if self.large.first().is_none_or(|&top| item >= top) {
            self.large.insert(item);
        } else {
            self.small.insert(item);
        }
        self.rebalance();
    }

    fn remove_first_added_number(&mut self) {
        let (number, id) = self.queue.pop_front().unwrap();
        self.total -= number as i64;

        let old_cnt = self.count[&number];
        self.freq_set.remove(&(old_cnt, Reverse(number)));
        let new_cnt = old_cnt - 1;
        if new_cnt > 0 {
            self.count.insert(number, new_cnt);
            self.freq_set.insert((new_cnt, Reverse(number)));
        } else {
            self.count.remove(&number);
        }

        let item = (number, id);
        if !self.large.remove(&item) {
            self.small.remove(&item);
        }
        self.rebalance();
    }

    fn get_mean(&self) -> i32 {
        (self.total / self.queue.len() as i64) as i32
    }

    fn get_median(&self) -> i32 {
        self.large.first().unwrap().0
    }

    fn get_mode(&self) -> i32 {
        self.freq_set.last().unwrap().1.0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3369](https://leetcode.cn/problems/design-an-array-statistics-tracker/description/) · [LeetCode #3369](https://leetcode.com/problems/design-an-array-statistics-tracker/description/)。
