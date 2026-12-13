# [2462. 雇佣 K 位工人的总代价 (Total Cost to Hire K Workers)](https://leetcode.cn/problems/total-cost-to-hire-k-workers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/total-cost-to-hire-k-workers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-cost-to-hire-k-workers/description/) | 源码：[JavaScript](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.js) · [Go](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.go) · [Rust](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>costs</code>&nbsp;，其中&nbsp;<code>costs[i]</code>&nbsp;是雇佣第 <code>i</code>&nbsp;位工人的代价。</p>

<p>同时给你两个整数&nbsp;<code>k</code> 和&nbsp;<code>candidates</code>&nbsp;。我们想根据以下规则恰好雇佣&nbsp;<code>k</code>&nbsp;位工人：</p>

<ul>
	<li>总共进行&nbsp;<code>k</code>&nbsp;轮雇佣，且每一轮恰好雇佣一位工人。</li>
	<li>在每一轮雇佣中，从最前面 <code>candidates</code>&nbsp;和最后面 <code>candidates</code>&nbsp;人中选出代价最小的一位工人，如果有多位代价相同且最小的工人，选择下标更小的一位工人。
	<ul>
		<li>比方说，<code>costs = [3,2,7,7,1,2]</code> 且&nbsp;<code>candidates = 2</code>&nbsp;，第一轮雇佣中，我们选择第&nbsp;<code>4</code>&nbsp;位工人，因为他的代价最小&nbsp;<code>[<em>3,2</em>,7,7,<em><strong>1</strong>,2</em>]</code>&nbsp;。</li>
		<li>第二轮雇佣，我们选择第&nbsp;<code>1</code>&nbsp;位工人，因为他们的代价与第&nbsp;<code>4</code>&nbsp;位工人一样都是最小代价，而且下标更小，<code>[<em>3,<strong>2</strong></em>,7,<em>7,2</em>]</code>&nbsp;。注意每一轮雇佣后，剩余工人的下标可能会发生变化。</li>
	</ul>
	</li>
	<li>如果剩余员工数目不足 <code>candidates</code>&nbsp;人，那么下一轮雇佣他们中代价最小的一人，如果有多位代价相同且最小的工人，选择下标更小的一位工人。</li>
	<li>一位工人只能被选择一次。</li>
</ul>

<p>返回雇佣恰好<em>&nbsp;</em><code>k</code>&nbsp;位工人的总代价。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>costs = [17,12,10,2,7,2,11,20,8], k = 3, candidates = 4
<b>输出：</b>11
<b>解释：</b>我们总共雇佣 3 位工人。总代价一开始为 0 。
- 第一轮雇佣，我们从 [<strong><em>17,12,10,2</em></strong>,7,<strong><em>2,11,20,8</em></strong>] 中选择。最小代价是 2 ，有两位工人，我们选择下标更小的一位工人，即第 3 位工人。总代价是 0 + 2 = 2 。
- 第二轮雇佣，我们从 [<strong><em>17,12,10,7</em></strong>,<strong><em>2,11,20,8</em></strong>] 中选择。最小代价是 2 ，下标为 4 ，总代价是 2 + 2 = 4 。
- 第三轮雇佣，我们从 [<strong><em>17,12,10,7,11,20,8</em></strong>] 中选择，最小代价是 7 ，下标为 3 ，总代价是 4 + 7 = 11 。注意下标为 3 的工人同时在最前面和最后面 4 位工人中。
总雇佣代价是 11 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>costs = [1,2,4,1], k = 3, candidates = 3
<b>输出：</b>4
<b>解释：</b>我们总共雇佣 3 位工人。总代价一开始为 0 。
- 第一轮雇佣，我们从 [<strong><em>1,2,4,1</em></strong>] 中选择。最小代价为 1 ，有两位工人，我们选择下标更小的一位工人，即第 0 位工人，总代价是 0 + 1 = 1 。注意，下标为 1 和 2 的工人同时在最前面和最后面 3 位工人中。
- 第二轮雇佣，我们从 [<strong><em>2,4,1</em></strong>] 中选择。最小代价为 1 ，下标为 2 ，总代价是 1 + 1 = 2 。
- 第三轮雇佣，少于 3 位工人，我们从剩余工人 [<strong><em>2,4</em></strong>] 中选择。最小代价是 2 ，下标为 0 。总代价为 2 + 2 = 4 。
总雇佣代价是 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= costs.length &lt;= 10<sup>5 </sup></code></li>
	<li><code>1 &lt;= costs[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k, candidates &lt;= costs.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 每次从两端各 $\textit{candidates}$ 人中选最便宜者，共 $k$ 次， $n \le 10^5$。若两端覆盖整段，直接取全局最小的 $k$ 个。
>
> 否则用堆同时放入左右候选（带下标以免跨界）。弹出一人后，从该侧尚未入堆的下一人补入。左右指针相遇则不再补充。

我们首先判断 $\textit{candidates} \times 2$ 是否大于等于 $n$，如果是，我们直接返回前 $k$ 个最小的工人的代价之和。

否则，我们使用一个小根堆 $pq$ 来维护前 $\textit{candidates}$ 个工人和后 $\textit{candidates}$ 个工人的代价。

我们首先将前 $\textit{candidates}$ 个工人的代价以及对应的下标加入小根堆 $pq$ 中，然后将后 $\textit{candidates}$ 个工人的代价以及对应的下标加入小根堆 $pq$ 中。用两个指针 $l$ 和 $r$ 分别指向前后待选工人的下标，初始时 $l = \textit{candidates}$, $r = n - \textit{candidates} - 1$。

然后我们进行 $k$ 次循环，每次从小根堆 $pq$ 中取出代价最小的工人，将其代价加入答案，如果 $l > r$，说明前后待选工人已经全部被选完，直接跳过。否则，如果当前工人的下标小于 $l$，说明是前面的工人，我们将第 $l$ 个工人的代价以及下标加入小根堆 $pq$ 中，然后 $l$ 加一；否则，我们将第 $r$ 个工人的代价以及下标加入小根堆 $pq$ 中，然后 $r$ 减一。

循环结束后，返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{costs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> Each of $k$ hires picks the cheapest among the first and last $\textit{candidates}$ workers; $n\le 10^5$. If those two sides cover the array, just take the $k$ global minima.
>
> Otherwise a heap holds both sides (with indices). After popping, push the next unused worker from that side. Stop refilling when the two pointers cross.

First, we check if $\textit{candidates} \times 2$ is greater than or equal to $n$. If it is, we directly return the sum of the costs of the first $k$ smallest workers.

Otherwise, we use a min heap $pq$ to maintain the costs of the first $\textit{candidates}$ workers and the last $\textit{candidates}$ workers.

We first add the costs and corresponding indices of the first $\textit{candidates}$ workers to the min heap $pq$, and then add the costs and corresponding indices of the last $\textit{candidates}$ workers to the min heap $pq$. We use two pointers $l$ and $r$ to point to the indices of the front and back candidates, initially $l = \textit{candidates}$, $r = n - \textit{candidates} - 1$.

Then we perform $k$ iterations, each time taking the worker with the smallest cost from the min heap $pq$ and adding its cost to the answer. If $l > r$, it means that all the front and back candidates have been selected, and we skip directly. Otherwise, if the index of the current worker is less than $l$, it means it is a worker from the front, we add the cost and index of the $l$-th worker to the min heap $pq$, and then increment $l$; otherwise, we add the cost and index of the $r$-th worker to the min heap $pq$, and then decrement $r$.

After the loop ends, we return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{costs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 costs、k、candidates"]) --> A{"2 × candidates ≥ n?"}
    A -->|"是"| B(["排序 costs 返回前 k 小之和"])
    A -->|"否"| C["两端各取 candidates 人按 (代价, 下标) 入小根堆"]
    C --> D["循环 k 次弹出堆顶最小代价并累加"]
    D --> E{"左右指针尚未相遇?"}
    E -->|"是"| F["从弹出人员所在侧补充下一工人入堆"]
    E -->|"否"| D
    F --> D
    D -->|"选满 k 人"| Z(["返回总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2462 Total Cost to Hire K Workers.js](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-cost-to-hire-k-workers/description/
 */

/**
 * @param {number[]} costs
 * @param {number} k
 * @param {number} candidates
 * @return {number}
 */
function totalCost(costs, k, candidates) {
    const n = costs.length;
    if (candidates * 2 >= n) {
        costs.sort((a, b)=>a - b);
        return costs.slice(0, k).reduce((acc, x)=>acc + x, 0);
    }
    const pq = new _PQ((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    for(let i = 0; i < candidates; ++i){
        pq.enqueue([
            costs[i],
            i
        ]);
        pq.enqueue([
            costs[n - i - 1],
            n - i - 1
        ]);
    }
    let [l, r] = [
        candidates,
        n - candidates - 1
    ];
    let ans = 0;
    while(k--){
        const [cost, i] = pq.dequeue();
        ans += cost;
        if (l > r) {
            continue;
        }
        if (i < l) {
            pq.enqueue([
                costs[l],
                l++
            ]);
        } else {
            pq.enqueue([
                costs[r],
                r--
            ]);
        }
    }
    return ans;
}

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

> 源码：[2462 Total Cost to Hire K Workers.go](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.go)

```go
// @desc see:https://leetcode.com/problems/total-cost-to-hire-k-workers/description/

func totalCost(costs []int, k int, candidates int) (ans int64) {
	n := len(costs)
	if candidates*2 > n {
		sort.Ints(costs)
		for _, x := range costs[:k] {
			ans += int64(x)
		}
		return
	}
	pq := hp{}
	for i, x := range costs[:candidates] {
		heap.Push(&pq, pair{x, i})
		heap.Push(&pq, pair{costs[n-i-1], n - i - 1})
	}
	l, r := candidates, n-candidates-1
	for ; k > 0; k-- {
		p := heap.Pop(&pq).(pair)
		ans += int64(p.cost)
		if l > r {
			continue
		}
		if p.i < l {
			heap.Push(&pq, pair{costs[l], l})
			l++
		} else {
			heap.Push(&pq, pair{costs[r], r})
			r--
		}
	}
	return
}

type pair struct{ cost, i int }
type hp []pair

func (h hp) Len() int { return len(h) }
func (h hp) Less(i, j int) bool {
	return h[i].cost < h[j].cost || (h[i].cost == h[j].cost && h[i].i < h[j].i)
}
func (h hp) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)   { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2462 Total Cost to Hire K Workers.rs](./2462%20Total%20Cost%20to%20Hire%20K%20Workers.rs)

```rust
// @desc see:https://leetcode.com/problems/total-cost-to-hire-k-workers/description/

use std::cmp::Reverse;
use std::collections::binary_heap::PeekMut;
use std::collections::{BinaryHeap, VecDeque};
use std::{convert, mem};

impl Solution {
    pub fn total_cost(costs: Vec<i32>, k: i32, candidates: i32) -> i64 {
        let costs = costs.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = costs.len();
        let k = k.cast_unsigned() as usize;
        let candidates = candidates.cast_unsigned() as usize;

        if k >= n {
            return costs.iter().fold(0, |sum, &cost| sum + i64::from(cost));
        }

        if n <= candidates * 2 {
            let mut costs = (0_u32..).zip(costs).map(|(i, cost)| (cost, i)).collect::<Box<_>>();

            costs.select_nth_unstable(k - 1);

            return costs[..k].iter().fold(0, |sum, &(cost, _)| sum + i64::from(cost));
        }

        let mut queue = VecDeque::from(costs);
        let mut right_heap = queue.drain(n - candidates..).map(Reverse).collect::<BinaryHeap<_>>();
        let mut left_heap = queue.drain(..candidates).map(Reverse).collect::<BinaryHeap<_>>();
        let mut result = 0;

        for _ in 0..k {
            let left = left_heap.peek_mut();
            let right = right_heap.peek_mut();

            let (selected, ignored, replace) = if let Some(left) = left {
                if let Some(right) = right {
                    if right.0 < left.0 {
                        (right, Some(left), queue.pop_back())
                    } else {
                        (left, Some(right), queue.pop_front())
                    }
                } else {
                    (left, None, queue.pop_front())
                }
            } else {
                (right.unwrap(), None, queue.pop_back())
            };

            drop(ignored);

            result += i64::from(if let Some(new_value) = replace {
                mem::replace(&mut convert::identity(selected).0, new_value)
            } else {
                PeekMut::pop(selected).0
            });
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2462](https://leetcode.cn/problems/total-cost-to-hire-k-workers/description/) · [LeetCode #2462](https://leetcode.com/problems/total-cost-to-hire-k-workers/description/)。
