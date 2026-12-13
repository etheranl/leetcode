# [2599. 使前缀和数组非负 (Make the Prefix Sum Non-negative) 🔒](https://leetcode.cn/problems/make-the-prefix-sum-non-negative/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/make-the-prefix-sum-non-negative/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/) | 源码：[JavaScript](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.js) · [Go](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.go) · [Rust](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.rs)

## 题目描述

<p>给定一个 <strong>下标从0开始</strong> 的整数数组 <code>nums</code> 。你可以任意多次执行以下操作：</p>

<ul>
	<li>从 <code>nums</code> 中选择任意一个元素，并将其放到 <code>nums</code> 的末尾。</li>
</ul>

<p><code>nums</code> 的前缀和数组是一个与 <code>nums</code> 长度相同的数组 <code>prefix</code> ，其中 <code>prefix[i]</code> 是所有整数 <code>nums[j]</code>（其中 <code>j</code> 在包括区间 <code>[0，i]</code> 内）的总和。</p>

<p>返回使前缀和数组不包含负整数的最小操作次数。测试用例的生成方式保证始终可以使前缀和数组非负。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,-5,4]
<b>输出：</b>0
<b>解释：</b>我们不需要执行任何操作。
给定数组为 [2, 3, -5, 4]，它的前缀和数组是 [2, 5, 0, 4]。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums = [3,-5,-2,6]
<b>输出：</b>1
<b>解释：</b>我们可以对索引为1的元素执行一次操作。
操作后的数组为 [3, -2, 6, -5]，它的前缀和数组是 [3, 1, 7, 2]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 每次可把一个元素移到数组末尾，要使每个前缀和都不为负，求最少移动次数。移动会改变后续前缀，枚举移动集合不可行。
>
> 从左到右累加，负数才可能把前缀拉负。当前和一旦为负，应移走此前仍留在原位的最小负数，这样用最少次数让和回到非负。小根堆保存这些负数，弹出时从和里减去（相当于移走）并计数。

我们用变量 $s$ 记录当前数组的前缀和。

遍历数组 $\textit{nums}$，将当前元素 $x$ 加入前缀和 $s$ 中，如果 $x$ 为负数，则将 $x$ 加入小根堆中。如果此时 $s$ 为负数，我们贪心地取出最小的负数，将其从 $s$ 中减去，同时将答案加一。最终返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min Heap)

> **Thinking**
>
> An element may be moved to the end; every prefix sum must stay non-negative, and we want the fewest moves. The set of moves cannot be enumerated.
>
> Only negatives can drag a prefix below zero. When the running sum becomes negative, remove the smallest remaining negative seen so far — that restores the sum with the least damage. A min-heap stores those negatives; popping subtracts them from the sum and counts a move.

We use a variable $s$ to record the prefix sum of the current array.

Traverse the array $\textit{nums}$, add the current element $x$ to the prefix sum $s$. If $x$ is a negative number, add $x$ to the min heap. If $s$ is negative at this time, greedily take out the smallest negative number and subtract it from $s$, and add one to the answer. Finally, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化前缀和 s=0, 次数 ans=0, 小根堆 pq"]
    A --> B["遍历元素 x 并累加 s += x"]
    B --> C{"x 小于 0?"}
    C -->|"是"| D["将负数 x 压入小根堆 pq"]
    C -->|"否"| E{"当前 s 小于 0?"}
    D --> E
    E -->|"是"| F["弹出最小负数移至末尾 s -= pq.pop(), ans += 1"]
    F --> E
    E -->|"否"| G{"还有未遍历元素?"}
    G -->|"是"| B
    G -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2599 Make the Prefix Sum Non-negative.js](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/
 */

function makePrefSumNonNegative(nums) {
    const pq = new _PQ((a, b) => a - b);
    let ans = 0;
    let s = 0;
    for (const x of nums){
        s += x;
        if (x < 0) {
            pq.enqueue(x);
        }
        while(s < 0){
            s -= pq.dequeue();
            ++ans;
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

> 源码：[2599 Make the Prefix Sum Non-negative.go](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.go)

```go
// @desc see:https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/

func makePrefSumNonNegative(nums []int) (ans int) {
	pq := hp{}
	s := 0
	for _, x := range nums {
		s += x
		if x < 0 {
			heap.Push(&pq, x)
		}
		for s < 0 {
			s -= heap.Pop(&pq).(int)
			ans++
		}
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[2599 Make the Prefix Sum Non-negative.rs](./2599%20Make%20the%20Prefix%20Sum%20Non-negative.rs)

```rust
// @desc see:https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn make_pref_sum_non_negative(nums: Vec<i32>) -> i32 {
        let mut pq = BinaryHeap::new();
        let mut s = 0i64;
        let mut ans = 0i32;
        for x in nums {
            s += x as i64;
            if x < 0 {
                pq.push(Reverse(x));
            }
            while s < 0 {
                if let Some(Reverse(v)) = pq.pop() {
                    s -= v as i64;
                    ans += 1;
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
- 题目来源：[力扣中文 #2599](https://leetcode.cn/problems/make-the-prefix-sum-non-negative/description/) · [LeetCode #2599](https://leetcode.com/problems/make-the-prefix-sum-non-negative/description/)。
