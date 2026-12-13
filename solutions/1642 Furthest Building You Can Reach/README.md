# [1642. 可以到达的最远建筑 (Furthest Building You Can Reach)](https://leetcode.cn/problems/furthest-building-you-can-reach/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/furthest-building-you-can-reach/description/) · [LeetCode 英文题面](https://leetcode.com/problems/furthest-building-you-can-reach/description/) | 源码：[JavaScript](./1642%20Furthest%20Building%20You%20Can%20Reach.js) · [Go](./1642%20Furthest%20Building%20You%20Can%20Reach.go) · [Rust](./1642%20Furthest%20Building%20You%20Can%20Reach.rs)

## 题目描述

<p>给你一个整数数组 <code>heights</code> ，表示建筑物的高度。另有一些砖块 <code>bricks</code> 和梯子 <code>ladders</code> 。</p>

<p>你从建筑物 <code>0</code> 开始旅程，不断向后面的建筑物移动，期间可能会用到砖块或梯子。</p>

<p>当从建筑物 <code>i</code> 移动到建筑物 <code>i+1</code>（下标<strong> 从 0 开始 </strong>）时：</p>

<ul>
	<li>如果当前建筑物的高度 <strong>大于或等于</strong> 下一建筑物的高度，则不需要梯子或砖块</li>
	<li>如果当前建筑的高度 <strong>小于</strong> 下一个建筑的高度，您可以使用 <strong>一架梯子</strong> 或 <strong><code>(h[i+1] - h[i])</code> 个砖块</strong></li>
</ul>
如果以最佳方式使用给定的梯子和砖块，返回你可以到达的最远建筑物的下标（下标<strong> 从 0 开始 </strong>）。

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/q4.gif" style="width: 562px; height: 561px;" />
<pre>
<strong>输入：</strong>heights = [4,2,7,6,9,14,12], bricks = 5, ladders = 1
<strong>输出：</strong>4
<strong>解释：</strong>从建筑物 0 出发，你可以按此方案完成旅程：
- 不使用砖块或梯子到达建筑物 1 ，因为 4 >= 2
- 使用 5 个砖块到达建筑物 2 。你必须使用砖块或梯子，因为 2 < 7
- 不使用砖块或梯子到达建筑物 3 ，因为 7 >= 6
- 使用唯一的梯子到达建筑物 4 。你必须使用砖块或梯子，因为 6 < 9
无法越过建筑物 4 ，因为没有更多砖块或梯子。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>heights = [4,12,2,7,3,18,20,3,19], bricks = 10, ladders = 2
<strong>输出：</strong>7
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>heights = [14,3,19,3], bricks = 17, ladders = 0
<strong>输出：</strong>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= heights.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= heights[i] <= 10<sup>6</sup></code></li>
	<li><code>0 <= bricks <= 10<sup>9</sup></code></li>
	<li><code>0 <= ladders <= heights.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 只有上坡消耗砖或梯，梯子应留给最大的若干次爬升。 $n$ 与资源均可达较大规模，需要在线决定。
>
> 用小根堆保存已经用梯子覆盖的爬升；堆大小超过梯数时，把最小的一次改用砖。砖不够则停在当前位置。
>
> 若全程砖都够，则到达最后一栋。

梯子最好用在高度差较大的地方，因此我们可以将所有的高度差存入优先队列中，每次取出最小的高度差，如果梯子不够用，则用砖块填补，如果砖块不够用，则返回当前位置。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{heights}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only upward climbs cost bricks or ladders, and ladders should cover the largest climbs. The input can be large, so the choice must be online.
>
> A min-heap stores climbs currently covered by ladders. When the heap exceeds the ladder count, pay the smallest climb with bricks. If bricks run out, stop.
>
> If bricks last the whole way, we reach the last building.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 heights, bricks 与 ladders"]) --> A["初始化小根堆记录使用梯子的爬升差"]
    A --> B["遍历相邻楼房计算 climb = h[i+1] - h[i]"]
    B --> C{"climb 大于 0?"}
    C -->|"否"| B
    C -->|"是"| D["将 climb 压入小根堆"]
    D --> E{"堆大小是否超过梯子数 ladders?"}
    E -->|"是"| F["弹出堆顶最小差值改用砖块扣除 bricks"]
    E -->|"否"| B
    F --> G{"剩余 bricks 小于 0?"}
    G -->|"是"| Z(["返回当前位置 i"])
    G -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1642 Furthest Building You Can Reach.js](./1642%20Furthest%20Building%20You%20Can%20Reach.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/furthest-building-you-can-reach/description/
 */

/**
 * @param {number[]} heights
 * @param {number} bricks
 * @param {number} ladders
 * @return {number}
 */
var furthestBuilding = function(heights, bricks, ladders) {
  const minHeap = new _PQ((a, b) => a - b);

  for (let i = 0; i < heights.length - 1; i++) {
    const climb = heights[i + 1] - heights[i];
    if (climb > 0) {
      minHeap.push(climb);
      if (minHeap.size() > ladders) {
        bricks -= minHeap.pop();
        if (bricks < 0) {
          return i;
        }
      }
    }
  }

  return heights.length - 1;
};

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

> 源码：[1642 Furthest Building You Can Reach.go](./1642%20Furthest%20Building%20You%20Can%20Reach.go)

```go
// @desc see:https://leetcode.com/problems/furthest-building-you-can-reach/description/

func furthestBuilding(heights []int, bricks int, ladders int) int {
	q := hp{}
	n := len(heights)
	for i, a := range heights[:n-1] {
		b := heights[i+1]
		d := b - a
		if d > 0 {
			heap.Push(&q, d)
			if q.Len() > ladders {
				bricks -= heap.Pop(&q).(int)
				if bricks < 0 {
					return i
				}
			}
		}
	}
	return n - 1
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

> 源码：[1642 Furthest Building You Can Reach.rs](./1642%20Furthest%20Building%20You%20Can%20Reach.rs)

```rust
// @desc see:https://leetcode.com/problems/furthest-building-you-can-reach/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn furthest_building(heights: Vec<i32>, bricks: i32, ladders: i32) -> i32 {
        let mut bricks = bricks;
        let ladders = ladders.cast_unsigned() as usize;
        let mut ladder_candidates = BinaryHeap::new();
        let mut prev = i32::MAX;
        let mut i = -1;

        for height in heights {
            if height > prev {
                ladder_candidates.push(Reverse(height - prev));

                if ladder_candidates.len() > ladders {
                    let Reverse(min_diff) = ladder_candidates.pop().unwrap();

                    if min_diff > bricks {
                        return i;
                    }

                    bricks -= min_diff;
                }
            }

            prev = height;
            i += 1;
        }

        i
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1642](https://leetcode.cn/problems/furthest-building-you-can-reach/description/) · [LeetCode #1642](https://leetcode.com/problems/furthest-building-you-can-reach/description/)。
