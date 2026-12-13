# [239. 滑动窗口最大值 (Sliding Window Maximum)](https://leetcode.cn/problems/sliding-window-maximum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`滑动窗口`、`单调队列`、`堆（优先队列）`、`区间最值查询`
>
> [力扣中文题面](https://leetcode.cn/problems/sliding-window-maximum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sliding-window-maximum/description/) | 源码：[JavaScript](./239%20Sliding%20Window%20Maximum.js) · [Go](./239%20Sliding%20Window%20Maximum.go) · [Rust](./239%20Sliding%20Window%20Maximum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，有一个大小为&nbsp;<code>k</code><em>&nbsp;</em>的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 <code>k</code>&nbsp;个数字。滑动窗口每次只向右移动一位。</p>

<p>返回 <em>滑动窗口中的最大值 </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,3,-1,-3,5,3,6,7], k = 3
<b>输出：</b>[3,3,5,5,6,7]
<b>解释：</b>
滑动窗口的位置                最大值
---------------               -----
[1  3  -1] -3  5  3  6  7       <strong>3</strong>
 1 [3  -1  -3] 5  3  6  7       <strong>3</strong>
 1  3 [-1  -3  5] 3  6  7      <strong> 5</strong>
 1  3  -1 [-3  5  3] 6  7       <strong>5</strong>
 1  3  -1  -3 [5  3  6] 7       <strong>6</strong>
 1  3  -1  -3  5 [3  6  7]      <strong>7</strong>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1], k = 1
<b>输出：</b>[1]
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> 每个窗口内再扫一遍求最大，总时间为 $O(nk)$。大根堆可在对数时间内给出当前最大，过期下标在堆顶时再弹出。
>
> 先放入前 $k-1$ 个，随后每纳入一个新元素并清理过期堆顶，堆顶即为该窗口最大值。

我们可以使用优先队列（大根堆）来维护滑动窗口中的最大值。

先将前 $k-1$ 个元素加入优先队列，接下来从第 $k$ 个元素开始，将新元素加入优先队列，同时判断堆顶元素是否滑出窗口，如果滑出窗口则将堆顶元素弹出。然后我们将堆顶元素加入结果数组。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max-Heap)

> **Thinking**
>
> A linear scan inside every window is $O(nk)$. A max-heap reports the current maximum in logarithmic time; stale indices are popped only when they reach the top.
>
> Load the first $k-1$ values, then push each new index, drop expired tops, and record the top.

We can use a priority queue (max-heap) to maintain the maximum value in the sliding window.

First, add the first $k-1$ elements to the priority queue. Then, starting from the $k$-th element, add the new element to the priority queue and check if the top element of the heap is out of the window. If it is, remove the top element. Then, add the top element of the heap to the result array.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口大小 k"]) --> A["初始化大根堆存放 (值, 下标)"]
    A --> B["先将前 k-1 个元素加入堆中"]
    B --> C["右移窗口加入新元素 (nums[i], i)"]
    C --> D{"堆顶元素下标 ≤ i - k ?"}
    D -->|"是"| E["弹出已滑出窗口的过期堆顶"]
    E --> D
    D -->|"否"| F["将当前堆顶值加入答案数组"]
    F --> C
    F --> Z(["返回所有窗口最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[239 Sliding Window Maximum.js](./239%20Sliding%20Window%20Maximum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sliding-window-maximum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
  const deque = [], result = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();
    deque.push(i);
    if (deque[head] <= i - k) head++;
    if (i >= k - 1) result.push(nums[deque[head]]);
  }
  return result;
};
```

### Go

> 源码：[239 Sliding Window Maximum.go](./239%20Sliding%20Window%20Maximum.go)

```go
// @desc see:https://leetcode.com/problems/sliding-window-maximum/description/

func maxSlidingWindow(nums []int, k int) (ans []int) {
	q := hp{}
	for i, v := range nums[:k-1] {
		heap.Push(&q, pair{v, i})
	}
	for i := k - 1; i < len(nums); i++ {
		heap.Push(&q, pair{nums[i], i})
		for q[0].i <= i-k {
			heap.Pop(&q)
		}
		ans = append(ans, q[0].v)
	}
	return
}

type pair struct{ v, i int }

type hp []pair

func (h hp) Len() int { return len(h) }
func (h hp) Less(i, j int) bool {
	a, b := h[i], h[j]
	return a.v > b.v || (a.v == b.v && i < j)
}
func (h hp) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)   { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[239 Sliding Window Maximum.rs](./239%20Sliding%20Window%20Maximum.rs)

```rust
// @desc see:https://leetcode.com/problems/sliding-window-maximum/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_sliding_window(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let mut ans = Vec::new();
        let mut q: VecDeque<usize> = VecDeque::new();

        for i in 0..nums.len() {
            if let Some(&front) = q.front() {
                if i >= front + k {
                    q.pop_front();
                }
            }
            while let Some(&back) = q.back() {
                if nums[back] <= nums[i] {
                    q.pop_back();
                } else {
                    break;
                }
            }
            q.push_back(i);
            if i >= k - 1 {
                ans.push(nums[*q.front().unwrap()]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #239](https://leetcode.cn/problems/sliding-window-maximum/description/) · [LeetCode #239](https://leetcode.com/problems/sliding-window-maximum/description/)。
