# [1199. 建造街区的最短时间 (Minimum Time to Build Blocks) 🔒](https://leetcode.cn/problems/minimum-time-to-build-blocks/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-build-blocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-build-blocks/description/) | 源码：[JavaScript](./1199%20Minimum%20Time%20to%20Build%20Blocks.js) · [Go](./1199%20Minimum%20Time%20to%20Build%20Blocks.go) · [Rust](./1199%20Minimum%20Time%20to%20Build%20Blocks.rs)

## 题目描述

<p>你是个城市规划工作者，手里负责管辖一系列的街区。在这个街区列表中&nbsp;<code>blocks[i] = t</code>&nbsp;意味着第 &nbsp;<code>i</code>&nbsp;个街区需要&nbsp;<code>t</code>&nbsp;个单位的时间来建造。</p>

<p>由于一个街区只能由一个工人来完成建造。</p>

<p>所以，一个工人要么需要再召唤一个工人（工人数增加 1）；要么建造完一个街区后回家。这两个决定都需要花费一定的时间。</p>

<p>一个工人再召唤一个工人所花费的时间由整数&nbsp;<code>split</code>&nbsp;给出。</p>

<p>注意：如果两个工人同时召唤别的工人，那么他们的行为是并行的，所以时间花费仍然是&nbsp;<code>split</code>。</p>

<p>最开始的时候只有&nbsp;<strong>一个&nbsp;</strong>工人，请你最后输出建造完所有街区所需要的最少时间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>blocks = [1], split = 1
<strong>输出：</strong>1
<strong>解释：</strong>我们使用 1 个工人在 1 个时间单位内来建完 1 个街区。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre><strong>输入：</strong>blocks = [1,2], split = 5
<strong>输出：</strong>7
<strong>解释：</strong>我们用 5 个时间单位将这个工人分裂为 2 个工人，然后指派每个工人分别去建造街区，从而时间花费为 5 + max(1, 2) = 7
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>blocks = [1,2,3], split = 1
<strong>输出：</strong>4
<strong>解释：
</strong>将 1 个工人分裂为 2 个工人，然后指派第一个工人去建造最后一个街区，并将第二个工人分裂为 2 个工人。
然后，用这两个未分派的工人分别去建造前两个街区。
时间花费为 1 + max(3, 1 + max(1, 2)) = 4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= blocks.length &lt;= 1000</code></li>
	<li><code>1 &lt;= blocks[i] &lt;= 10^5</code></li>
	<li><code>1 &lt;= split &lt;= 100</code></li>
</ol>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 工人可分裂，分裂耗时 $\textit{split}$ 后两人并行。正向枚举分裂方案不易。逆向把两座街区合并：新街区耗时为 $\textit{split}+\max(t_i,t_j)$，等价于先分裂再并行建造。每次合并当前最短的两座，使大耗时少参与后续 $\textit{split}$，小根堆重复该过程直至剩一座，其时间即为最少工期。

先考虑只有一个街区的情况，此时不需要分裂工人，直接让他去建造街区，时间花费为 $\textit{block}[0]$。

如果有两个街区，此时需要把工人分裂为两个，然后让他们分别去建造街区，时间花费为 $\textit{split} + \max(\textit{block}[0], \textit{block}[1])$。

如果有超过两个街区，此时每一步都需要考虑将几个工人进行分裂，正向思维不好处理。

我们不妨采用逆向思维，不分裂工人，而是将街区进行合并。我们选取任意两个街区 $i$, $j$ 进行合并，建造一个新的街区的时间为 $\textit{split} + \max(\textit{block}[i], \textit{block}[j])$。

为了让耗时长的街区尽可能少参与到合并中，我们可以每次贪心地选取耗时最小的两个街区进行合并。因此，我们可以维护一个小根堆，每次取出最小的两个街区进行合并，直到只剩下一个街区。最后剩下的这个街区的建造时间就是答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为街区的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min Heap)

> **Thinking**
>
> Workers may split, costing $\textit{split}$, then work in parallel. Forward search over split plans is awkward. In reverse, merge two blocks into one whose time is $\textit{split}+\max(t_i,t_j)$, matching a split plus parallel builds. Always merge the two shortest remaining times so large jobs absorb fewer splits; a min-heap repeats this until one time remains.

First, consider the case where there is only one block. In this case, there is no need to split the worker, just let him build the block directly. The time cost is $\textit{block}[0]$.

If there are two blocks, you need to split the worker into two, and then let them build the blocks separately. The time cost is $\textit{split} + \max(\textit{block}[0], \textit{block}[1])$.

If there are more than two blocks, at each step you need to consider how many workers to split. This is not easy to handle with forward thinking.

We might as well use reverse thinking, not splitting workers, but merging blocks. We select any two blocks $i$, $j$ for merging. The time to build a new block is $\textit{split} + \max(\textit{block}[i], \textit{block}[j])$.

In order to let the blocks with long time consumption participate in the merge as little as possible, we can greedily select the two blocks with the smallest time consumption for merging each time. Therefore, we can maintain a min heap, take out the two smallest blocks for merging each time, until there is only one block left. The build time of the last remaining block is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of blocks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入耗时数组 blocks 与分裂耗时 split"]) --> A["将所有街区耗时放入小根堆"]
    A --> B{"堆中元素多于 1 个?"}
    B -->|"是"| C["弹出最小的两个耗时 x 与 y"]
    C --> D["合并为 y + split 并重新入堆"]
    D --> B
    B -->|"否"| Z(["返回堆顶唯一元素的最短工期"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1199 Minimum Time to Build Blocks.js](./1199%20Minimum%20Time%20to%20Build%20Blocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-build-blocks/description/
 */

function minBuildTime(blocks, split) {
    const pq = new _PQ((a, b) => a - b);
    for (const x of blocks){
        pq.enqueue(x);
    }
    while(pq.size() > 1){
        pq.dequeue();
        pq.enqueue(pq.dequeue() + split);
    }
    return pq.dequeue();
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

> 源码：[1199 Minimum Time to Build Blocks.go](./1199%20Minimum%20Time%20to%20Build%20Blocks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-build-blocks/description/

func minBuildTime(blocks []int, split int) int {
	q := hp{}
	for _, v := range blocks {
		heap.Push(&q, v)
	}
	for q.Len() > 1 {
		heap.Pop(&q)
		heap.Push(&q, heap.Pop(&q).(int)+split)
	}
	return q.IntSlice[0]
}

type hp struct{ sort.IntSlice }

func (h *hp) Push(v any) { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[1199 Minimum Time to Build Blocks.rs](./1199%20Minimum%20Time%20to%20Build%20Blocks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-build-blocks/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_build_time(blocks: Vec<i32>, split: i32) -> i32 {
        let mut pq = BinaryHeap::new();

        for x in blocks {
            pq.push(Reverse(x));
        }

        while pq.len() > 1 {
            pq.pop();
            let new_element = pq.pop().unwrap().0 + split;
            pq.push(Reverse(new_element));
        }

        pq.pop().unwrap().0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1199](https://leetcode.cn/problems/minimum-time-to-build-blocks/description/) · [LeetCode #1199](https://leetcode.com/problems/minimum-time-to-build-blocks/description/)。
