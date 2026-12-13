# [480. 滑动窗口中位数 (Sliding Window Median)](https://leetcode.cn/problems/sliding-window-median/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`树堆`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/sliding-window-median/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sliding-window-median/description/) | 源码：[JavaScript](./480%20Sliding%20Window%20Median.js) · [Go](./480%20Sliding%20Window%20Median.go) · [Rust](./480%20Sliding%20Window%20Median.rs)

## 题目描述

<p>中位数是有序序列最中间的那个数。如果序列的长度是偶数，则没有最中间的数；此时中位数是最中间的两个数的平均数。</p>

<p>例如：</p>

<ul>
	<li><code>[2,3,4]</code>，中位数是 <code>3</code></li>
	<li><code>[2,3]</code>，中位数是 <code>(2 + 3) / 2 = 2.5</code></li>
</ul>

<p>给你一个数组 <em>nums</em>，有一个长度为 <em>k</em> 的窗口从最左端滑动到最右端。窗口中有 <em>k</em> 个数，每次窗口向右移动 <em>1</em> 位。你的任务是找出每次窗口移动后得到的新窗口中元素的中位数，并输出由它们组成的数组。</p>

<p> </p>

<p><strong>示例：</strong></p>

<p>给出 <em>nums</em> = <code>[1,3,-1,-3,5,3,6,7]</code>，以及 <em>k</em> = 3。</p>

<pre>
窗口位置                      中位数
---------------               -----
[1  3  -1] -3  5  3  6  7       1
 1 [3  -1  -3] 5  3  6  7      -1
 1  3 [-1  -3  5] 3  6  7      -1
 1  3  -1 [-3  5  3] 6  7       3
 1  3  -1  -3 [5  3  6] 7       5
 1  3  -1  -3  5 [3  6  7]      6
</pre>

<p> 因此，返回该滑动窗口的中位数数组 <code>[1,-1,-1,3,5,6]</code>。</p>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>你可以假设 <code>k</code> 始终有效，即：<code>k</code> 始终小于等于输入的非空数组的元素个数。</li>
	<li>与真实值误差在 <code>10 ^ -5</code> 以内的答案将被视作正确答案。</li>
</ul>

## 解题思路（中文）

### 方法一：双优先队列（大小根堆） + 延迟删除

> **思考**
>
> 滑动窗口中位数。每次排序窗口是 $O(nk \log k)$。堆可以维护中位数，但堆不能任意删除离开窗口的元素。
>
> 对顶堆：大根堆存较小一半，小根堆存较大一半，另用哈希表延迟删除。加入、弹出后只在堆顶清理过期值，再平衡两边的有效大小。
>
> 延迟删除把「任意删」变成堆顶弹出；有效大小用计数维护，堆顶始终是当前中位数的候选。

我们可以使用两个优先队列（大小根堆）维护当前窗口中的元素，其中一个优先队列存储当前窗口中较小的一半元素，另一个优先队列存储当前窗口中较大的一半元素。这样，当前窗口的中位数就是两个优先队列的堆顶元素的平均值或其中的一个。

我们设计一个类 $\textit{MedianFinder}$，用于维护当前窗口中的元素。该类包含以下方法：

- `add_num(num)`：将 $\textit{num}$ 加入当前窗口中。
- `find_median()`：返回当前窗口中元素的中位数。
- `remove_num(num)`：将 $\textit{num}$ 从当前窗口中移除。
- `prune(pq)`：如果堆顶元素在延迟删除字典 $\textit{delayed}$ 中，则将其从堆顶弹出，并从该元素的延迟删除次数中减一。如果该元素的延迟删除次数为零，则将其从延迟删除字典中删除。
- `rebalance()`：如果较小的一半元素的数量比较大的一半元素的数量多 $2$ 个，则将较大的一半元素的堆顶元素加入较小的一半元素中；如果较小的一半元素的数量比较大的一半元素的数量少，则将较大的一半元素的堆顶元素加入较小的一半元素中。

在 `add_num(num)` 方法中，我们先考虑将 $\textit{num}$ 加入较小的一半元素中，如果 $\textit{num}$ 大于较大的一半元素的堆顶元素，则将 $\textit{num}$ 加入较大的一半元素中。然后我们调用 `rebalance()` 方法，使得两个优先队列的大小之差不超过 $1$。

在 `remove_num(num)` 方法中，我们将 $\textit{num}$ 的延迟删除次数加一。然后我们将 $\textit{num}$ 与较小的一半元素的堆顶元素进行比较，如果 $\textit{num}$ 小于等于较小的一半元素的堆顶元素，则更新较小的一半元素的大小，并且调用 `prune()` 方法，使得较小的一半元素的堆顶元素不在延迟删除字典中。否则，我们更新较大的一半元素的大小，并且调用 `prune()` 方法，使得较大的一半元素的堆顶元素不在延迟删除字典中。

在 `find_median()` 方法中，如果当前窗口的大小为奇数，则返回较小的一半元素的堆顶元素；否则，返回较小的一半元素的堆顶元素与较大的一半元素的堆顶元素的平均值。

在 `prune(pq)` 方法中，如果堆顶元素在延迟删除字典中，则将其从堆顶弹出，并从该元素的延迟删除次数中减一。如果该元素的延迟删除次数为零，则将其从延迟删除字典中删除。

在 `rebalance()` 方法中，如果较小的一半元素的数量比较大的一半元素的数量多 $2$ 个，则将较大的一半元素的堆顶元素加入较小的一半元素中；如果较小的一半元素的数量比较大的一半元素的数量少，则将较大的一半元素的堆顶元素加入较小的一半元素中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dual Priority Queues (Min-Heap and Max-Heap) + Lazy Deletion

> **Thinking**
>
> Median of every window. Sorting each window is $O(nk \log k)$. Heaps give the median but cannot delete an arbitrary outgoing value.
>
> Two heaps: a max-heap for the lower half, a min-heap for the upper half, plus a lazy-deletion map. After insert or erase, only expired heap tops are popped, then the live sizes are rebalanced.
>
> Lazy deletion turns an arbitrary erase into a top pop; live sizes are counted separately so the tops remain the median candidates.

We can use two priority queues (min-heap and max-heap) to maintain the elements in the current window. One priority queue stores the smaller half of the elements, and the other priority queue stores the larger half of the elements. This way, the median of the current window is either the average of the top elements of the two heaps or one of the top elements.

We design a class $\textit{MedianFinder}$ to maintain the elements in the current window. This class includes the following methods:

- `add_num(num)`: Adds $\textit{num}$ to the current window.
- `find_median()`: Returns the median of the elements in the current window.
- `remove_num(num)`: Removes $\textit{num}$ from the current window.
- `prune(pq)`: If the top element of the heap is in the lazy deletion dictionary $\textit{delayed}$, it pops the top element from the heap and decrements its lazy deletion count. If the lazy deletion count of the element becomes zero, it removes the element from the lazy deletion dictionary.
- `rebalance()`: If the number of elements in the smaller half exceeds the number of elements in the larger half by $2$, it moves the top element of the larger half to the smaller half. If the number of elements in the smaller half is less than the number of elements in the larger half, it moves the top element of the larger half to the smaller half.

In the `add_num(num)` method, we first consider adding $\textit{num}$ to the smaller half. If $\textit{num}$ is greater than the top element of the larger half, we add $\textit{num}$ to the larger half. Then we call the `rebalance()` method to ensure that the size difference between the two priority queues does not exceed $1$.

In the `remove_num(num)` method, we increment the lazy deletion count of $\textit{num}$. Then we compare $\textit{num}$ with the top element of the smaller half. If $\textit{num}$ is less than or equal to the top element of the smaller half, we update the size of the smaller half and call the `prune()` method to ensure that the top element of the smaller half is not in the lazy deletion dictionary. Otherwise, we update the size of the larger half and call the `prune()` method to ensure that the top element of the larger half is not in the lazy deletion dictionary.

In the `find_median()` method, if the current window size is odd, we return the top element of the smaller half; otherwise, we return the average of the top elements of the smaller half and the larger half.

In the `prune(pq)` method, if the top element of the heap is in the lazy deletion dictionary, it pops the top element from the heap and decrements its lazy deletion count. If the lazy deletion count of the element becomes zero, it removes the element from the lazy deletion dictionary.

In the `rebalance()` method, if the number of elements in the smaller half exceeds the number of elements in the larger half by $2$, it moves the top element of the larger half to the smaller half. If the number of elements in the smaller half is less than the number of elements in the larger half, it moves the top element of the larger half to the smaller half.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口大小 k"]) --> A["维护大根堆 small 小根堆 large 与延迟删除表 delayed"]
    A --> B["写入前 k 个元素并平衡两堆大小记录首个中位数"]
    B --> C["窗口右移: 新元素入对应堆并记录滑出元素到 delayed"]
    C --> D["按净数量失衡情况在两堆顶间转移元素"]
    D --> E["清理两堆堆顶所有处于 delayed 中的过期元素"]
    E --> F["由堆顶计算当前窗口中位数并加入结果"]
    F -->|"未到末尾"| C
    F -->|"遍历结束"| Z(["返回中位数序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[480 Sliding Window Median.js](./480%20Sliding%20Window%20Median.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sliding-window-median/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var medianSlidingWindow = function (nums, k) {
  const small = new Heap((a, b) => b - a), large = new Heap((a, b) => a - b);
  const delayed = new Map(), result = [];
  let smallSize = 0, largeSize = 0;
  const prune = (heap) => {
    while (heap.size) {
      const top = heap.peek(), count = delayed.get(top);
      if (!count) break;
      delayed.set(top, count - 1);
      heap.pop();
    }
  };
  const balance = () => {
    if (smallSize > largeSize + 1) {
      large.push(small.pop());
      smallSize--;
      largeSize++;
      prune(small);
    } else if (smallSize < largeSize) {
      small.push(large.pop());
      smallSize++;
      largeSize--;
      prune(large);
    }
  };
  for (let i = 0; i < nums.length; i++) {
    if (!small.size || nums[i] <= small.peek()) {
      small.push(nums[i]);
      smallSize++;
    } else {
      large.push(nums[i]);
      largeSize++;
    }
    balance();
    if (i >= k) {
      const out = nums[i - k];
      delayed.set(out, (delayed.get(out) || 0) + 1);
      if (out <= small.peek()) {
        smallSize--;
        if (out === small.peek()) prune(small);
      } else {
        largeSize--;
        if (out === large.peek()) prune(large);
      }
      balance();
    }
    if (i >= k - 1) result.push(k % 2 ? small.peek() : (small.peek() + large.peek()) / 2);
  }
  return result;
};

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
```

### Go

> 源码：[480 Sliding Window Median.go](./480%20Sliding%20Window%20Median.go)

```go
// @desc see:https://leetcode.com/problems/sliding-window-median/description/

type MedianFinder struct {
	small                hp
	large                hp
	delayed              map[int]int
	smallSize, largeSize int
	k                    int
}

func Constructor(k int) MedianFinder {
	return MedianFinder{hp{}, hp{}, map[int]int{}, 0, 0, k}
}

func (this *MedianFinder) AddNum(num int) {
	if this.small.Len() == 0 || num <= -this.small.IntSlice[0] {
		heap.Push(&this.small, -num)
		this.smallSize++
	} else {
		heap.Push(&this.large, num)
		this.largeSize++
	}
	this.rebalance()
}

func (this *MedianFinder) FindMedian() float64 {
	if this.k&1 == 1 {
		return float64(-this.small.IntSlice[0])
	}
	return float64(-this.small.IntSlice[0]+this.large.IntSlice[0]) / 2
}

func (this *MedianFinder) removeNum(num int) {
	this.delayed[num]++
	if num <= -this.small.IntSlice[0] {
		this.smallSize--
		if num == -this.small.IntSlice[0] {
			this.prune(&this.small)
		}
	} else {
		this.largeSize--
		if num == this.large.IntSlice[0] {
			this.prune(&this.large)
		}
	}
	this.rebalance()
}

func (this *MedianFinder) prune(pq *hp) {
	sign := 1
	if pq == &this.small {
		sign = -1
	}
	for pq.Len() > 0 && this.delayed[sign*pq.IntSlice[0]] > 0 {
		this.delayed[sign*pq.IntSlice[0]]--
		if this.delayed[sign*pq.IntSlice[0]] == 0 {
			delete(this.delayed, sign*pq.IntSlice[0])
		}
		heap.Pop(pq)
	}
}

func (this *MedianFinder) rebalance() {
	if this.smallSize > this.largeSize+1 {
		heap.Push(&this.large, -heap.Pop(&this.small).(int))
		this.smallSize--
		this.largeSize++
		this.prune(&this.small)
	} else if this.smallSize < this.largeSize {
		heap.Push(&this.small, -heap.Pop(&this.large).(int))
		this.smallSize++
		this.largeSize--
		this.prune(&this.large)
	}
}

func medianSlidingWindow(nums []int, k int) []float64 {
	finder := Constructor(k)
	for _, num := range nums[:k] {
		finder.AddNum(num)
	}
	ans := []float64{finder.FindMedian()}
	for i := k; i < len(nums); i++ {
		finder.AddNum(nums[i])
		finder.removeNum(nums[i-k])
		ans = append(ans, finder.FindMedian())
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

> 源码：[480 Sliding Window Median.rs](./480%20Sliding%20Window%20Median.rs)

```rust
// @desc see:https://leetcode.com/problems/sliding-window-median/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::collections::binary_heap::PeekMut;

struct Window(BinaryHeap<(i32, Reverse<usize>)>, BinaryHeap<Reverse<(i32, usize)>>);

impl Solution {
    fn build_window(nums: &[i32]) -> Window {
        let mut data = nums
            .iter()
            .enumerate()
            .map(|(i, &num)| (num, Reverse(i)))
            .collect::<Vec<_>>();

        data.sort_unstable();

        let right = data
            .drain(data.len() / 2..)
            .map(|(x, Reverse(i))| Reverse((x, i)))
            .collect::<BinaryHeap<_>>();

        Window(BinaryHeap::from(data), right)
    }

    fn helper(mut window: Window, nums: &[i32], mut get_median: impl FnMut(&Window) -> f64) -> Vec<f64> {
        let k = window.0.len() + window.1.len();
        let mut result = Vec::with_capacity(nums.len() - k + 1);

        result.push(get_median(&window));

        for (i, (&old, &new)) in nums.iter().zip(&nums[k..]).enumerate() {
            if new >= window.1.peek().unwrap().0.0 {
                window.1.push(Reverse((new, k + i)));

                if old <= window.1.peek().unwrap().0.0 {
                    let (x, i) = window.1.pop().unwrap().0;

                    window.0.push((x, Reverse(i)));
                }
            } else {
                window.0.push((new, Reverse(k + i)));

                if old >= window.1.peek().unwrap().0.0 {
                    let (x, Reverse(i)) = window.0.pop().unwrap();

                    window.1.push(Reverse((x, i)));
                }
            }

            while let Some(top) = window.0.peek_mut() {
                if top.1.0 <= i {
                    PeekMut::pop(top);
                } else {
                    break;
                }
            }

            while let Some(top) = window.1.peek_mut() {
                if top.0.1 <= i {
                    PeekMut::pop(top);
                } else {
                    break;
                }
            }

            result.push(get_median(&window));
        }

        result
    }

    pub fn median_sliding_window(nums: Vec<i32>, k: i32) -> Vec<f64> {
        let window = Self::build_window(&nums[..k as _]);

        if k % 2 == 0 {
            Self::helper(window, &nums, |window| {
                f64::midpoint(
                    f64::from(window.0.peek().unwrap().0),
                    f64::from(window.1.peek().unwrap().0.0),
                )
            })
        } else {
            Self::helper(window, &nums, |window| f64::from(window.1.peek().unwrap().0.0))
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #480](https://leetcode.cn/problems/sliding-window-median/description/) · [LeetCode #480](https://leetcode.com/problems/sliding-window-median/description/)。
