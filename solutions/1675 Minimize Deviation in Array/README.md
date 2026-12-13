# [1675. 数组的最小偏移量 (Minimize Deviation in Array)](https://leetcode.cn/problems/minimize-deviation-in-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-deviation-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-deviation-in-array/description/) | 源码：[JavaScript](./1675%20Minimize%20Deviation%20in%20Array.js) · [Go](./1675%20Minimize%20Deviation%20in%20Array.go) · [Rust](./1675%20Minimize%20Deviation%20in%20Array.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个正整数组成的数组 <code>nums</code> 。</p>

<p>你可以对数组的任意元素执行任意次数的两类操作：</p>

<ul>
	<li>如果元素是<strong> 偶数</strong> ，<strong>除以</strong> <code>2</code>
    <ul>
    	<li>例如，如果数组是 <code>[1,2,3,4]</code> ，那么你可以对最后一个元素执行此操作，使其变成 <code>[1,2,3,<strong>2</strong>]</code></li>
    </ul>
    </li>
    <li>如果元素是 <strong>奇数</strong> ，<strong>乘上</strong> <code>2</code>
    <ul>
    	<li>例如，如果数组是 <code>[1,2,3,4]</code> ，那么你可以对第一个元素执行此操作，使其变成 <code>[<strong>2</strong>,2,3,4]</code></li>
    </ul>
    </li>
</ul>

<p>数组的 <strong>偏移量</strong> 是数组中任意两个元素之间的 <strong>最大差值</strong> 。</p>

<p>返回数组在执行某些操作之后可以拥有的 <strong>最小偏移量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>1
<strong>解释：</strong>你可以将数组转换为 [1,2,3,<strong>2</strong>]，然后转换成 [<strong>2</strong>,2,3,2]，偏移量是 3 - 2 = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,1,5,20,3]
<strong>输出：</strong>3
<strong>解释：</strong>两次操作后，你可以将数组转换为 [4,<strong>2</strong>,5,<strong>5</strong>,3]，偏移量是 5 - 2 = 3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,10,8]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup><span style="font-size: 10.8333px;">4</span></sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列

> **思考**
>
> 奇数只能乘 $2$ 一次，偶数可反复除 $2$，目标是最小化 $\max-\min$。 $n$ 达 $5\times 10^4$，需要避免对每个数枚举所有可达值。
>
> 先把奇数一律乘 $2$，此后只需对当前最大值除 $2$。大根堆维护最大值，并跟踪全局最小；每次把堆顶折半放回并更新偏差，直到堆顶变为奇数无法再缩小。

直观上，为了得到数组的最小偏移量，我们需要将减小数组的最大值，增大数组的最小值。

由于每次可以执行乘、除两种操作：将奇数乘以 $2$；将偶数除以 $2$，情况较为复杂，我们可以将奇数统一乘以 $2$，转成偶数，这样就等价于只有一种除法操作。除法操作只能减少某个数，而只有减少最大值，结果才可能更优。

因此，我们用优先队列（大根堆）维护数组的最大值，每次取出堆顶元素做除法操作，将新值放入堆中，并且更新最小值以及堆顶元素与最小值的差值的最小值。

当堆顶元素为奇数时，操作停止。

时间复杂度 $O(n \log n \log m)$。其中 $n$, $m$ 分别是数组 $\textit{nums}$ 的长度以及数组的最大元素。由于数组中的最大元素除以 $2$ 的操作最多有 $O(\log m)$ 次，因此全部元素除以 $2$ 的操作最多有 $O(n \log m)$ 次。每次弹出、放入堆的操作，时间复杂度为 $O(\log n)$。因此，总的时间复杂度为 $O(n \log n \log m)$。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue

> **Thinking**
>
> An odd value may be doubled once; an even value may be halved repeatedly. We want the smallest $\max-\min$. $n$ can be $5\times 10^4$, so we cannot list every reachable value of every element.
>
> Double every odd first so only halving remains. A max-heap holds the current maximum and we track the global minimum; repeatedly halve the top and update the deviation until the top is odd and cannot shrink.

Intuitively, to get the minimum offset of the array, we need to decrease the maximum value of the array and increase the minimum value of the array.

Since there are two operations that can be performed each time: multiply an odd number by $2$; divide an even number by $2$, the situation is more complex. We can multiply all odd numbers by $2$ to convert them into even numbers, which is equivalent to having only one division operation. The division operation can only reduce a certain number, and only by reducing the maximum value can the result be more optimal.

Therefore, we use a priority queue (max heap) to maintain the maximum value of the array. Each time we take out the top element of the heap for division operation, put the new value into the heap, and update the minimum value and the minimum value of the difference between the top element of the heap and the minimum value.

When the top element of the heap is an odd number, the operation stops.

The time complexity is $O(n \log n \log m)$, where $n$ and $m$ are the length of the array $\textit{nums}$ and the maximum element of the array, respectively. Since the maximum element in the array is divided by $2$ at most $O(\log m)$ times, all elements are divided by $2$ at most $O(n \log m)$ times. Each time the heap is popped and put into operation, the time complexity is $O(\log n)$. Therefore, the total time complexity is $O(n \log n \log m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["所有奇数乘 2 入大根堆, 同时记录最小值 mi"]
    A --> B["初始化最小偏差 ans = 堆顶 - mi"]
    B --> C{"当前堆顶 top 是否为偶数?"}
    C -->|"是"| D["弹出 top 折半 val = top / 2 重新入堆"]
    D --> E["更新 mi = min(mi, val) 与 ans = min(ans, 堆顶 - mi)"]
    E --> C
    C -->|"否"| Z(["堆顶为奇数无法再小, 返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1675 Minimize Deviation in Array.js](./1675%20Minimize%20Deviation%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-deviation-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeviation = function(nums) {
  const heap = [];
  let minElement = Infinity;

  for (const num of nums) {
    const value = num % 2 ? num * 2 : num;
    heap.push(value);
    minElement = Math.min(minElement, value);
  }

  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    siftDown(i);
  }

  let minDeviation = heap[0] - minElement;

  while (heap[0] % 2 === 0) {
    const maxElement = heap[0];
    heap[0] = maxElement / 2;
    minElement = Math.min(minElement, heap[0]);
    siftDown(0);
    minDeviation = Math.min(minDeviation, heap[0] - minElement);
  }

  return minDeviation;

  function siftDown(index) {
    while (2 * index + 1 < heap.length) {
      let maxChild = 2 * index + 1;
      if (maxChild + 1 < heap.length && heap[maxChild + 1] > heap[maxChild]) {
        maxChild++;
      }
      if (heap[index] < heap[maxChild]) {
        [heap[index], heap[maxChild]] = [heap[maxChild], heap[index]];
        index = maxChild;
      } else {
        break;
      }
    }
  }
};
```

### Go

> 源码：[1675 Minimize Deviation in Array.go](./1675%20Minimize%20Deviation%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimize-deviation-in-array/description/

func minimumDeviation(nums []int) int {
	q := hp{}
	mi := math.MaxInt32
	for _, v := range nums {
		if v%2 == 1 {
			v <<= 1
		}
		heap.Push(&q, v)
		mi = min(mi, v)
	}
	ans := q.IntSlice[0] - mi
	for q.IntSlice[0]%2 == 0 {
		x := heap.Pop(&q).(int) >> 1
		heap.Push(&q, x)
		mi = min(mi, x)
		ans = min(ans, q.IntSlice[0]-mi)
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h *hp) Push(v any) { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
func (h *hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
```

### Rust

> 源码：[1675 Minimize Deviation in Array.rs](./1675%20Minimize%20Deviation%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-deviation-in-array/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn minimum_deviation(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        let mut min = i32::MAX;

        for num in &mut nums {
            *num <<= *num & 1;
            min = min.min(*num);
        }

        let mut queue = BinaryHeap::from(nums);
        let mut result = i32::MAX;

        while let Some(mut top) = queue.peek_mut() {
            let top_value = *top;

            result = result.min(top_value - min);

            if top_value & 1 == 0 {
                let top_ref = &mut *top;

                *top_ref /= 2;

                min = min.min(*top_ref);
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1675](https://leetcode.cn/problems/minimize-deviation-in-array/description/) · [LeetCode #1675](https://leetcode.com/problems/minimize-deviation-in-array/description/)。
