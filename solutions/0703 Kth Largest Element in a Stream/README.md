# [703. 数据流中的第 K 大元素 (Kth Largest Element in a Stream)](https://leetcode.cn/problems/kth-largest-element-in-a-stream/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`树`、`设计`、`二叉搜索树`、`二叉树`、`数据流`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-largest-element-in-a-stream/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-largest-element-in-a-stream/description/) | 源码：[JavaScript](./703%20Kth%20Largest%20Element%20in%20a%20Stream.js) · [Go](./703%20Kth%20Largest%20Element%20in%20a%20Stream.go) · [Rust](./703%20Kth%20Largest%20Element%20in%20a%20Stream.rs)

## 题目描述

<p>设计一个找到数据流中第 <code>k</code> 大元素的类（class）。注意是排序后的第 <code>k</code> 大元素，不是第 <code>k</code> 个不同的元素。</p>

<p>请实现 <code>KthLargest</code>&nbsp;类：</p>

<ul>
	<li><code>KthLargest(int k, int[] nums)</code> 使用整数 <code>k</code> 和整数流 <code>nums</code> 初始化对象。</li>
	<li><code>int add(int val)</code> 将 <code>val</code> 插入数据流 <code>nums</code> 后，返回当前数据流中第 <code>k</code> 大的元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["KthLargest", "add", "add", "add", "add", "add"]<br />
[[3, [4, 5, 8, 2]], [3], [5], [10], [9], [4]]</span></p>

<p><strong>输出：</strong><span class="example-io">[null, 4, 5, 5, 8, 8]</span></p>

<p><strong>解释：</strong></p>

<p>KthLargest kthLargest = new KthLargest(3, [4, 5, 8, 2]);<br />
kthLargest.add(3); // 返回 4<br />
kthLargest.add(5); // 返回 5<br />
kthLargest.add(10); // 返回 5<br />
kthLargest.add(9); // 返回 8<br />
kthLargest.add(4); // 返回 8</p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例&nbsp;2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><br />
<span class="example-io">["KthLargest", "add", "add", "add", "add"]<br />
[[4, [7, 7, 7, 7, 8, 3]], [2], [10], [9], [9]]</span></p>

<p><span class="example-io"><b>输出：</b>[null, 7, 7, 7, 8]</span></p>

<p><strong>解释：</strong></p>
KthLargest kthLargest = new KthLargest(4, [7, 7, 7, 7, 8, 3]);<br />
kthLargest.add(2); // 返回 7<br />
kthLargest.add(10); // 返回 7<br />
kthLargest.add(9); // 返回 7<br />
kthLargest.add(9); // 返回 8</div>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length + 1</code></li>
	<li><code>-10<sup>4</sup> &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= val &lt;= 10<sup>4</sup></code></li>
	<li>最多调用 <code>add</code> 方法 <code>10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 数据流中持续插入，并随时询问第 $k$ 大。若每次排序或扫描全部历史， $n$ 与询问次数均可到 $10^4$，总代价偏高。
>
> 第 $k$ 大只取决于当前最大的 $k$ 个数，更小的元素永远不会成为答案，不必长期保存。维护大小为 $k$ 的集合时，堆顶恰好是其中的最小值，也就是全体中的第 $k$ 大。
>
> 因此用小根堆保存这 $k$ 个数：新元素入堆，超过 $k$ 个则弹出堆顶。初始化把 $\textit{nums}$ 依次加入即可，单次 $\textit{add}$ 为 $O(\log k)$。

我们维护一个优先队列（小根堆） $\textit{minQ}$。

初始化时，我们将数组 $\textit{nums}$ 中的元素依次加入 $\textit{minQ}$，并保持 $\textit{minQ}$ 的大小不超过 $k$。时间复杂度 $O(n \log k)$。

每次加入一个新元素时，如果 $\textit{minQ}$ 的大小超过了 $k$，我们就将堆顶元素弹出，保证 $\textit{minQ}$ 的大小为 $k$。时间复杂度 $O(\log k)$。

这样， $\textit{minQ}$ 中的元素就是数组 $\textit{nums}$ 中最大的 $k$ 个元素，堆顶元素就是第 $k$ 大的元素。

空间复杂度 $O(k)$。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> We insert into a stream and must report the $k$-th largest after each add. Sorting or scanning the whole history on every query is too heavy when both $n$ and the query count reach $10^4$.
>
> Only the current top $k$ values matter; anything smaller can never be the answer. In a size-$k$ min-heap the top is the smallest of those $k$, i.e. the $k$-th largest overall.
>
> Push each new value and pop if the heap grows past $k$. Seeding from $\textit{nums}$ uses the same $\textit{add}$. Each update is $O(\log k)$.

We maintain a priority queue (min heap) $\textit{minQ}$.

Initially, we add the elements of the array $\textit{nums}$ to $\textit{minQ}$ one by one, ensuring that the size of $\textit{minQ}$ does not exceed $k$. The time complexity is $O(n \log k)$.

Each time a new element is added, if the size of $\textit{minQ}$ exceeds $k$, we pop the top element of the heap to ensure that the size of $\textit{minQ}$ is $k$. The time complexity is $O(\log k)$.

In this way, the elements in $\textit{minQ}$ are the largest $k$ elements in the array $\textit{nums}$, and the top element of the heap is the $k^{th}$ largest element.

The space complexity is $O(k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 k 与小根堆 minQ"]) --> A["将初始 nums 依次调用 add 入堆"]
    A --> B["新元素 val 入堆 minQ"]
    B --> C{"minQ 大小大于 k?"}
    C -->|"是"| D["弹出堆顶最小值"]
    C -->|"否"| E(["返回堆顶即第 k 大元素"])
    D --> E
```

## 代码实现 / Implementation

### JavaScript

> 源码：[703 Kth Largest Element in a Stream.js](./703%20Kth%20Largest%20Element%20in%20a%20Stream.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-largest-element-in-a-stream/description/
 */

/**
 * @param {number} k
 * @param {number[]} nums
 */
var KthLargest = function (k, nums) {
    this.k = k;
    this.minQ = new _PQ((a, b) => a - b);
    for (const x of nums) {
        this.add(x);
    }
};

/**
 * @param {number} val
 * @return {number}
 */
KthLargest.prototype.add = function (val) {
    this.minQ.enqueue(val);
    if (this.minQ.size() > this.k) {
        this.minQ.dequeue();
    }
    return this.minQ.front();
};

/**
 * Your KthLargest object will be instantiated and called as such:
 * var obj = new KthLargest(k, nums)
 * var param_1 = obj.add(val)
 */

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

> 源码：[703 Kth Largest Element in a Stream.go](./703%20Kth%20Largest%20Element%20in%20a%20Stream.go)

```go
// @desc see:https://leetcode.com/problems/kth-largest-element-in-a-stream/description/

type KthLargest struct {
	k    int
	minQ hp
}

func Constructor(k int, nums []int) KthLargest {
	minQ := hp{}
	this := KthLargest{k, minQ}
	for _, x := range nums {
		this.Add(x)
	}
	return this
}

func (this *KthLargest) Add(val int) int {
	heap.Push(&this.minQ, val)
	if this.minQ.Len() > this.k {
		heap.Pop(&this.minQ)
	}
	return this.minQ.IntSlice[0]
}

type hp struct{ sort.IntSlice }

func (h *hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
func (h *hp) Pop() interface{} {
	old := h.IntSlice
	n := len(old)
	x := old[n-1]
	h.IntSlice = old[0 : n-1]
	return x
}
func (h *hp) Push(x interface{}) {
	h.IntSlice = append(h.IntSlice, x.(int))
}

/**
 * Your KthLargest object will be instantiated and called as such:
 * obj := Constructor(k, nums);
 * param_1 := obj.Add(val);
 */
```

### Rust

> 源码：[703 Kth Largest Element in a Stream.rs](./703%20Kth%20Largest%20Element%20in%20a%20Stream.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-largest-element-in-a-stream/description/

use std::cmp::{Ordering, Reverse};
use std::collections::BinaryHeap;

pub struct KthLargest {
    heap: BinaryHeap<Reverse<i32>>,
}

impl KthLargest {
    fn new(k: i32, nums: Vec<i32>) -> Self {
        let k = k.cast_unsigned() as usize;
        let mut nums = nums;

        match nums.len().cmp(&k) {
            Ordering::Less => nums.push(i32::MIN),
            Ordering::Equal => {}
            Ordering::Greater => {
                nums.select_nth_unstable_by_key(k - 1, |&x| Reverse(x));
                nums.truncate(k);
            }
        }

        Self {
            heap: nums.into_iter().map(Reverse).collect(),
        }
    }

    fn add(&mut self, val: i32) -> i32 {
        let heap = &mut self.heap;
        let mut top = heap.peek_mut().unwrap();

        if val > top.0 {
            top.0 = val;
        }

        drop(top);

        heap.peek().unwrap().0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #703](https://leetcode.cn/problems/kth-largest-element-in-a-stream/description/) · [LeetCode #703](https://leetcode.com/problems/kth-largest-element-in-a-stream/description/)。
