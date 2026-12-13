# [3506. 查找消除细菌菌株所需时间 (Find Time Required to Eliminate Bacterial Strains) 🔒](https://leetcode.cn/problems/find-time-required-to-eliminate-bacterial-strains/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-time-required-to-eliminate-bacterial-strains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/description/) | 源码：[JavaScript](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.js) · [Go](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.go) · [Rust](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>timeReq</code>&nbsp;和一个整数&nbsp;<code>splitTime</code>。</p>

<p>在人体微观世界中，免疫系统面临着一项非凡的挑战：对抗快速繁殖的细菌群落，这对身体的生存构成威胁。</p>

<p>最初，只部署一个 <strong>白细胞</strong>（<strong>WBC</strong>）来消除细菌。然而，单独的白细胞很快意识到它无法跟上细菌的生长速度。</p>

<p>WBC制定了一种巧妙的策略来对抗细菌：</p>

<ul>
	<li>第 <code>i</code> 个细菌菌株需要 <code>timeReq[i]</code> 个时间单位来被消除。</li>
	<li>单个白细胞只能消除 <strong>一个</strong> 细菌菌株。之后，白细胞耗尽，无法执行任何其他任务。</li>
	<li>一个白细胞可以将自身分裂为两个白细胞，但这需要&nbsp;<code>splitTime</code>&nbsp;单位时间。一旦分裂，两个白细胞就可以 <strong>并行</strong> 消灭细菌。</li>
	<li>一个白细胞仅可以攻击一个细菌菌株。多个白细胞不能同时攻击一个菌株。</li>
</ul>

<p>您必须确定消除所有细菌菌株所需的 <strong>最短</strong> 时间。</p>

<p><strong>注意</strong>，细菌菌株可以按任何顺序消除。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>timeReq = [10,4,5], splitTime = 2</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><b>解释：</b></p>

<p>消除过程如下：</p>

<ul>
	<li>最初，有一个白细胞。经过 2 个时间单位后，白细胞分裂成 2 个白细胞。</li>
	<li>其中一个白细胞在&nbsp;<code>t = 2 + 10 = 12</code>&nbsp;时间内消除菌株 0。另一个白细胞使用 2 个单位时间再次分裂。</li>
	<li>2 个新的白细胞消灭细菌的时间是 <code>t = 2 + 2 + 4</code> 和&nbsp;<code>t = 2 + 2 + 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>timeReq = [10,4], splitTime = 5</span></p>

<p><b>输出：</b>15</p>

<p><strong>解释：</strong></p>

<p>消除过程如下：</p>

<ul>
	<li>最初，有一个白细胞。经过 5 个时间单位后，白细胞分裂成 2 个白细胞。</li>
	<li>2 个新的白细胞消灭细菌的时间是&nbsp;<code>t = 5 + 10</code> 和&nbsp;<code>t = 5 + 4</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= timeReq.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= timeReq[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= splitTime &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 正向枚举白细胞的分裂顺序，分支随细菌数量迅速增多。将过程反过来：每次把两种细菌合并为一种，新耗时为 $\textit{splitTime} + \max(t_i, t_j)$。
>
> 为使较大的 $t$ 少参与后续合并，应始终合并当前最小的两种，这与哈夫曼编码同一结构。用小根堆反复取出最小二元即可，堆中最后剩下的值即总时间。

先考虑只有一种细菌的情况，此时不需要分裂白细胞，直接让他去消灭细菌，时间花费为 $\textit{timeSeq}[0]$。

如果有两种细菌，此时需要把白细胞分裂为两种，然后让它们分别去消灭细菌，时间花费为 $\textit{splitTime} + \max(\textit{timeSeq}[0], \textit{timeSeq}[1])$。

如果有超过两种细菌，此时每一步都需要考虑将几个白细胞进行分裂，正向思维不好处理。

我们不妨采用逆向思维，不分裂白细胞，而是将细菌进行合并。我们选取任意两种细菌 $i$, $j$ 进行合并，合并成一种新的细菌的时间为 $\textit{splitTime} + \max(\textit{timeSeq}[i], \textit{timeSeq}[j])$。

为了让耗时长的细菌尽可能少参与到合并中，我们可以每次贪心地选取耗时最小的两种细菌进行合并。因此，我们可以维护一个小根堆，每次取出最小的两种细菌进行合并，直到只剩下一种细菌。最后剩下的这个细菌的消灭时间就是答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为细菌的数量。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min-Heap)

> **Thinking**
>
> Enumerating the order of leukocyte splits branches quickly. Reverse the process: merge two strains at cost $\textit{splitTime} + \max(t_i, t_j)$.
>
> Larger times should participate in as few later merges as possible, so we always merge the two current minima — the same structure as Huffman coding. A min-heap yields the last remaining value as the total time.

First, consider the case where there is only one type of bacteria. In this case, there is no need to split the white blood cell (WBC); it can directly eliminate the bacteria, and the time cost is $\textit{timeSeq}[0]$.

If there are two types of bacteria, the WBC needs to split into two, and each WBC eliminates one type of bacteria. The time cost is $\textit{splitTime} + \max(\textit{timeSeq}[0], \textit{timeSeq}[1])$.

If there are more than two types of bacteria, at each step, we need to consider splitting the WBCs into multiple cells, which is difficult to handle with a forward-thinking approach.

Instead, we can adopt a reverse-thinking approach: instead of splitting the WBCs, we merge the bacteria. We select any two types of bacteria $i$ and $j$ to merge into a new type of bacteria. The time cost for this merge is $\textit{splitTime} + \max(\textit{timeSeq}[i], \textit{timeSeq}[j])$.

To minimize the involvement of bacteria with long elimination times in the merging process, we can greedily select the two bacteria with the smallest elimination times for merging at each step. Therefore, we can maintain a min-heap, repeatedly extracting the two bacteria with the smallest elimination times and merging them until only one type of bacteria remains. The elimination time of this final bacteria is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of bacteria.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入耗时 timeReq 与 splitTime"]) --> A["将所有细菌耗时放入小根堆"]
    A --> B{"堆内元素个数大于 1?"}
    B -->|"是"| C["弹出最小与次小耗时 t1、t2"]
    C --> D["合并入堆 t2 + splitTime"]
    D --> B
    B -->|"否"| Z(["返回堆顶唯一总耗时"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3506 Find Time Required to Eliminate Bacterial Strains.js](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/description/
 */

function minEliminationTime(timeReq, splitTime) {
    const pq = new _PQ((a, b) => a - b);
    for (const b of timeReq){
        pq.enqueue(b);
    }
    while(pq.size() > 1){
        pq.dequeue();
        pq.enqueue(pq.dequeue() + splitTime);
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

> 源码：[3506 Find Time Required to Eliminate Bacterial Strains.go](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.go)

```go
// @desc see:https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/description/

func minEliminationTime(timeReq []int, splitTime int) int64 {
	pq := hp{}
	for _, v := range timeReq {
		heap.Push(&pq, v)
	}
	for pq.Len() > 1 {
		heap.Pop(&pq)
		heap.Push(&pq, heap.Pop(&pq).(int)+splitTime)
	}
	return int64(pq.IntSlice[0])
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

> 源码：[3506 Find Time Required to Eliminate Bacterial Strains.rs](./3506%20Find%20Time%20Required%20to%20Eliminate%20Bacterial%20Strains.rs)

```rust
// @desc see:https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_elimination_time(time_req: Vec<i32>, split_time: i32) -> i64 {
        let mut pq = BinaryHeap::new();
        for x in time_req {
            pq.push(Reverse(x as i64));
        }
        while pq.len() > 1 {
            pq.pop();
            let merged = pq.pop().unwrap().0 + split_time as i64;
            pq.push(Reverse(merged));
        }
        pq.pop().unwrap().0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3506](https://leetcode.cn/problems/find-time-required-to-eliminate-bacterial-strains/description/) · [LeetCode #3506](https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/description/)。
