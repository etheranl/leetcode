# [2034. 股票价格波动 (Stock Price Fluctuation )](https://leetcode.cn/problems/stock-price-fluctuation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`数据流`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/stock-price-fluctuation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stock-price-fluctuation/description/) | 源码：[JavaScript](./2034%20Stock%20Price%20Fluctuation.js) · [Go](./2034%20Stock%20Price%20Fluctuation.go) · [Rust](./2034%20Stock%20Price%20Fluctuation.rs)

## 题目描述

<p>给你一支股票价格的数据流。数据流中每一条记录包含一个 <strong>时间戳</strong>&nbsp;和该时间点股票对应的 <strong>价格</strong>&nbsp;。</p>

<p>不巧的是，由于股票市场内在的波动性，股票价格记录可能不是按时间顺序到来的。某些情况下，有的记录可能是错的。如果两个有相同时间戳的记录出现在数据流中，前一条记录视为错误记录，后出现的记录 <b>更正</b>&nbsp;前一条错误的记录。</p>

<p>请你设计一个算法，实现：</p>

<ul>
	<li><strong>更新 </strong>股票在某一时间戳的股票价格，如果有之前同一时间戳的价格，这一操作将&nbsp;<strong>更正</strong>&nbsp;之前的错误价格。</li>
	<li>找到当前记录里 <b>最新股票价格</b>&nbsp;。<strong>最新股票价格</strong>&nbsp;定义为时间戳最晚的股票价格。</li>
	<li>找到当前记录里股票的 <strong>最高价格</strong>&nbsp;。</li>
	<li>找到当前记录里股票的 <strong>最低价格</strong>&nbsp;。</li>
</ul>

<p>请你实现&nbsp;<code>StockPrice</code>&nbsp;类：</p>

<ul>
	<li><code>StockPrice()</code>&nbsp;初始化对象，当前无股票价格记录。</li>
	<li><code>void update(int timestamp, int price)</code>&nbsp;在时间点 <code>timestamp</code>&nbsp;更新股票价格为 <code>price</code>&nbsp;。</li>
	<li><code>int current()</code>&nbsp;返回股票 <strong>最新价格</strong>&nbsp;。</li>
	<li><code>int maximum()</code>&nbsp;返回股票 <strong>最高价格</strong>&nbsp;。</li>
	<li><code>int minimum()</code>&nbsp;返回股票 <strong>最低价格</strong>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>
["StockPrice", "update", "update", "current", "maximum", "update", "maximum", "update", "minimum"]
[[], [1, 10], [2, 5], [], [], [1, 3], [], [4, 2], []]
<strong>输出：</strong>
[null, null, null, 5, 10, null, 5, null, 2]

<strong>解释：</strong>
StockPrice stockPrice = new StockPrice();
stockPrice.update(1, 10); // 时间戳为 [1] ，对应的股票价格为 [10] 。
stockPrice.update(2, 5);  // 时间戳为 [1,2] ，对应的股票价格为 [10,5] 。
stockPrice.current();     // 返回 5 ，最新时间戳为 2 ，对应价格为 5 。
stockPrice.maximum();     // 返回 10 ，最高价格的时间戳为 1 ，价格为 10 。
stockPrice.update(1, 3);  // 之前时间戳为 1 的价格错误，价格更新为 3 。
                          // 时间戳为 [1,2] ，对应股票价格为 [3,5] 。
stockPrice.maximum();     // 返回 5 ，更正后最高价格为 5 。
stockPrice.update(4, 2);  // 时间戳为 [1,2,4] ，对应价格为 [3,5,2] 。
stockPrice.minimum();     // 返回 2 ，最低价格时间戳为 4 ，价格为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= timestamp, price &lt;= 10<sup>9</sup></code></li>
	<li><code>update</code>，<code>current</code>，<code>maximum</code>&nbsp;和&nbsp;<code>minimum</code>&nbsp;<strong>总</strong> 调用次数不超过&nbsp;<code>10<sup>5</sup></code>&nbsp;。</li>
	<li><code>current</code>，<code>maximum</code>&nbsp;和&nbsp;<code>minimum</code>&nbsp;被调用时，<code>update</code>&nbsp;操作 <strong>至少</strong>&nbsp;已经被调用过 <strong>一次</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 需支持更正历史时刻的价格，并查询当前价、最高价、最低价，总操作 $10^5$。仅哈希表无法取最值；仅有序集合无法按时间点覆盖。
>
> 哈希表 $d$ 存时刻到价格，有序多重集 $ls$ 存当前所有价格。更新时若时刻已存在，先删旧价再插入新价，并维护最大时刻 $\textit{last}$。
>
> 当前价为 $d[\textit{last}]$，最值取 $ls$ 两端。

我们定义以下几个数据结构或变量，其中：

- `d`：表示一个哈希表，用于存储时间戳和对应的价格；
- `ls`：表示一个有序集合，用于存储所有的价格；
- $\textit{last}$：表示最后一次更新的时间戳。

那么，我们可以得到以下几个操作：

- `update(timestamp, price)`：更新时间戳 $\textit{timestamp}$ 对应的价格为 $\textit{price}$。如果 $\textit{timestamp}$ 已经存在，那么我们需要先将其对应的价格从有序集合中删除，再将其更新为 $\textit{price}$。否则，我们直接将其更新为 $\textit{price}$。然后，我们需要更新 $\textit{last}$ 为 `max(last, timestamp)`。时间复杂度为 $O(\log n)$。
- `current()`：返回 $\textit{last}$ 对应的价格。时间复杂度为 $O(1)$。
- `maximum()`：返回有序集合中的最大值。时间复杂度为 $O(\log n)$。
- `minimum()`：返回有序集合中的最小值。时间复杂度为 $O(\log n)$。

空间复杂度 $O(n)$。其中 $n$ 为 $\textit{update}$ 操作的次数。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> We must correct past timestamps and query current, max, and min prices in $10^5$ operations. A hash map alone cannot get extrema; a sorted set alone cannot overwrite by time.
>
> Map $d$ stores time$\to$price; ordered multiset $ls$ stores live prices. On update, remove the old price if the time exists, insert the new one, and track the latest time $\textit{last}$.
>
> Current is $d[\textit{last}]$; extrema are the ends of $ls$.

We define the following data structures or variables:

- `d`: a hash table that stores the timestamp and the corresponding price;
- `ls`: an ordered set that stores all prices;
- $\textit{last}$: the timestamp of the last update.

Then, we can perform the following operations:

- `update(timestamp, price)`: update the price corresponding to the timestamp $\textit{timestamp}$ to $\textit{price}$. If $\textit{timestamp}$ already exists, we need to first remove its corresponding price from the ordered set, and then update it to $\textit{price}$. Otherwise, we directly update it to $\textit{price}$. Then, we need to update $\textit{last}$ to `max(last, timestamp)`. The time complexity is $O(\log n)$.
- `current()`: return the price corresponding to $\textit{last}$. The time complexity is $O(1)$.
- `maximum()`: return the maximum value in the ordered set. The time complexity is $O(\log n)$.
- `minimum()`: return the minimum value in the ordered set. The time complexity is $O(\log n)$.

The space complexity is $O(n)$, where $n$ is the number of $\textit{update}$ operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 StockPrice 操作"]) --> A{"判断操作类型"}
    A -->|"update"| B["哈希表更新时间戳价格, 维护最大时间戳"]
    B --> C["将新价格与时间戳入大小顶堆或有序集"]
    A -->|"current"| D(["返回最大时间戳对应价格"])
    A -->|"maximum / minimum"| E["弹出堆顶已过期时间戳的旧记录"]
    E --> F(["返回当前堆顶最高价或最低价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2034 Stock Price Fluctuation.js](./2034%20Stock%20Price%20Fluctuation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stock-price-fluctuation/description/
 */

var StockPrice = function() {
  this.timestamps = new Map();
  this.highestTimestamp = 0;
  this.minHeap = new _PQ((a, b) => a[0] - b[0]);
  this.maxHeap = new _PQ((a, b) => b[0] - a[0]);
};

/**
 * @param {number} timestamp
 * @param {number} price
 * @return {void}
 */
StockPrice.prototype.update = function(timestamp, price) {
  this.timestamps.set(timestamp, price);
  this.highestTimestamp = Math.max(this.highestTimestamp, timestamp);

  this.minHeap.enqueue([price, timestamp]);
  this.maxHeap.enqueue([price, timestamp]);
};

/**
 * @return {number}
 */
StockPrice.prototype.current = function() {
  return this.timestamps.get(this.highestTimestamp);
};

/**
 * @return {number}
 */
StockPrice.prototype.maximum = function() {
  let [currPrice, timestamp] = this.maxHeap.dequeue();

  while (currPrice !== this.timestamps.get(timestamp)) {
    [currPrice, timestamp] = this.maxHeap.dequeue();
  }

  this.maxHeap.enqueue([currPrice, timestamp]);
  return currPrice;
};

/**
 * @return {number}
 */
StockPrice.prototype.minimum = function() {
  let [currPrice, timestamp] = this.minHeap.dequeue();

  while (currPrice !== this.timestamps.get(timestamp)) {
    [currPrice, timestamp] = this.minHeap.dequeue();
  }

  this.minHeap.enqueue([currPrice, timestamp]);
  return currPrice;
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

> 源码：[2034 Stock Price Fluctuation.go](./2034%20Stock%20Price%20Fluctuation.go)

```go
// @desc see:https://leetcode.com/problems/stock-price-fluctuation/description/

type StockPrice struct {
	d    map[int]int
	ls   *redblacktree.Tree
	last int
}

func Constructor() StockPrice {
	return StockPrice{
		d:    make(map[int]int),
		ls:   redblacktree.NewWithIntComparator(),
		last: 0,
	}
}

func (this *StockPrice) Update(timestamp int, price int) {
	merge := func(rbt *redblacktree.Tree, key, value int) {
		if v, ok := rbt.Get(key); ok {
			nxt := v.(int) + value
			if nxt == 0 {
				rbt.Remove(key)
			} else {
				rbt.Put(key, nxt)
			}
		} else {
			rbt.Put(key, value)
		}
	}
	if v, ok := this.d[timestamp]; ok {
		merge(this.ls, v, -1)
	}
	this.d[timestamp] = price
	merge(this.ls, price, 1)
	this.last = max(this.last, timestamp)
}

func (this *StockPrice) Current() int {
	return this.d[this.last]
}

func (this *StockPrice) Maximum() int {
	return this.ls.Right().Key.(int)
}

func (this *StockPrice) Minimum() int {
	return this.ls.Left().Key.(int)
}

/**
 * Your StockPrice object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Update(timestamp,price);
 * param_2 := obj.Current();
 * param_3 := obj.Maximum();
 * param_4 := obj.Minimum();
 */
```

### Rust

> 源码：[2034 Stock Price Fluctuation.rs](./2034%20Stock%20Price%20Fluctuation.rs)

```rust
// @desc see:https://leetcode.com/problems/stock-price-fluctuation/description/

use std::cmp::{Ordering, Reverse};
use std::collections::{BinaryHeap, HashMap};

struct Item<K> {
    price: K,
    timestamp: i32,
}

impl<K> PartialEq for Item<K>
where
    K: Ord,
{
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl<K> Eq for Item<K> where K: Ord {}

impl<K> PartialOrd for Item<K>
where
    K: Ord,
{
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl<K> Ord for Item<K>
where
    K: Ord,
{
    fn cmp(&self, other: &Self) -> Ordering {
        self.price.cmp(&other.price)
    }
}

pub struct StockPrice {
    prices: HashMap<i32, i32>,
    max_prices: BinaryHeap<Item<i32>>,
    min_prices: BinaryHeap<Item<Reverse<i32>>>,
    current_time: i32,
    current_price: i32,
}

impl StockPrice {
    fn new() -> Self {
        Self {
            prices: HashMap::new(),
            max_prices: BinaryHeap::new(),
            min_prices: BinaryHeap::new(),
            current_time: 0,
            current_price: 0,
        }
    }

    fn update(&mut self, timestamp: i32, price: i32) {
        self.prices.insert(timestamp, price);

        self.max_prices.push(Item { price, timestamp });

        self.min_prices.push(Item {
            price: Reverse(price),
            timestamp,
        });

        if timestamp >= self.current_time {
            self.current_time = timestamp;
            self.current_price = price;
        }
    }

    fn current(&self) -> i32 {
        self.current_price
    }

    fn maximum(&mut self) -> i32 {
        loop {
            let top = self.max_prices.peek().unwrap();

            if top.price == self.prices[&top.timestamp] {
                return top.price;
            }

            self.max_prices.pop();
        }
    }

    fn minimum(&mut self) -> i32 {
        loop {
            let top = self.min_prices.peek().unwrap();

            if top.price.0 == self.prices[&top.timestamp] {
                return top.price.0;
            }

            self.min_prices.pop();
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2034](https://leetcode.cn/problems/stock-price-fluctuation/description/) · [LeetCode #2034](https://leetcode.com/problems/stock-price-fluctuation/description/)。
