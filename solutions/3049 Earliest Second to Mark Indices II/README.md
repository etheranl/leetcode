# [3049. 标记所有下标的最早秒数 II (Earliest Second to Mark Indices II)](https://leetcode.cn/problems/earliest-second-to-mark-indices-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/earliest-second-to-mark-indices-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/) | 源码：[JavaScript](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.js) · [Go](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.go) · [Rust](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.rs)

## 题目描述

<p>给你两个下标从 <strong>1</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code> 和&nbsp;<code>changeIndices</code>&nbsp;，数组的长度分别为&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;。</p>

<p>一开始，<code>nums</code>&nbsp;中所有下标都是未标记的，你的任务是标记 <code>nums</code>&nbsp;中 <strong>所有</strong>&nbsp;下标。</p>

<p>从第 <code>1</code>&nbsp;秒到第 <code>m</code>&nbsp;秒（<b>包括&nbsp;</b>第&nbsp;<code>m</code>&nbsp;秒），对于每一秒 <code>s</code>&nbsp;，你可以执行以下操作 <strong>之一</strong>&nbsp;：</p>

<ul>
	<li>选择范围&nbsp;<code>[1, n]</code>&nbsp;中的一个下标 <code>i</code>&nbsp;，并且将&nbsp;<code>nums[i]</code> <strong>减少</strong>&nbsp;<code>1</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[changeIndices[s]]</code>&nbsp;设置成任意的 <strong>非负</strong>&nbsp;整数。</li>
	<li>选择范围&nbsp;<code>[1, n]</code>&nbsp;中的一个下标&nbsp;<code>i</code>&nbsp;， 满足&nbsp;<code>nums[i]</code> <strong>等于</strong> <code>0</code>, 并 <strong>标记</strong>&nbsp;下标&nbsp;<code>i</code> 。</li>
	<li>什么也不做。</li>
</ul>

<p>请你返回范围 <code>[1, m]</code>&nbsp;中的一个整数，表示最优操作下，标记&nbsp;<code>nums</code>&nbsp;中 <strong>所有</strong>&nbsp;下标的 <strong>最早秒数</strong>&nbsp;，如果无法标记所有下标，返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,2,3], changeIndices = [1,3,2,2,2,2,3]
<b>输出：</b>6
<b>解释：</b>这个例子中，我们总共有 7 秒。按照以下操作标记所有下标：
第 1 秒：将 nums[changeIndices[1]] 变为 0 。nums 变为 [0,2,3] 。
第 2 秒：将 nums[changeIndices[2]] 变为 0 。nums 变为 [0,2,0] 。
第 3 秒：将 nums[changeIndices[3]] 变为 0 。nums 变为 [0,0,0] 。
第 4 秒：标记下标 1 ，因为 nums[1] 等于 0 。
第 5 秒：标记下标 2 ，因为 nums[2] 等于 0 。
第 6 秒：标记下标 3 ，因为 nums[3] 等于 0 。
现在所有下标已被标记。
最早可以在第 6 秒标记所有下标。
所以答案是 6 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [0,0,1,2], changeIndices = [1,2,1,2,1,2,1,2]
<b>输出：</b>7
<b>解释：</b>这个例子中，我们总共有 8 秒。按照以下操作标记所有下标：
第 1 秒：标记下标 1 ，因为 nums[1] 等于 0 。
第 2 秒：标记下标 2 ，因为 nums[2] 等于 0 。
第 3 秒：将 nums[4] 减少 1 。nums 变为 [0,0,1,1] 。
第 4 秒：将 nums[4] 减少 1 。nums 变为 [0,0,1,0] 。
第 5 秒：将 nums[3] 减少 1 。nums 变为 [0,0,0,0] 。
第 6 秒：标记下标 3 ，因为 nums[3] 等于 0 。
第 7 秒：标记下标 4 ，因为 nums[4] 等于 0 。
现在所有下标已被标记。
最早可以在第 7 秒标记所有下标。
所以答案是 7 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3], changeIndices = [1,2,3]
<b>输出：</b>-1
<strong>解释：</strong>这个例子中，无法标记所有下标，因为我们没有足够的秒数。
所以答案是 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 5000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m == changeIndices.length &lt;= 5000</code></li>
	<li><code>1 &lt;= changeIndices[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在 I 的基础上增加「把某下标直接置零」的操作，且 $n,m \le 5000$。单调性仍在，但每个下标可以选择「用置零秒清空」或「用普通减一清空」。
>
> 置零更适合 $\textit{nums}[i]$ 较大的下标，且每个下标至多使用一次最早的置零机会。判定某个 $t$ 时，应用优先队列在「省下的减一次数」与「置零占用的秒」之间权衡。
>
> 对 $t$ 二分，倒序扫描前 $t$ 秒：首次出现的下标若 $\textit{nums}[i]>0$ 则压入堆，必要时弹出堆顶改用减一，使剩余秒数足够标记所有下标。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> On top of part I we may set an index to zero in one second, and $n,m \le 5000$. Feasibility stays monotone, but each index may be cleared either by a reset or by ordinary decrements.
>
> A reset is better for a large $\textit{nums}[i]$, and each index uses at most its earliest reset slot. Checking a candidate $t$ needs a heap to trade “saved decrements” against “seconds spent on resets”.
>
> We binary-search $t$ and scan the first $t$ seconds backward. The first occurrence of a positive $\textit{nums}[i]$ enters the heap; we pop the heap when we would rather decrement, so that the remaining seconds can mark every index.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 changeIndices"]) --> A["在 [0, m] 上二分时间 mid, 记各下标最早出现时刻"]
    A --> B["倒序扫描前 mid 秒, 最早出现且值大于 0 入小根堆"]
    B --> C{"预留标记与置零的可用秒数充足?"}
    C -->|"否"| D["弹出堆顶最小收益下标改用普通减一"]
    C -->|"是"| E["保留当前快速置零方案"]
    D --> F["核对堆外减一与全部标记总秒数 ≤ mid"]
    E --> F
    F --> G{"二分区间收敛?"}
    G -->|"否"| A
    G -->|"是"| Z(["返回最小可行秒数或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3049 Earliest Second to Mark Indices II.js](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function(nums, changeIndices) {
  const n = nums.length;
  const m = changeIndices.length;
  const firstIdx = new Int32Array(n).fill(-1);
  for (let i = m - 1; i >= 0; i--) {
    const idx = changeIndices[i] - 1;
    if (nums[idx] > 0) firstIdx[idx] = i;
  }

  let total = n;
  let minOps = n;
  for (let i = 0; i < n; i++) {
    total += nums[i];
    minOps += firstIdx[i] !== -1 ? 1 : nums[i];
  }

  const check = (t) => {
    const minHeap = new Heap((a, b) => a - b);
    let saved = 0;
    let cnt = 0;
    for (let i = t - 1; i >= 0; i--) {
      const idx = changeIndices[i] - 1;
      if (i !== firstIdx[idx]) {
        cnt++;
        continue;
      }
      const val = nums[idx];
      minHeap.push(val);
      saved += val;
      if (cnt > 0) {
        cnt--;
      } else {
        cnt++;
        saved -= minHeap.pop();
      }
    }
    return total - (saved + minHeap.size) <= cnt;
  };

  let left = minOps;
  let right = m;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (check(mid)) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return left <= m ? left : -1;
};
```

### Go

> 源码：[3049 Earliest Second to Mark Indices II.go](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.go)

```go
// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/

import "container/heap"

type minIntHeap []int

func (h minIntHeap) Len() int           { return len(h) }
func (h minIntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minIntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minIntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *minIntHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

func earliestSecondToMarkIndices(nums []int, changeIndices []int) int {
	n := len(nums)
	m := len(changeIndices)
	firstIdx := make([]int, n)
	for i := range firstIdx {
		firstIdx[i] = -1
	}
	for i := m - 1; i >= 0; i-- {
		idx := changeIndices[i] - 1
		if nums[idx] > 0 {
			firstIdx[idx] = i
		}
	}

	total := int64(n)
	minOps := int64(n)
	for i := 0; i < n; i++ {
		total += int64(nums[i])
		if firstIdx[i] != -1 {
			minOps++
		} else {
			minOps += int64(nums[i])
		}
	}
	if minOps > int64(m) {
		return -1
	}

	check := func(t int) bool {
		var h minIntHeap
		var saved int64
		cnt := 0
		for i := t - 1; i >= 0; i-- {
			idx := changeIndices[i] - 1
			if i != firstIdx[idx] {
				cnt++
				continue
			}
			val := nums[idx]
			heap.Push(&h, val)
			saved += int64(val)
			if cnt > 0 {
				cnt--
			} else {
				cnt++
				saved -= int64(heap.Pop(&h).(int))
			}
		}
		return total-(saved+int64(len(h))) <= int64(cnt)
	}

	left := int(minOps)
	right := m
	for left <= right {
		mid := left + (right-left)/2
		if check(mid) {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	if left <= m {
		return left
	}
	return -1
}
```

### Rust

> 源码：[3049 Earliest Second to Mark Indices II.rs](./3049%20Earliest%20Second%20to%20Mark%20Indices%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn earliest_second_to_mark_indices(nums: Vec<i32>, change_indices: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = change_indices.len();
        let mut first_idx = vec![usize::MAX; n];
        for i in (0..m).rev() {
            let idx = change_indices[i] as usize - 1;
            if nums[idx] > 0 {
                first_idx[idx] = i;
            }
        }
        let mut total = n as i64;
        let mut min_ops = n as i64;
        for i in 0..n {
            total += nums[i] as i64;
            min_ops += if first_idx[i] != usize::MAX {
                1
            } else {
                nums[i] as i64
            };
        }
        let check = |t: usize| -> bool {
            let mut min_heap: BinaryHeap<Reverse<i64>> = BinaryHeap::new();
            let mut saved = 0i64;
            let mut cnt = 0i64;
            for i in (0..t).rev() {
                let idx = change_indices[i] as usize - 1;
                if first_idx[idx] != i {
                    cnt += 1;
                    continue;
                }
                let val = nums[idx] as i64;
                min_heap.push(Reverse(val));
                saved += val;
                if cnt > 0 {
                    cnt -= 1;
                } else {
                    cnt += 1;
                    saved -= min_heap.pop().unwrap().0;
                }
            }
            total - (saved + min_heap.len() as i64) <= cnt
        };

        let mut left = min_ops;
        let mut right = m as i64;
        while left <= right {
            let mid = left + (right - left) / 2;
            if check(mid as usize) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        if left <= m as i64 { left as i32 } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3049](https://leetcode.cn/problems/earliest-second-to-mark-indices-ii/description/) · [LeetCode #3049](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/)。
