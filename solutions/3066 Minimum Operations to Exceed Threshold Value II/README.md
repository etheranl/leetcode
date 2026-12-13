# [3066. 超过阈值的最少操作数 II (Minimum Operations to Exceed Threshold Value II)](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/description/) | 源码：[JavaScript](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.js) · [Go](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.go) · [Rust](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你可以对&nbsp;<code>nums</code>&nbsp;执行一些操作，在一次操作中，你可以：</p>

<ul>
	<li>选择 <code>nums</code>&nbsp;中 <strong>最小</strong> 的两个整数&nbsp;<code>x</code> 和&nbsp;<code>y</code>&nbsp;。</li>
	<li>将&nbsp;<code>x</code> 和&nbsp;<code>y</code> 从&nbsp;<code>nums</code>&nbsp;中删除。</li>
	<li>将&nbsp;<code>min(x, y) * 2 + max(x, y)</code>&nbsp;添加到数组中的任意位置。</li>
</ul>

<p><b>注意，</b>只有当&nbsp;<code>nums</code>&nbsp;<strong>至少</strong> 包含两个元素时，你才可以执行以上操作。</p>

<p>你需要使数组中的所有元素都 <strong>大于或等于</strong>&nbsp;<code>k</code>&nbsp;，请你返回需要的&nbsp;<strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><b>输入：</b>nums = [2,11,10,1,3], k = 10</p>

<p><b>输出：</b>2</p>

<p><b>解释：</b></p>

<ol>
	<li>第一次操作中，我们删除元素 1 和 2 ，然后添加 <code>1 * 2 + 2</code> 到 <code>nums</code> 中，<code>nums</code> 变为 <code>[4, 11, 10, 3]</code> 。</li>
	<li>第二次操作中，我们删除元素 3 和 4 ，然后添加 <code>3 * 2 + 4</code> 到 <code>nums</code> 中，<code>nums</code> 变为 <code>[10, 11, 10]</code> 。</li>
</ol>

<p>此时，数组中的所有元素都大于等于 10 ，所以我们停止操作。</p>

<p>可以证明使数组中所有元素都大于等于 10 需要的最少操作次数为 2 。</p>

<p>&nbsp;</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><b>输入：</b>nums = [1,1,2,4,9], k = 20</p>

<p><b>输出：</b>4</p>

<p><b>解释：</b></p>

<ol>
	<li>第一次操作后，<code>nums</code> 变为 <code>[2, 4, 9, 3]</code>。</li>
	<li>第二次操作后，<code>nums</code> 变为 <code>[7, 4, 9]</code>。</li>
	<li>第三次操作后，<code>nums</code> 变为 <code>[15, 9]</code>。</li>
	<li>第四次操作后，<code>nums</code> 变为 <code>[33]</code>。</li>
</ol>

<p>此时，<code>nums</code> 中的所有元素都大于等于 20 ，所以我们停止操作。</p>

<p>可以证明使数组中所有元素都大于等于 20 需要的最少操作次数为 4 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li>输入保证答案一定存在，也就是说，在进行某些次数的操作后，数组中所有元素都大于等于&nbsp;<code>k</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 每次取最小的两个数 $x \le y$，放入 $2x+y$，直到最小值 $\ge k$。 $n \le 2 \times 10^5$，不能每次线性找最小。
>
> 操作总是消耗当前最小的两个，用小根堆即可按定义模拟。
>
> 堆化后循环弹出两个、压入 $2x+y$，直到堆顶达到 $k$。

我们可以使用优先队列（小根堆）来模拟这个过程。

具体地，我们先将数组中的元素加入优先队列 $pq$ 中。然后我们不断地从优先队列中取出两个最小的元素 $x$ 和 $y$，将 $\min(x, y) \times 2 + \max(x, y)$ 放回优先队列中。每次操作后，我们将操作次数加一。当队列中的元素个数小于 $2$ 或者队列中的最小元素大于等于 $k$ 时，我们停止操作。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> Each step replaces the two smallest $x \le y$ by $2x+y$ until the minimum is at least $k$. $n \le 2 \times 10^5$, so linear scans for the minima are too slow.
>
> The operation always uses the current two smallest, which a min-heap maintains.
>
> After heapifying we pop two, push $2x+y$, and stop when the top is at least $k$.

We can use a priority queue (min heap) to simulate this process.

Specifically, we first add the elements in the array to the priority queue `pq`. Then we continuously take out the two smallest elements `x` and `y` from the priority queue, and put `min(x, y) * 2 + max(x, y)` back into the priority queue. After each operation, we increase the operation count by one. We stop the operation when the number of elements in the queue is less than 2 or the smallest element in the queue is greater than or equal to `k`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["将所有元素建小根堆 pq, 操作数 ans = 0"]
    A --> B{"pq 大小 ≥ 2 且堆顶小于 k?"}
    B -->|"是"| C["弹出最小两个元素 x 与 y"]
    C --> D["将 2 * min(x, y) + max(x, y) 压入 pq, ans 加 1"]
    D --> B
    B -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3066 Minimum Operations to Exceed Threshold Value II.js](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minOperations(nums, k) {
    const pq = new _PQ((a, b) => a - b);
    for (const x of nums){
        pq.enqueue(x);
    }
    let ans = 0;
    for(; pq.size() > 1 && pq.front() < k; ++ans){
        const x = pq.dequeue();
        const y = pq.dequeue();
        pq.enqueue(x * 2 + y);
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

> 源码：[3066 Minimum Operations to Exceed Threshold Value II.go](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/description/

func minOperations(nums []int, k int) (ans int) {
	pq := &hp{nums}
	heap.Init(pq)
	for ; pq.Len() > 1 && pq.IntSlice[0] < k; ans++ {
		x, y := heap.Pop(pq).(int), heap.Pop(pq).(int)
		heap.Push(pq, x*2+y)
	}
	return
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
```

### Rust

> 源码：[3066 Minimum Operations to Exceed Threshold Value II.rs](./3066%20Minimum%20Operations%20to%20Exceed%20Threshold%20Value%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let mut pq = BinaryHeap::new();

        for &x in &nums {
            pq.push(-(x as i64));
        }

        let mut ans = 0;

        while pq.len() > 1 && -pq.peek().unwrap() < k as i64 {
            let x = -pq.pop().unwrap();
            let y = -pq.pop().unwrap();
            pq.push(-(x * 2 + y));
            ans += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3066](https://leetcode.cn/problems/minimum-operations-to-exceed-threshold-value-ii/description/) · [LeetCode #3066](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/description/)。
