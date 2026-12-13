# [3815. 设计拍卖系统 (Design Auction System)](https://leetcode.cn/problems/design-auction-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/design-auction-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-auction-system/description/) | 源码：[JavaScript](./3815%20Design%20Auction%20System.js) · [Go](./3815%20Design%20Auction%20System.go) · [Rust](./3815%20Design%20Auction%20System.rs)

## 题目描述

<p>请你设计一个拍卖系统，该系统可以实时管理来自多个用户的出价。</p>

<p>每个出价都与一个 <code>userId</code>（用户 ID）、一个 <code>itemId</code>（商品 ID）和一个 <code>bidAmount</code>（出价金额）相关联。</p>

<p>实现 <code>AuctionSystem</code> 类：</p>

<ul>
	<li><code>AuctionSystem()</code>: 初始化 <code>AuctionSystem</code> 对象。</li>
	<li><code>void addBid(int userId, int itemId, int bidAmount)</code>: 为 <code>itemId</code> 添加 <code>userId</code> 的一条新的出价，金额为 <code>bidAmount</code>。如果同一个 <code>userId</code> 已经对 <code>itemId</code> 出过价，则&nbsp;<strong>用新的 <code>bidAmount</code> 替换</strong>&nbsp;原有出价。</li>
	<li><code>void updateBid(int userId, int itemId, int newAmount)</code>: 将 <code>userId</code> 对 <code>itemId</code> 的已有出价更新为 <code>newAmount</code>。题目数据 <strong>保证&nbsp;</strong>此出价&nbsp;<strong>一定存在</strong>。</li>
	<li><code>void removeBid(int userId, int itemId)</code>: 移除 <code>userId</code> 对 <code>itemId</code> 的出价。题目数据&nbsp;&nbsp;<strong>保证</strong>&nbsp;此出价<strong>&nbsp;一定存在</strong>。</li>
	<li><code>int getHighestBidder(int itemId)</code>: 返回对 <code>itemId</code> 出价最高的用户 <code>userId</code>。如果有多个用户的出价<strong>&nbsp;相同且最高</strong>，返回 <code>userId</code> 较大的用户。如果该商品没有任何出价，则返回 -1。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong><br />
<span class="example-io">["AuctionSystem", "addBid", "addBid", "getHighestBidder", "updateBid", "getHighestBidder", "removeBid", "getHighestBidder", "getHighestBidder"]<br />
[[], [1, 7, 5], [2, 7, 6], [7], [1, 7, 8], [7], [2, 7], [7], [3]]</span></p>

<p><strong>输出:</strong><br />
<span class="example-io">[null, null, null, 2, null, 1, null, 1, -1]</span></p>

<p><strong>解释:</strong></p>

<pre>
AuctionSystem auctionSystem = new AuctionSystem(); // 初始化拍卖系统
auctionSystem.addBid(1, 7, 5); // 用户 1 对商品 7 出价 5
auctionSystem.addBid(2, 7, 6); // 用户 2 对商品 7 出价 6
auctionSystem.getHighestBidder(7); // 返回 2，因为用户 2 的出价最高
auctionSystem.updateBid(1, 7, 8); // 用户 1 更新对商品 7 的出价为 8
auctionSystem.getHighestBidder(7); // 返回 1，因为用户 1 的出价现在最高
auctionSystem.removeBid(2, 7); // 移除用户 2 对商品 7 的出价
auctionSystem.getHighestBidder(7); // 返回 1，因为用户 1 是当前最高出价者
auctionSystem.getHighestBidder(3); // 返回 -1，因为商品 3 没有任何出价
</pre>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= userId, itemId &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= bidAmount, newAmount &lt;= 10<sup>9</sup></code></li>
	<li>最多调用 <code>5 * 10<sup>4</sup></code> 次 <code>addBid</code>、<code>updateBid</code>、<code>removeBid</code> 和 <code>getHighestBidder</code>。</li>
	<li>输入保证，对于 <code>updateBid</code> 和 <code>removeBid</code> 操作，给定的 <code>userId</code> 和 <code>itemId</code> 的出价一定有效。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序集合

> **思考**
>
> 需支持增改删出价，并查询某商品的最高出价者；并列取更大 $\textit{userId}$。调用达 $5 \times 10^4$，线性扫商品出价不可行。
>
> 最高价查询要在有序结构上取端点；改删则必须能定位该用户的旧出价并移除。
>
> 为此用 $\textit{items}[\textit{itemId}]$ 存 $(\textit{bidAmount},\textit{userId})$ 的有序集合，用 $\textit{users}$ 记下每个用户对商品的当前金额以便 $O(\log m)$ 删除。
>
> 添加时若已有旧价先删除再插入；最高者即有序集合末元的用户。两表同步，保证每次操作对数时间。

我们定义两个哈希表，其中 $\textit{items}$ 用于存储每个商品的所有出价信息，即 $\textit{items}[\textit{itemId}]$ 存储一个有序集合，集合中的每个元素为一个二元组 $(\textit{bidAmount}, \textit{userId})$，表示某个用户对该商品的出价金额。由于我们需要快速获取出价最高的用户，因此该有序集合需要按照出价金额从小到大排序，如果出价金额相同，则按照用户 ID 从小到大排序；另一个哈希表 $\textit{users}$ 用于存储每个用户对各个商品的出价信息，即 $\textit{users}[\textit{userId}][\textit{itemId}]$ 存储该用户对该商品的出价金额。

对于 `addBid(userId, itemId, bidAmount)` 操作，我们首先检查该用户是否已经对该商品出过价，如果是，则调用 `removeBid(userId, itemId)` 方法移除原有出价；然后将新的出价信息添加到 $\textit{users}$ 和 $\textit{items}$ 中。

对于 `updateBid(userId, itemId, newAmount)` 操作，我们首先从 $\textit{users}$ 中获取该用户对该商品的原有出价金额，然后在 $\textit{items}$ 中移除对应的二元组 $(\textit{oldAmount}, \textit{userId})$，再将新的出价信息添加到 $\textit{items}$ 中，并更新 $\textit{users}$ 中的出价金额。

对于 `removeBid(userId, itemId)` 操作，我们首先从 $\textit{users}$ 中获取该用户对该商品的原有出价金额，然后在 $\textit{items}$ 中移除对应的二元组 $(\textit{oldAmount}, \textit{userId})$，最后从 $\textit{users}$ 中删除该用户对该商品的出价信息。

对于 `getHighestBidder(itemId)` 操作，我们首先检查 $\textit{items}[\textit{itemId}]$ 是否为空，如果为空则返回 -1；否则返回该有序集合中最后一个元素的用户 ID，即出价最高的用户。

时间复杂度方面，每次操作的时间复杂度均为 $O(\log m)$，其中 $m$ 为当前商品的出价数量。空间复杂度为 $O(n)$，其中 $n$ 为所有出价的总数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Ordered Set

> **Thinking**
>
> We must add, update, and remove bids, and query the highest bidder of an item, breaking ties by larger $\textit{userId}$. Up to $5 \times 10^4$ calls forbid scanning an item's bids.
>
> The max query wants an ordered endpoint; updates and deletes must find and erase that user's previous bid.
>
> Store $(\textit{bidAmount},\textit{userId})$ in an ordered set per item, and keep $\textit{users}$ as the current amount so a delete is $O(\log m)$.
>
> On add, drop an existing bid first; the highest bidder is the last pair's user. The two maps stay in sync so every operation is logarithmic.

We define two hash tables. `items` is used to store all bid information for each item, where `items[itemId]` stores an ordered set. Each element in the set is a tuple `(bidAmount, userId)`, representing a user's bid amount for that item. Since we need to quickly retrieve the user with the highest bid, this ordered set needs to be sorted by bid amount in ascending order. If bid amounts are identical, they are sorted by user ID in ascending order. The other hash table $\textit{users}$ is used to store the bid information of each user for each item, where `users[userId][itemId]` stores the user's bid amount for that item.

For the `addBid(userId, itemId, bidAmount)` operation, we first check if the user has already placed a bid on the item. If they have, we call the `removeBid(userId, itemId)` method to remove the original bid; then we add the new bid information to $\textit{users}$ and `items`.

For the `updateBid(userId, itemId, newAmount)` operation, we first retrieve the user's original bid amount for the item from $\textit{users}$, then remove the corresponding tuple `(oldAmount, userId)` from `items`, add the new bid information to `items`, and update the bid amount in $\textit{users}$.

For the `removeBid(userId, itemId)` operation, we first retrieve the user's original bid amount for the item from $\textit{users}$, then remove the corresponding tuple `(oldAmount, userId)` from `items`, and finally delete the user's bid information for that item from $\textit{users}$.

For the `getHighestBidder(itemId)` operation, we first check if `items[itemId]` is empty. If it is, we return -1; otherwise, we return the user ID of the last element in the ordered set, which corresponds to the highest bidder.

In terms of time complexity, each operation takes $O(\log m)$ time, where $m$ is the number of bids for the current item. The space complexity is $O(n)$, where $n$ is the total number of bids.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收增删改出价与最高出价查询"]) --> A["用哈希表 users 记录 (userId, itemId) 的最新出价"]
    A --> B["每个商品 itemId 维护按 (出价, userId) 排序的最大堆"]
    B --> C{"执行何种操作?"}
    C -->|"增改删"| D["更新 users 映射并向对应商品堆压入新状态"]
    C -->|"查最高出价"| E["持续弹出与 users 当前记录不符的过期堆顶"]
    E --> Z(["返回有效堆顶出价者 userId 或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3815 Design Auction System.js](./3815%20Design%20Auction%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-auction-system/description/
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
var AuctionSystem = function() {
  this.items = new Map();
};

/** 
 * @param {number} userId 
 * @param {number} itemId 
 * @param {number} bidAmount
 * @return {void}
 */
AuctionSystem.prototype.addBid = function(userId, itemId, bidAmount) {
  let entry = this.items.get(itemId);
  if (!entry) {
    entry = {
      bids: new Map(),
      heap: new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : b[1] - a[1])),
    };
    this.items.set(itemId, entry);
  }
  entry.bids.set(userId, bidAmount);
  entry.heap.push([bidAmount, userId]);
};

/** 
 * @param {number} userId 
 * @param {number} itemId 
 * @param {number} newAmount
 * @return {void}
 */
AuctionSystem.prototype.updateBid = function(userId, itemId, newAmount) {
  const entry = this.items.get(itemId);
  entry.bids.set(userId, newAmount);
  entry.heap.push([newAmount, userId]);
};

/** 
 * @param {number} userId 
 * @param {number} itemId
 * @return {void}
 */
AuctionSystem.prototype.removeBid = function(userId, itemId) {
  const entry = this.items.get(itemId);
  entry.bids.delete(userId);
};

/** 
 * @param {number} itemId
 * @return {number}
 */
AuctionSystem.prototype.getHighestBidder = function(itemId) {
  const entry = this.items.get(itemId);
  if (!entry) return -1;
  const { bids, heap } = entry;
  while (heap.size > 0) {
    const [amount, userId] = heap.peek();
    if (bids.get(userId) === amount) {
      return userId;
    }
    heap.pop();
  }
  return -1;
};
```

### Go

> 源码：[3815 Design Auction System.go](./3815%20Design%20Auction%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-auction-system/description/

type bidEntry3815 struct {
	amount int
	userId int
}

type bidHeap3815 []bidEntry3815

func (h *bidHeap3815) less(i, j int) bool {
	if (*h)[i].amount != (*h)[j].amount {
		return (*h)[i].amount > (*h)[j].amount
	}
	return (*h)[i].userId > (*h)[j].userId
}

func (h *bidHeap3815) push(v bidEntry3815) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.less(i, p) {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *bidHeap3815) pop() bidEntry3815 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	n := len(s)
	if n > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && h.less(l, best) {
				best = l
			}
			if r < n && h.less(r, best) {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

type auctionItem3815 struct {
	bids map[int]int
	heap bidHeap3815
}

type AuctionSystem struct {
	items map[int]*auctionItem3815
}

func Constructor() AuctionSystem {
	return AuctionSystem{
		items: make(map[int]*auctionItem3815),
	}
}

func (this *AuctionSystem) AddBid(userId int, itemId int, bidAmount int) {
	entry, ok := this.items[itemId]
	if !ok {
		entry = &auctionItem3815{
			bids: make(map[int]int),
		}
		this.items[itemId] = entry
	}
	entry.bids[userId] = bidAmount
	entry.heap.push(bidEntry3815{amount: bidAmount, userId: userId})
}

func (this *AuctionSystem) UpdateBid(userId int, itemId int, newAmount int) {
	entry := this.items[itemId]
	entry.bids[userId] = newAmount
	entry.heap.push(bidEntry3815{amount: newAmount, userId: userId})
}

func (this *AuctionSystem) RemoveBid(userId int, itemId int) {
	entry := this.items[itemId]
	delete(entry.bids, userId)
}

func (this *AuctionSystem) GetHighestBidder(itemId int) int {
	entry, ok := this.items[itemId]
	if !ok {
		return -1
	}
	for len(entry.heap) > 0 {
		top := entry.heap[0]
		if cur, exists := entry.bids[top.userId]; exists && cur == top.amount {
			return top.userId
		}
		entry.heap.pop()
	}
	return -1
}
```

### Rust

> 源码：[3815 Design Auction System.rs](./3815%20Design%20Auction%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-auction-system/description/

use std::collections::{BinaryHeap, HashMap};

#[derive(Default)]
struct ItemBids {
    bids: HashMap<i32, i32>,
    heap: BinaryHeap<(i32, i32)>,
}

struct AuctionSystem {
    items: HashMap<i32, ItemBids>,
}

impl AuctionSystem {
    fn new() -> Self {
        Self {
            items: HashMap::new(),
        }
    }

    fn add_bid(&mut self, user_id: i32, item_id: i32, bid_amount: i32) {
        let entry = self.items.entry(item_id).or_default();
        entry.bids.insert(user_id, bid_amount);
        entry.heap.push((bid_amount, user_id));
    }

    fn update_bid(&mut self, user_id: i32, item_id: i32, new_amount: i32) {
        let entry = self.items.entry(item_id).or_default();
        entry.bids.insert(user_id, new_amount);
        entry.heap.push((new_amount, user_id));
    }

    fn remove_bid(&mut self, user_id: i32, item_id: i32) {
        if let Some(entry) = self.items.get_mut(&item_id) {
            entry.bids.remove(&user_id);
        }
    }

    fn get_highest_bidder(&mut self, item_id: i32) -> i32 {
        let Some(entry) = self.items.get_mut(&item_id) else {
            return -1;
        };
        while let Some(&(amount, user_id)) = entry.heap.peek() {
            if entry.bids.get(&user_id) == Some(&amount) {
                return user_id;
            }
            entry.heap.pop();
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3815](https://leetcode.cn/problems/design-auction-system/description/) · [LeetCode #3815](https://leetcode.com/problems/design-auction-system/description/)。
