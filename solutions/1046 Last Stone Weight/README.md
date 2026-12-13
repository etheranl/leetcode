# [1046. 最后一块石头的重量 (Last Stone Weight)](https://leetcode.cn/problems/last-stone-weight/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/last-stone-weight/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-stone-weight/description/) | 源码：[JavaScript](./1046%20Last%20Stone%20Weight.js) · [Go](./1046%20Last%20Stone%20Weight.go) · [Rust](./1046%20Last%20Stone%20Weight.rs)

## 题目描述

<p>有一堆石头，每块石头的重量都是正整数。</p>

<p>每一回合，从中选出两块<strong> 最重的</strong> 石头，然后将它们一起粉碎。假设石头的重量分别为 <code>x</code> 和 <code>y</code>，且 <code>x <= y</code>。那么粉碎的可能结果如下：</p>

<ul>
	<li>如果 <code>x == y</code>，那么两块石头都会被完全粉碎；</li>
	<li>如果 <code>x != y</code>，那么重量为 <code>x</code> 的石头将会完全粉碎，而重量为 <code>y</code> 的石头新重量为 <code>y-x</code>。</li>
</ul>

<p>最后，最多只会剩下一块石头。返回此石头的重量。如果没有石头剩下，就返回 <code>0</code>。</p>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>[2,7,4,1,8,1]
<strong>输出：</strong>1
<strong>解释：</strong>
先选出 7 和 8，得到 1，所以数组转换为 [2,4,1,1,1]，
再选出 2 和 4，得到 2，所以数组转换为 [2,1,1,1]，
接着是 2 和 1，得到 1，所以数组转换为 [1,1,1]，
最后选出 1 和 1，得到 0，最终数组转换为 [1]，这就是最后剩下那块石头的重量。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= stones.length <= 30</code></li>
	<li><code>1 <= stones[i] <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> 每次取最重的两块相撞， $n$ 不大但若每次扫描找最大则重复比较。优先队列能在对数时间内取出当前最大。
>
> 把所有重量取负后放入小根堆以模拟大根堆。弹出两个值 $y\ge x$，若不等则把 $y-x$ 压回，直到不足两块。
>
> 堆空返回 $0$，否则返回堆顶的相反数。

我们将数组 `stones` 所有元素放入大根堆，然后执行循环操作，每次弹出两个元素 $y$ 和 $x$，如果 $x \neq y$，将 $y - x$ 放入大根堆。当堆元素个数小于 $2$ 时，退出循环。

最后如果存在堆顶元素，则将其返回，否则返回 $0$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{stones}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each smash uses the two heaviest stones. Scanning for the maximum every time repeats comparisons; a heap extracts them in logarithmic time.
>
> Negating the weights turns a min-heap into a max-heap. Pop $y\ge x$ and push $y-x$ when they differ, until fewer than two stones remain.
>
> An empty heap is $0$; otherwise the answer is the negated top.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石头重量数组 stones"]) --> A["构建大根堆"]
    A --> B{"堆中石头数量 大于 1?"}
    B -->|"否"| F(["堆空返回 0, 否则返回堆顶"])
    B -->|"是"| C["弹出最重两块 y ≥ x"]
    C --> D{"y 不等于 x?"}
    D -->|"是"| E["将剩余重量 y - x 压回大根堆"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1046 Last Stone Weight.js](./1046%20Last%20Stone%20Weight.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-stone-weight/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
var lastStoneWeight = function(stones) {
  const heap = stones.sort((a, b) => b - a);

  while (heap.length > 1) {
    const heaviest = heap.shift();
    const secondHeaviest = heap.shift();
    if (heaviest !== secondHeaviest) {
      heap.push(heaviest - secondHeaviest);
      heap.sort((a, b) => b - a);
    }
  }

  return heap.length ? heap[0] : 0;
};
```

### Go

> 源码：[1046 Last Stone Weight.go](./1046%20Last%20Stone%20Weight.go)

```go
// @desc see:https://leetcode.com/problems/last-stone-weight/description/

func lastStoneWeight(stones []int) int {
	q := &hp{stones}
	heap.Init(q)
	for q.Len() > 1 {
		y, x := q.pop(), q.pop()
		if x != y {
			q.push(y - x)
		}
	}
	if q.Len() > 0 {
		return q.IntSlice[0]
	}
	return 0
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

> 源码：[1046 Last Stone Weight.rs](./1046%20Last%20Stone%20Weight.rs)

```rust
// @desc see:https://leetcode.com/problems/last-stone-weight/description/

use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

impl Solution {
    pub fn last_stone_weight(stones: Vec<i32>) -> i32 {
        let mut heap = BinaryHeap::from(stones);

        while let Some(weight_1) = heap.pop() {
            if let Some(mut weight_2) = heap.peek_mut() {
                if *weight_2 == weight_1 {
                    PeekMut::pop(weight_2);
                } else {
                    *weight_2 = weight_1 - *weight_2;
                }
            } else {
                return weight_1;
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1046](https://leetcode.cn/problems/last-stone-weight/description/) · [LeetCode #1046](https://leetcode.com/problems/last-stone-weight/description/)。
