# [2208. 将数组和减半的最少操作次数 (Minimum Operations to Halve Array Sum)](https://leetcode.cn/problems/minimum-operations-to-halve-array-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-halve-array-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/description/) | 源码：[JavaScript](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.js) · [Go](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.go) · [Rust](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;。每一次操作中，你可以从&nbsp;<code>nums</code>&nbsp;中选择 <strong>任意</strong>&nbsp;一个数并将它减小到 <strong>恰好</strong>&nbsp;一半。（注意，在后续操作中你可以对减半过的数继续执行操作）</p>

<p>请你返回将 <code>nums</code>&nbsp;数组和 <strong>至少</strong>&nbsp;减少一半的 <strong>最少</strong>&nbsp;操作数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [5,19,8,1]
<b>输出：</b>3
<b>解释：</b>初始 nums 的和为 5 + 19 + 8 + 1 = 33 。
以下是将数组和减少至少一半的一种方法：
选择数字 19 并减小为 9.5 。
选择数字 9.5 并减小为 4.75 。
选择数字 8 并减小为 4 。
最终数组为 [5, 4.75, 4, 1] ，和为 5 + 4.75 + 4 + 1 = 14.75 。
nums 的和减小了 33 - 14.75 = 18.25 ，减小的部分超过了初始数组和的一半，18.25 &gt;= 33/2 = 16.5 。
我们需要 3 个操作实现题目要求，所以返回 3 。
可以证明，无法通过少于 3 个操作使数组和减少至少一半。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,8,20]
<b>输出：</b>3
<strong>解释：</strong>初始 nums 的和为 3 + 8 + 20 = 31 。
以下是将数组和减少至少一半的一种方法：
选择数字 20 并减小为 10 。
选择数字 10 并减小为 5 。
选择数字 3 并减小为 1.5 。
最终数组为 [1.5, 8, 5] ，和为 1.5 + 8 + 5 = 14.5 。
nums 的和减小了 31 - 14.5 = 16.5 ，减小的部分超过了初始数组和的一半， 16.5 &gt;= 31/2 = 15.5 。
我们需要 3 个操作实现题目要求，所以返回 3 。
可以证明，无法通过少于 3 个操作使数组和减少至少一半。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（大根堆）

> **思考**
>
> 每次把一个数减半，要使总和降到不超过原来的一半，操作次数尽量少。 $n \le 10^5$，不能搜索操作序列。减半对总和的贡献等于被选中的那个数的一半，因此每一步都应选当前最大的数。
>
> 用大根堆维护全部数值，预先记下需要削减的总量 $s = \textit{sum}(\textit{nums})/2$。反复取出堆顶 $t$，从 $s$ 中减去 $t/2$，再把 $t/2$ 放回堆中，直到 $s \le 0$。操作次数即为答案。

根据题目描述，每一次操作，都会将数组中的一个数减半。要使得数组和至少减少一半的操作次数最少，那么每一次操作都应该选择当前数组中的最大值进行减半。

因此，我们先算出数组要减少的总和 $s$，然后用一个优先队列（大根堆）维护数组中的所有数，每次从优先队列中取出最大值 $t$，将其减半，然后将减半后的数重新放入优先队列中，同时更新 $s$，直到 $s \le 0$ 为止。那么此时的操作次数就是答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Max Heap)

> **Thinking**
>
> Each operation halves one value; we want the sum to drop by at least half in as few moves as possible. $n \le 10^5$ rules out searching sequences. The decrement equals half of the chosen value, so every step should take the current maximum.
>
> Keep the numbers in a max-heap and let $s = \textit{sum}(\textit{nums})/2$ be the remaining reduction. Repeatedly pop $t$, subtract $t/2$ from $s$, and push $t/2$ back, until $s \le 0$. The number of pops is the answer.

According to the problem description, each operation will halve a number in the array. To minimize the number of operations that reduce the array sum by at least half, each operation should halve the current maximum value in the array.

Therefore, we first calculate the total sum $s$ that the array needs to reduce, and then use a priority queue (max heap) to maintain all the numbers in the array. Each time we take the maximum value $t$ from the priority queue, halve it, and then put the halved number back into the priority queue, while updating $s$, until $s \le 0$. The number of operations at this time is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["计算需削减目标 s = sum(nums) / 2，全员入大根堆"]
    A --> B{"s 大于 0?"}
    B -->|"否"| Z(["返回操作次数 ans"])
    B -->|"是"| C["弹出堆顶最大值并减半得 t"]
    C --> D["s 减去 t，ans 加 1，将 t 重新入堆"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2208 Minimum Operations to Halve Array Sum.js](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-halve-array-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function halveArray(nums) {
    let s = nums.reduce((a, b)=>a + b) / 2;
    const pq = new _PQ((a, b) => b - a);
    for (const x of nums){
        pq.enqueue(x);
    }
    let ans = 0;
    while(s > 0){
        const t = pq.dequeue() / 2;
        s -= t;
        ++ans;
        pq.enqueue(t);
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

> 源码：[2208 Minimum Operations to Halve Array Sum.go](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-halve-array-sum/description/

func halveArray(nums []int) (ans int) {
	var s float64
	pq := &hp{}
	for _, x := range nums {
		s += float64(x)
		heap.Push(pq, float64(x))
	}
	s /= 2
	for s > 0 {
		t := heap.Pop(pq).(float64) / 2
		s -= t
		ans++
		heap.Push(pq, t)
	}
	return
}

type hp struct{ sort.Float64Slice }

func (h hp) Less(i, j int) bool { return h.Float64Slice[i] > h.Float64Slice[j] }
func (h *hp) Push(v any)        { h.Float64Slice = append(h.Float64Slice, v.(float64)) }
func (h *hp) Pop() any {
	a := h.Float64Slice
	v := a[len(a)-1]
	h.Float64Slice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[2208 Minimum Operations to Halve Array Sum.rs](./2208%20Minimum%20Operations%20to%20Halve%20Array%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-halve-array-sum/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn halve_array(nums: Vec<i32>) -> i32 {
        let mut pq: BinaryHeap<i64> = BinaryHeap::new();
        let mut s: i64 = 0;

        for x in nums {
            let v = (x as i64) << 20;
            s += v;
            pq.push(v);
        }

        s /= 2;
        let mut ans = 0;

        while s > 0 {
            let t = pq.pop().unwrap() / 2;
            s -= t;
            pq.push(t);
            ans += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2208](https://leetcode.cn/problems/minimum-operations-to-halve-array-sum/description/) · [LeetCode #2208](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/description/)。
