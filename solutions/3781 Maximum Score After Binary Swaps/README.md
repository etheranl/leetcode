# [3781. 二进制交换后的最大分数 (Maximum Score After Binary Swaps)](https://leetcode.cn/problems/maximum-score-after-binary-swaps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-after-binary-swaps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-after-binary-swaps/description/) | 源码：[JavaScript](./3781%20Maximum%20Score%20After%20Binary%20Swaps.js) · [Go](./3781%20Maximum%20Score%20After%20Binary%20Swaps.go) · [Rust](./3781%20Maximum%20Score%20After%20Binary%20Swaps.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个相同长度的二进制字符串 <code>s</code>。</p>

<p>一开始，你的分数为 0。对于每一个 <code>s[i] = '1'</code> 的下标 <code>i</code>，都会为分数贡献 <code>nums[i]</code>。</p>

<p>你可以执行 <strong>任意</strong> 次操作（包括零次）。在一次操作中，你可以选择一个下标 <code>i</code>（<code>0 &lt;= i &lt; n - 1</code>），满足&nbsp;<code>s[i] = '0'</code> 且 <code>s[i + 1] = '1'</code>，并交换这两个字符。</p>

<p>返回一个整数，表示你可以获得的 <strong>最大可能分数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,5,2,3], s = "01010"</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>我们可以执行以下交换操作：</p>

<ul>
	<li>在下标 <code>i = 0</code> 处交换：<code>"01010"</code> 变为 <code>"10010"</code></li>
	<li>在下标 <code>i = 2</code> 处交换：<code>"10010"</code> 变为 <code>"10100"</code></li>
</ul>

<p>下标 0 和 2 包含 <code>'1'</code>，贡献的分数为 <code>nums[0] + nums[2] = 2 + 5 = 7</code>。这是可以获得的最大分数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,7,2,9], s = "0000"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>s</code> 中没有字符 <code>'1'</code>，因此无法执行交换操作。分数保持为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>s[i]</code> 是 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> `1` 只能与左边的 `0` 交换，因而每个 `1` 可以取到它出现时堆中尚未被取走的最大值。从左到右把 $\textit{nums}[i]$ 放入大根堆，遇到 `1` 就取出当前堆顶加入答案。

根据题目描述，每个 `'1'` 可以任意次地向左交换，因此，每个 `'1'` 可以选择它左侧的还未被选择的数字的最大值。我们可以使用一个大根堆来维护当前可供选择的数字。

遍历字符串 $s$，对于每个位置 $i$，将对应的数字 $\textit{nums}[i]$ 加入大根堆中；如果 $s[i] = '1'$，则从大根堆中取出一个最大值加入答案中。

遍历结束后，答案即为所求的最大分数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Max-Heap

> **Thinking**
>
> A `1` can only swap with a `0` on its left, so each `1` may claim the best unused value among positions seen so far. Scanning left to right, we push $\textit{nums}[i]$ into a max-heap and, on a `1`, pop the current top into the score.

According to the problem statement, each `'1'` can be swapped left any number of times, so each `'1'` can choose the largest unpicked number to its left. We can maintain these candidates with a max-heap.

Traverse the string $s$: for each position $i$, push the corresponding number $\textit{nums}[i]$ into the max-heap; if $s[i] = '1'$, pop the maximum from the heap and add it to the answer.

After the traversal, the accumulated sum is the maximum score.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与字符串 s"]) --> A["初始化大根堆 pq 与 ans = 0"]
    A --> B["从左到右遍历下标 i"]
    B --> C["将 nums[i] 放入大根堆 pq"]
    C --> D{"s[i] 等于 1?"}
    D -->|"是"| E["弹出堆顶最大值累加到 ans"]
    D -->|"否"| F["继续下一个位置"]
    E --> F
    F --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3781 Maximum Score After Binary Swaps.js](./3781%20Maximum%20Score%20After%20Binary%20Swaps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-after-binary-swaps/description/
 */

/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
function maximumScore(nums, s) {
    let ans = 0;
    const pq = new _PQ((a, b) => b - a);
    for(let i = 0; i < nums.length; i++){
        const x = nums[i];
        const c = s[i];
        pq.enqueue(x);
        if (c === '1') {
            ans += pq.dequeue();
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

> 源码：[3781 Maximum Score After Binary Swaps.go](./3781%20Maximum%20Score%20After%20Binary%20Swaps.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-after-binary-swaps/description/

func maximumScore(nums []int, s string) int64 {
	var ans int64
	pq := &hp{}
	heap.Init(pq)
	for i, x := range nums {
		pq.push(x)
		if s[i] == '1' {
			ans += int64(pq.pop())
		}
	}
	return ans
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

> 源码：[3781 Maximum Score After Binary Swaps.rs](./3781%20Maximum%20Score%20After%20Binary%20Swaps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-after-binary-swaps/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, s: String) -> i64 {
        let mut pq = BinaryHeap::new();
        let mut ans = 0i64;
        for (x, b) in nums.into_iter().zip(s.bytes()) {
            pq.push(x);
            if b == b'1' {
                ans += pq.pop().unwrap() as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3781](https://leetcode.cn/problems/maximum-score-after-binary-swaps/description/) · [LeetCode #3781](https://leetcode.com/problems/maximum-score-after-binary-swaps/description/)。
