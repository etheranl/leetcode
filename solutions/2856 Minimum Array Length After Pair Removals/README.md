# [2856. 删除数对后的最小数组长度 (Minimum Array Length After Pair Removals)](https://leetcode.cn/problems/minimum-array-length-after-pair-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`双指针`、`二分查找`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-array-length-after-pair-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-array-length-after-pair-removals/description/) | 源码：[JavaScript](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.js) · [Go](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.go) · [Rust](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的 <strong>非递减</strong> 整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>你可以执行以下操作任意次：</p>

<ul>
	<li>选择 <strong>两个&nbsp;</strong>下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，满足&nbsp;<code>nums[i] &lt; nums[j]</code>&nbsp;。</li>
	<li>将 <code>nums</code>&nbsp;中下标在&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;处的元素删除。剩余元素按照原来的顺序组成新的数组，下标也重新从 <strong>0</strong>&nbsp;开始编号。</li>
</ul>

<p>请你返回一个整数，表示执行以上操作任意次后（可以执行 <strong>0</strong> 次），<code>nums</code>&nbsp;数组的 <strong>最小</strong>&nbsp;数组长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/tcase1.gif" style="width: 160px; height: 70px;" /></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,1,2,2,3,3]</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/tcase2.gif" style="width: 240px; height: 70px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1000000000,1000000000]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>由于两个数字相等，不能删除它们。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,3,4,4,4]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/tcase3.gif" style="width: 210px; height: 70px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>nums</code>&nbsp;是 <strong>非递减</strong>&nbsp;数组。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（大根堆）

> **思考**
>
> 每次删除两个不同的数。剩余长度由出现次数最多的值决定：若某值次数超过半数，删完其它数后它仍会剩下。用大根堆反复取出两个最大频次各减一，模拟配对过程，也可得到同一结果。

我们用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{nums}$ 中每个元素的出现次数，然后将 $\textit{cnt}$ 中的每个值加入一个优先队列（大根堆） $pq$ 中。每次从 $pq$ 中取出两个元素 $x$ 和 $y$，将它们的值减一，如果减一后的值仍大于 $0$，则将减一后的值重新加入 $pq$。每次从 $pq$ 中取出两个元素，表示将数组中的两个数对删除，因此数组的长度减少 $2$。当 $pq$ 的大小小于 $2$ 时，停止删除操作。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Max Heap)

> **Thinking**
>
> Each move removes two distinct values. The leftover length is governed by the most frequent value: if it exceeds half the array, it survives after everything else is paired. A max-heap that repeatedly decrements the two largest frequencies implements that pairing.

We use a hash table $\textit{cnt}$ to count the occurrence of each element in the array $\textit{nums}$, then add each value in $\textit{cnt}$ to a priority queue (max heap) $pq$. Each time we take out two elements $x$ and $y$ from $pq$, decrease their values by one. If the value after decrement is still greater than $0$, we add the decremented value back to $pq$. Each time we take out two elements from $pq$, it means we delete a pair of numbers from the array, so the length of the array decreases by $2$. When the size of $pq$ is less than $2$, we stop the deletion operation.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums"]) --> A["用哈希表 cnt 统计各元素频次"]
    A --> B["将所有频次压入大根堆 pq"]
    B --> C{"堆中元素个数 大于 1?"}
    C -->|"是"| D["弹出最大两个频次 x, y，总长度 ans 减 2"]
    D --> E["若 x - 1 大于 0 或 y - 1 大于 0 则重新入堆"]
    E --> C
    C -->|"否"| Z(["返回剩余长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2856 Minimum Array Length After Pair Removals.js](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-array-length-after-pair-removals/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minLengthAfterRemovals(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const pq = new _PQ((a, b) => b - a);
    for (const [_, v] of cnt){
        pq.enqueue(v);
    }
    let ans = nums.length;
    while(pq.size() > 1){
        let x = pq.dequeue();
        let y = pq.dequeue();
        if (--x > 0) {
            pq.enqueue(x);
        }
        if (--y > 0) {
            pq.enqueue(y);
        }
        ans -= 2;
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

> 源码：[2856 Minimum Array Length After Pair Removals.go](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/minimum-array-length-after-pair-removals/description/

func minLengthAfterRemovals(nums []int) int {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	h := &hp{}
	for _, x := range cnt {
		h.push(x)
	}
	ans := len(nums)
	for h.Len() > 1 {
		x, y := h.pop(), h.pop()
		if x > 1 {
			h.push(x - 1)
		}
		if y > 1 {
			h.push(y - 1)
		}
		ans -= 2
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

> 源码：[2856 Minimum Array Length After Pair Removals.rs](./2856%20Minimum%20Array%20Length%20After%20Pair%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-array-length-after-pair-removals/description/

impl Solution {
    pub fn min_length_after_removals(nums: Vec<i32>) -> i32 {
        let n = nums.len() as u32;
        let mut double_max_count = 0;
        let mut current_value = 0;
        let mut current_double_count = 0;

        for num in nums {
            if num == current_value {
                current_double_count += 2;
            } else {
                double_max_count = u32::max(double_max_count, current_double_count);
                current_value = num;
                current_double_count = 2;
            }
        }

        u32::max(double_max_count, current_double_count)
            .checked_sub(n)
            .unwrap_or(n & 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2856](https://leetcode.cn/problems/minimum-array-length-after-pair-removals/description/) · [LeetCode #2856](https://leetcode.com/problems/minimum-array-length-after-pair-removals/description/)。
