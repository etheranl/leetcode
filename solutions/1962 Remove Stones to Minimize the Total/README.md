# [1962. 移除石子使总数最小 (Remove Stones to Minimize the Total)](https://leetcode.cn/problems/remove-stones-to-minimize-the-total/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-stones-to-minimize-the-total/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/) | 源码：[JavaScript](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.js) · [Go](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.go) · [Rust](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.rs)

## 题目描述

<p>给你一个整数数组 <code>piles</code> ，数组 <strong>下标从 0 开始</strong> ，其中 <code>piles[i]</code> 表示第 <code>i</code> 堆石子中的石子数量。另给你一个整数 <code>k</code> ，请你执行下述操作 <strong>恰好</strong> <code>k</code> 次：</p>

<ul>
	<li>选出任一石子堆 <code>piles[i]</code> ，并从中 <strong>移除</strong> <code>floor(piles[i] / 2)</code> 颗石子。</li>
</ul>

<p><strong>注意：</strong>你可以对 <strong>同一堆</strong> 石子多次执行此操作。</p>

<p>返回执行 <code>k</code> 次操作后，剩下石子的 <strong>最小</strong> 总数。</p>

<p><code>floor(x)</code> 为 <strong>小于</strong> 或 <strong>等于</strong> <code>x</code> 的 <strong>最大</strong>&nbsp;整数。（即，对 <code>x</code> 向下取整）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>piles = [5,4,9], k = 2
<strong>输出：</strong>12
<strong>解释：</strong>可能的执行情景如下：
- 对第 2 堆石子执行移除操作，石子分布情况变成 [5,4,<strong><em>5</em></strong>] 。
- 对第 0 堆石子执行移除操作，石子分布情况变成 [<strong><em>3</em></strong>,4,5] 。
剩下石子的总数为 12 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>piles = [4,3,6,7], k = 3
<strong>输出：</strong>12
<strong>解释：</strong>可能的执行情景如下：
- 对第 2 堆石子执行移除操作，石子分布情况变成 [4,3,<strong><em>3</em></strong>,7] 。
- 对第 3 堆石子执行移除操作，石子分布情况变成 [4,3,3,<strong><em>4</em></strong>] 。
- 对第 0 堆石子执行移除操作，石子分布情况变成 [<strong><em>2</em></strong>,3,3,4] 。
剩下石子的总数为 12 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= piles.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= piles[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（大根堆）

> **思考**
>
> 每次把某一堆减半向下取整，要让剩余总和最小，应总是操作当前最大堆。 $k$ 次选择用大根堆维护。
>
> 堆内存堆石数的相反数，每次把堆顶替换为减半后的值。 $k$ 次后求和取负。

根据题目描述，为了使得剩下的石子总数最小，我们需要尽可能多地移除石子堆中的石子。因此，每次应该选择数量最多的石子堆进行移除。

我们创建一个优先队列（大根堆） $pq$，用于存储石子堆的数量。初始时，将所有石子堆的数量加入优先队列。

接下来，我们进行 $k$ 次操作。在每一次操作中，我们取出优先队列的堆顶元素 $x$，将 $x$ 减半后重新加入优先队列。

在进行了 $k$ 次操作后，优先队列中所有元素的和即为答案。

时间复杂度 $O(n + k \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{piles}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Max Heap)

> **Thinking**
>
> Each operation halves a pile (rounding down). Minimizing the remainder means always hitting the current largest pile, which a max-heap maintains.
>
> Store negated sizes, replace the top with half of itself $k$ times, then negate the sum.

According to the problem description, in order to minimize the total number of remaining stones, we need to remove as many stones as possible from the stone piles. Therefore, we should always choose the pile with the most stones for removal.

We create a priority queue (max heap) $pq$ to store the number of stones in each pile. Initially, we add the number of stones in all piles to the priority queue.

Next, we perform $k$ operations. In each operation, we take out the top element $x$ of the priority queue, halve $x$, and then add it back to the priority queue.

After performing $k$ operations, the sum of all elements in the priority queue is the answer.

The time complexity is $O(n + k \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{piles}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 piles 与 k"]) --> A["将所有石子堆压入大根堆 pq"]
    A --> B{"剩余操作次数 k 大于 0?"}
    B -->|"是"| C["弹出堆顶最大值 x"]
    C --> D["将 ceil(x / 2) 重新入堆，k 减 1"]
    D --> B
    B -->|"否"| Z(["返回堆中所有元素之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1962 Remove Stones to Minimize the Total.js](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/
 */

/**
 * @param {number[]} piles
 * @param {number} k
 * @return {number}
 */
function minStoneSum(piles, k) {
    const pq = new _PQ((a, b) => b - a);
    for (const x of piles){
        pq.enqueue(x);
    }
    while(k--){
        pq.enqueue(pq.dequeue() + 1 >> 1);
    }
    return pq.toArray().reduce((a, b)=>a + b, 0);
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

> 源码：[1962 Remove Stones to Minimize the Total.go](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.go)

```go
// @desc see:https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/

func minStoneSum(piles []int, k int) (ans int) {
	pq := &hp{piles}
	heap.Init(pq)
	for ; k > 0; k-- {
		x := pq.pop()
		pq.push(x - x/2)
	}
	for pq.Len() > 0 {
		ans += pq.pop()
	}
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) push(v int) { heap.Push(h, v) }
func (h *hp) pop() int   { return heap.Pop(h).(int) }
```

### Rust

> 源码：[1962 Remove Stones to Minimize the Total.rs](./1962%20Remove%20Stones%20to%20Minimize%20the%20Total.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_stone_sum(piles: Vec<i32>, k: i32) -> i32 {
        let mut queue = BinaryHeap::from(piles);

        for _ in 0..k {
            let num = &mut *queue.peek_mut().unwrap();

            *num = (*num + 1) / 2;
        }

        queue.iter().sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1962](https://leetcode.cn/problems/remove-stones-to-minimize-the-total/description/) · [LeetCode #1962](https://leetcode.com/problems/remove-stones-to-minimize-the-total/description/)。
