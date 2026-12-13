# [1801. 积压订单中的订单总数 (Number of Orders in the Backlog)](https://leetcode.cn/problems/number-of-orders-in-the-backlog/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-orders-in-the-backlog/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-orders-in-the-backlog/description/) | 源码：[JavaScript](./1801%20Number%20of%20Orders%20in%20the%20Backlog.js) · [Go](./1801%20Number%20of%20Orders%20in%20the%20Backlog.go) · [Rust](./1801%20Number%20of%20Orders%20in%20the%20Backlog.rs)

## 题目描述

<p>给你一个二维整数数组 <code>orders</code> ，其中每个 <code>orders[i] = [price<sub>i</sub>, amount<sub>i</sub>, orderType<sub>i</sub>]</code> 表示有 <code>amount<sub>i</sub></code><sub> </sub>笔类型为 <code>orderType<sub>i</sub></code> 、价格为 <code>price<sub>i</sub></code> 的订单。</p>

<p>订单类型 <code>orderType<sub>i</sub></code> 可以分为两种：</p>

<ul>
	<li><code>0</code> 表示这是一批采购订单 <code>buy</code></li>
	<li><code>1</code> 表示这是一批销售订单 <code>sell</code></li>
</ul>

<p>注意，<code>orders[i]</code> 表示一批共计 <code>amount<sub>i</sub></code> 笔的独立订单，这些订单的价格和类型相同。对于所有有效的 <code>i</code> ，由 <code>orders[i]</code> 表示的所有订单提交时间均早于 <code>orders[i+1]</code> 表示的所有订单。</p>

<p>存在由未执行订单组成的 <strong>积压订单</strong> 。积压订单最初是空的。提交订单时，会发生以下情况：</p>

<ul>
	<li>如果该订单是一笔采购订单 <code>buy</code> ，则可以查看积压订单中价格 <strong>最低</strong> 的销售订单 <code>sell</code> 。如果该销售订单 <code>sell</code> 的价格 <strong>低于或等于</strong> 当前采购订单 <code>buy</code> 的价格，则匹配并执行这两笔订单，并将销售订单 <code>sell</code> 从积压订单中删除。否则，采购订单 <code>buy</code> 将会添加到积压订单中。</li>
	<li>反之亦然，如果该订单是一笔销售订单 <code>sell</code> ，则可以查看积压订单中价格 <strong>最高</strong> 的采购订单 <code>buy</code> 。如果该采购订单 <code>buy</code> 的价格 <strong>高于或等于</strong> 当前销售订单 <code>sell</code> 的价格，则匹配并执行这两笔订单，并将采购订单 <code>buy</code> 从积压订单中删除。否则，销售订单 <code>sell</code> 将会添加到积压订单中。</li>
</ul>

<p>输入所有订单后，返回积压订单中的 <strong>订单总数</strong> 。由于数字可能很大，所以需要返回对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1.png" style="width: 450px; height: 479px;" />
<pre>
<strong>输入：</strong>orders = [[10,5,0],[15,2,1],[25,1,1],[30,4,0]]
<strong>输出：</strong>6
<strong>解释：</strong>输入订单后会发生下述情况：
- 提交 5 笔采购订单，价格为 10 。没有销售订单，所以这 5 笔订单添加到积压订单中。
- 提交 2 笔销售订单，价格为 15 。没有采购订单的价格大于或等于 15 ，所以这 2 笔订单添加到积压订单中。
- 提交 1 笔销售订单，价格为 25 。没有采购订单的价格大于或等于 25 ，所以这 1 笔订单添加到积压订单中。
- 提交 4 笔采购订单，价格为 30 。前 2 笔采购订单与价格最低（价格为 15）的 2 笔销售订单匹配，从积压订单中删除这 2 笔销售订单。第 3 笔采购订单与价格最低的 1 笔销售订单匹配，销售订单价格为 25 ，从积压订单中删除这 1 笔销售订单。积压订单中不存在更多销售订单，所以第 4 笔采购订单需要添加到积压订单中。
最终，积压订单中有 5 笔价格为 10 的采购订单，和 1 笔价格为 30 的采购订单。所以积压订单中的订单总数为 6 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2.png" style="width: 450px; height: 584px;" />
<pre>
<strong>输入：</strong>orders = [[7,1000000000,1],[15,3,0],[5,999999995,0],[5,1,1]]
<strong>输出：</strong>999999984
<strong>解释：</strong>输入订单后会发生下述情况：
- 提交 10<sup>9</sup> 笔销售订单，价格为 7 。没有采购订单，所以这 10<sup>9</sup> 笔订单添加到积压订单中。
- 提交 3 笔采购订单，价格为 15 。这些采购订单与价格最低（价格为 7 ）的 3 笔销售订单匹配，从积压订单中删除这 3 笔销售订单。
- 提交 999999995 笔采购订单，价格为 5 。销售订单的最低价为 7 ，所以这 999999995 笔订单添加到积压订单中。
- 提交 1 笔销售订单，价格为 5 。这笔销售订单与价格最高（价格为 5 ）的 1 笔采购订单匹配，从积压订单中删除这 1 笔采购订单。
最终，积压订单中有 (1000000000-3) 笔价格为 7 的销售订单，和 (999999995-1) 笔价格为 5 的采购订单。所以积压订单中的订单总数为 1999999991 ，等于 999999984 % (10<sup>9</sup> + 7) 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= orders.length <= 10<sup>5</sup></code></li>
	<li><code>orders[i].length == 3</code></li>
	<li><code>1 <= price<sub>i</sub>, amount<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>orderType<sub>i</sub></code> 为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大小根堆） + 模拟

> **思考**
>
> 每笔订单都可能与当前积压中价格更优的对手盘成交，剩余部分再进入积压。若每次成交都线性扫描全部积压订单，单次匹配可至 $O(n)$，整体为 $O(n^2)$。 $n \le 10^5$，无法接受。
>
> 采购只要不高于报价的最低卖单，销售只要不低于报价的最高买单。为此分别用小根堆维护卖单、大根堆维护买单，堆顶即当前最优对手价。按输入顺序弹出并扣减数量，未成交部分再入堆，最后统计两堆剩余数量并对 $10^9+7$ 取模。

我们可以使用优先队列（大小根堆）维护当前的积压订单，其中大根堆 `buy` 维护积压的采购订单，小根堆 `sell` 维护积压的销售订单。堆中每个元素是一个二元组 $(\textit{price}, \textit{amount})$，表示价格为 $\textit{price}$ 的订单数量为 $\textit{amount}$。

接下来，我们遍历订单数组 `orders` ，根据题意模拟即可。

遍历结束后，我们将 `buy` 和 `sell` 中的订单数量相加，即为最终的积压订单数量。注意答案可能很大，需要对 $10^9 + 7$ 取模。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{orders}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max-Min Heap) + Simulation

> **Thinking**
>
> Each order may match against better-priced opposite orders already in the backlog, with the leftover entering the backlog. Scanning the entire backlog linearly for every match is $O(n)$ per order and $O(n^2)$ overall. With $n \le 10^5$ this is not acceptable.
>
> A buy only cares about the cheapest sell at or below its price; a sell only cares about the most expensive buy at or above its price. Maintain sells in a min-heap and buys in a max-heap so the best counterparty is at the top. Process orders in input order, popping and reducing amounts, then push any remainder. The answer is the total leftover amount modulo $10^9+7$.

We can use a priority queue (max-min heap) to maintain the current backlog of orders, where the max heap `buy` maintains the backlog of purchase orders, and the min heap `sell` maintains the backlog of sales orders. Each element in the heap is a tuple $(\textit{price}, \textit{amount})$, indicating that the number of orders at price $\textit{price}$ is $\textit{amount}$.

Next, we traverse the order array `orders`, and simulate according to the problem's requirements.

After the traversal, we add the order quantities in `buy` and `sell`, which is the final backlog of orders. Note that the answer may be very large, so we need to take the modulus of $10^9 + 7$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{orders}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入订单数组 orders"]) --> A["建买单大根堆 buy 与卖单小根堆 sell"]
    A --> B["按序取出订单 (price, amount, type)"]
    B --> C{"当前订单类型?"}
    C -->|"买单"| D["循环匹配价格 ≤ price 的最低卖单堆顶并扣减"]
    C -->|"卖单"| E["循环匹配价格 ≥ price 的最高买单堆顶并扣减"]
    D --> F["若仍有剩余数量则压入对应积压堆"]
    E --> F
    F --> Z(["累加两堆余量并对 10^9+7 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1801 Number of Orders in the Backlog.js](./1801%20Number%20of%20Orders%20in%20the%20Backlog.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-orders-in-the-backlog/description/
 */

/**
 * @param {number[][]} orders
 * @return {number}
 */
var getNumberOfBacklogOrders = function(orders) {
  const MOD = 1e9 + 7;
  const buyOrders = new _PQ((a, b) => a - b);
  const sellOrders = new _PQ((a, b) => a - b);

  for (let [price, amount, type] of orders) {
    if (type === 0) {
      const order = { price: -price, amount, originalPrice: price, valueOf: () => -price };
      while (amount > 0 && !sellOrders.isEmpty() && sellOrders.front().price <= price) {
        const sellOrder = sellOrders.dequeue();
        const matchAmount = Math.min(amount, sellOrder.amount);
        amount -= matchAmount;
        sellOrder.amount -= matchAmount;
        if (sellOrder.amount > 0) sellOrders.enqueue(sellOrder);
      }
      if (amount > 0) buyOrders.enqueue({ ...order, amount });
    } else {
      const order = { price, amount, valueOf: () => price };
      while (amount > 0 && !buyOrders.isEmpty() && buyOrders.front().originalPrice >= price) {
        const buyOrder = buyOrders.dequeue();
        const matchAmount = Math.min(amount, buyOrder.amount);
        amount -= matchAmount;
        buyOrder.amount -= matchAmount;
        if (buyOrder.amount > 0) buyOrders.enqueue(buyOrder);
      }
      if (amount > 0) sellOrders.enqueue({ ...order, amount });
    }
  }

  let total = 0;
  while (!buyOrders.isEmpty()) {
    total = (total + buyOrders.dequeue().amount) % MOD;
  }
  while (!sellOrders.isEmpty()) {
    total = (total + sellOrders.dequeue().amount) % MOD;
  }

  return total;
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

> 源码：[1801 Number of Orders in the Backlog.go](./1801%20Number%20of%20Orders%20in%20the%20Backlog.go)

```go
// @desc see:https://leetcode.com/problems/number-of-orders-in-the-backlog/description/

func getNumberOfBacklogOrders(orders [][]int) (ans int) {
	sell := hp{}
	buy := hp{}
	for _, e := range orders {
		p, a, t := e[0], e[1], e[2]
		if t == 0 {
			for a > 0 && len(sell) > 0 && sell[0].p <= p {
				q := heap.Pop(&sell).(pair)
				x, y := q.p, q.a
				if a >= y {
					a -= y
				} else {
					heap.Push(&sell, pair{x, y - a})
					a = 0
				}
			}
			if a > 0 {
				heap.Push(&buy, pair{-p, a})
			}
		} else {
			for a > 0 && len(buy) > 0 && -buy[0].p >= p {
				q := heap.Pop(&buy).(pair)
				x, y := q.p, q.a
				if a >= y {
					a -= y
				} else {
					heap.Push(&buy, pair{x, y - a})
					a = 0
				}
			}
			if a > 0 {
				heap.Push(&sell, pair{p, a})
			}
		}
	}
	const mod int = 1e9 + 7
	for len(buy) > 0 {
		ans += heap.Pop(&buy).(pair).a
	}
	for len(sell) > 0 {
		ans += heap.Pop(&sell).(pair).a
	}
	return ans % mod
}

type pair struct{ p, a int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].p < h[j].p }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1801 Number of Orders in the Backlog.rs](./1801%20Number%20of%20Orders%20in%20the%20Backlog.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-orders-in-the-backlog/description/

use std::cmp::{Ordering, Reverse};
use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

struct Order {
    price: u32,
    amount: u32,
}

impl PartialEq for Order {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Order {}

impl PartialOrd for Order {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Order {
    fn cmp(&self, other: &Self) -> Ordering {
        self.price.cmp(&other.price)
    }
}

impl Solution {
    pub fn get_number_of_backlog_orders(orders: Vec<Vec<i32>>) -> i32 {
        let mut buy = BinaryHeap::<Order>::new();
        let mut sell = BinaryHeap::<Reverse<Order>>::new();

        'outer: for order in orders {
            let [price, amount, order_type] = order.try_into().ok().unwrap();
            let price = price.cast_unsigned();
            let mut amount = amount.cast_unsigned();

            if order_type == 0 {
                while let Some(mut peek) = sell.peek_mut() {
                    let top = &peek.0;

                    if top.price <= price {
                        if top.amount < amount {
                            amount -= top.amount;
                            PeekMut::pop(peek);
                        } else {
                            if top.amount == amount {
                                PeekMut::pop(peek);
                            } else {
                                peek.0.amount -= amount;
                            }

                            continue 'outer;
                        }
                    } else {
                        break;
                    }
                }

                buy.push(Order { price, amount });
            } else {
                while let Some(mut peek) = buy.peek_mut() {
                    let top = &*peek;

                    if top.price >= price {
                        if top.amount < amount {
                            amount -= top.amount;
                            PeekMut::pop(peek);
                        } else {
                            if top.amount == amount {
                                PeekMut::pop(peek);
                            } else {
                                peek.amount -= amount;
                            }

                            continue 'outer;
                        }
                    } else {
                        break;
                    }
                }

                sell.push(Reverse(Order { price, amount }));
            }
        }

        let add = |x: u32, y: u32| {
            let z = x + y;

            z.checked_sub(1_000_000_007).unwrap_or(z)
        };

        let buy_orders = buy.iter().fold(0, |sum, order| add(sum, order.amount));
        let all_orders = sell.iter().fold(buy_orders, |sum, order| add(sum, order.0.amount));

        all_orders as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1801](https://leetcode.cn/problems/number-of-orders-in-the-backlog/description/) · [LeetCode #1801](https://leetcode.com/problems/number-of-orders-in-the-backlog/description/)。
