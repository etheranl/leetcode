# [3711. 不出现负余额的最大交易额 (Maximum Transactions Without Negative Balance) 🔒](https://leetcode.cn/problems/maximum-transactions-without-negative-balance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-transactions-without-negative-balance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/) | 源码：[JavaScript](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.js) · [Go](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.go) · [Rust](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>transactions</code>，其中&nbsp;<code>transactions[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;笔交易的总额：</p>

<ul>
	<li>正值表示 <strong>收到</strong> 的钱。</li>
	<li>负值表示 <strong>支付</strong>&nbsp;的钱。</li>
</ul>

<p>账户初始余额为 0，且余额 <strong>必须始终保持非负</strong>。交易必须按照给定的顺序进行处理，但你可以跳过一些交易。</p>

<p>返回一个整数，表示在不使余额变为负数的情况下可以执行的 <strong>最大交易次数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>transactions = [2,-5,3,-1,-2]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>一个最优序列是 <code>[2, 3, -1, -2]</code>，余额：<code>0 → 2 → 5 → 4 → 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>transactions = [-1,-2,-3]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>所有交易均为负数。进行任何一项交易都会使余额变为负数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>transactions = [3,-2,3,-2,1,-1]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p>所有交易都可以按顺序进行，余额：<code>0 → 3 → 1 → 4 → 2 → 3 → 2</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= transactions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= transactions[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 有序集合

> **思考**
>
> 必须按给定顺序处理，但可以跳过； $n\le 10^5$ 不允许回溯。贪心尽量执行每一笔，余额一旦为负，便从已选交易中丢掉金额最小的一笔（对余额伤害最大），有序集合支持 $O(\log n)$ 删除最小值。

我们使用一个有序集合（如 C++ 的 multiset，Java 的 TreeMap，Python 的 SortedList）来存储已经选择的交易金额，并维护一个变量 $s$ 来记录当前的余额。初始时 $s=0$，答案 $\textit{ans}$ 初始化为交易次数。

然后我们遍历每笔交易金额 $x$：

1. 将 $x$ 加到余额 $s$ 中，并将 $x$ 添加到有序集合中。
2. 如果此时余额 $s$ 变为负数，说明当前选择的交易金额中有一些负数金额导致余额不足。为了尽可能保留更多的交易，我们应该移除当前选择的交易金额中最小的那个金额（因为移除最小的金额可以最大化余额）。我们从有序集合中移除最小的金额 $y$，并将 $y$ 从余额 $s$ 中减去，同时将答案 $\textit{ans}$ 减 $1$。
3. 重复步骤 2，直到余额 $s$ 不再为负数。

遍历完成后，答案 $\textit{ans}$ 即为最多可以进行的交易次数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是交易次数。

## Solution Explanation (English)

### Solution 1: Greedy + Ordered Set

> **Thinking**
>
> Transactions must stay in order but may be skipped, and $n\le 10^5$ rules out backtracking. We greedily take every transaction and, whenever the balance goes negative, drop the smallest chosen amount (the one that hurts the balance most). An ordered set deletes that minimum in $O(\log n)$.

We use an ordered set (such as C++'s multiset, Java's TreeMap, Python's SortedList) to store the selected transaction amounts, and maintain a variable $s$ to record the current balance. Initially $s=0$, and the answer $\textit{ans}$ is initialized to the number of transactions.

Then we traverse each transaction amount $x$:

1. Add $x$ to the balance $s$ and add $x$ to the ordered set.
2. If the balance $s$ becomes negative at this point, it means some negative amounts among the currently selected transaction amounts have caused insufficient balance. To retain as many transactions as possible, we should remove the smallest amount among the currently selected transaction amounts (because removing the smallest amount can maximize the balance). We remove the smallest amount $y$ from the ordered set, subtract $y$ from the balance $s$, and decrement the answer $\textit{ans}$ by $1$.
3. Repeat step 2 until the balance $s$ is no longer negative.

After traversal is complete, the answer $\textit{ans}$ is the maximum number of transactions that can be performed.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of transactions.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易数组 transactions"]) --> A["初始化余额 s=0 与最小堆 pq"]
    A --> B{"还有未处理交易 x?"}
    B -->|"是"| C["s += x 并将 x 压入最小堆 pq"]
    C --> D{"余额 s 小于 0?"}
    D -->|"是"| E["弹出 pq 最小交易并从 s 中减去"]
    E --> B
    D -->|"否"| B
    B -->|"否"| Z(["返回 pq 中保留交易数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3711 Maximum Transactions Without Negative Balance.js](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/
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

var maxTransactions = function(transactions) {
    const pq = new Heap((a, b) => a - b);
    let balance = 0;
    let ans = transactions.length;
    for (let i = 0; i < transactions.length; i++) {
        const x = transactions[i];
        balance += x;
        if (x < 0) pq.push(x);
        while (balance < 0) {
            balance -= pq.pop();
            ans--;
        }
    }
    return ans;
};
```

### Go

> 源码：[3711 Maximum Transactions Without Negative Balance.go](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.go)

```go
// @desc see:https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/

func maxTransactions(transactions []int) int {
	tm := redblacktree.New[int, int]()
	ans := len(transactions)
	var s int64

	for _, x := range transactions {
		s += int64(x)
		if cnt, ok := tm.Get(x); ok {
			tm.Put(x, cnt+1)
		} else {
			tm.Put(x, 1)
		}

		for s < 0 {
			it := tm.Iterator()
			it.Begin()
			it.Next()
			y := it.Key()
			s -= int64(y)
			ans--

			cnt, _ := tm.Get(y)
			if cnt == 1 {
				tm.Remove(y)
			} else {
				tm.Put(y, cnt-1)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3711 Maximum Transactions Without Negative Balance.rs](./3711%20Maximum%20Transactions%20Without%20Negative%20Balance.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_transactions(transactions: Vec<i32>) -> i32 {
        let mut pq = BinaryHeap::new();
        let mut ans = transactions.len() as i32;
        let mut s = 0i64;
        for x in transactions {
            s += x as i64;
            pq.push(Reverse(x));
            while s < 0 {
                if let Some(Reverse(y)) = pq.pop() {
                    s -= y as i64;
                    ans -= 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3711](https://leetcode.cn/problems/maximum-transactions-without-negative-balance/description/) · [LeetCode #3711](https://leetcode.com/problems/maximum-transactions-without-negative-balance/description/)。
