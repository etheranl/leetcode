# [1845. 座位预约管理系统 (Seat Reservation Manager)](https://leetcode.cn/problems/seat-reservation-manager/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/seat-reservation-manager/description/) · [LeetCode 英文题面](https://leetcode.com/problems/seat-reservation-manager/description/) | 源码：[JavaScript](./1845%20Seat%20Reservation%20Manager.js) · [Go](./1845%20Seat%20Reservation%20Manager.go) · [Rust](./1845%20Seat%20Reservation%20Manager.rs)

## 题目描述

<p>请你设计一个管理 <code>n</code> 个座位预约的系统，座位编号从 <code>1</code> 到 <code>n</code> 。</p>

<p>请你实现 <code>SeatManager</code> 类：</p>

<ul>
	<li><code>SeatManager(int n)</code> 初始化一个 <code>SeatManager</code> 对象，它管理从 <code>1</code> 到 <code>n</code> 编号的 <code>n</code> 个座位。所有座位初始都是可预约的。</li>
	<li><code>int reserve()</code> 返回可以预约座位的 <strong>最小编号</strong> ，此座位变为不可预约。</li>
	<li><code>void unreserve(int seatNumber)</code> 将给定编号 <code>seatNumber</code> 对应的座位变成可以预约。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>
["SeatManager", "reserve", "reserve", "unreserve", "reserve", "reserve", "reserve", "reserve", "unreserve"]
[[5], [], [], [2], [], [], [], [], [5]]
<strong>输出：</strong>
[null, 1, 2, null, 2, 3, 4, 5, null]

<strong>解释：</strong>
SeatManager seatManager = new SeatManager(5); // 初始化 SeatManager ，有 5 个座位。
seatManager.reserve();    // 所有座位都可以预约，所以返回最小编号的座位，也就是 1 。
seatManager.reserve();    // 可以预约的座位为 [2,3,4,5] ，返回最小编号的座位，也就是 2 。
seatManager.unreserve(2); // 将座位 2 变为可以预约，现在可预约的座位为 [2,3,4,5] 。
seatManager.reserve();    // 可以预约的座位为 [2,3,4,5] ，返回最小编号的座位，也就是 2 。
seatManager.reserve();    // 可以预约的座位为 [3,4,5] ，返回最小编号的座位，也就是 3 。
seatManager.reserve();    // 可以预约的座位为 [4,5] ，返回最小编号的座位，也就是 4 。
seatManager.reserve();    // 唯一可以预约的是座位 5 ，所以返回 5 。
seatManager.unreserve(5); // 将座位 5 变为可以预约，现在可预约的座位为 [5] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= seatNumber &lt;= n</code></li>
	<li>每一次对 <code>reserve</code> 的调用，题目保证至少存在一个可以预约的座位。</li>
	<li>每一次对 <code>unreserve</code> 的调用，题目保证 <code>seatNumber</code> 在调用函数前都是被预约状态。</li>
	<li>对 <code>reserve</code> 和 <code>unreserve</code> 的调用 <strong>总共</strong> 不超过 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 要反复取出当前最小的空闲座位，并支持归还。若每次在布尔数组上扫描最小空位，单次可达 $O(n)$，操作次数大时偏慢。
>
> 把全部空闲编号放进小根堆， $\textit{reserve}$ 弹出堆顶， $\textit{unreserve}$ 把编号推回。两端操作均为对数时间。

我们定义一个优先队列（小根堆） $q$，用于存储所有可预约的座位编号。初始时，我们将 $1$ 到 $n$ 的所有座位编号加入到 $q$ 中。

调用 $\textit{reserve}$ 方法时，我们从 $q$ 中弹出堆顶元素，即可预约的座位编号的最小值。

调用 $\textit{unreserve}$ 方法时，我们将座位编号加入到 $q$ 中。

时间复杂度方面，初始化的时间复杂度为 $O(n)$ 或 $O(n \log n)$， $\textit{reserve}$ 和 $\textit{unreserve}$ 方法的时间复杂度均为 $O(\log n)$。空间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap)

> **Thinking**
>
> We must always reserve the smallest free seat and later release seats. Scanning a boolean array for the minimum free index is $O(n)$ per call.
>
> Store free seat numbers in a min-heap: $\textit{reserve}$ pops the top, $\textit{unreserve}$ pushes the number back. Both updates are logarithmic.

We define a priority queue (min-heap) $q$ to store all the available seat numbers. Initially, we add all seat numbers from $1$ to $n$ into $q$.

When calling the $\textit{reserve}$ method, we pop the top element from $q$, which is the smallest available seat number.

When calling the $\textit{unreserve}$ method, we add the seat number back into $q$.

In terms of time complexity, the initialization time complexity is $O(n)$ or $O(n \log n)$, and the time complexity of the $\textit{reserve}$ and $\textit{unreserve}$ methods is both $O(\log n)$. The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化指针 next = 1 与已归还小根堆/集合"]) --> A{"调用操作?"}
    A -->|"reserve"| B{"存在已归还且小于 next 的座位?"}
    B -->|"是"| C(["弹出并返回最小归还座位"])
    B -->|"否"| D(["返回并递增 next"])
    A -->|"unreserve(seat)"| E["将归还座位号加入小根堆/集合"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1845 Seat Reservation Manager.js](./1845%20Seat%20Reservation%20Manager.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/seat-reservation-manager/description/
 */

/**
 * @param {number} n
 */
var SeatManager = function(n) {
  this.nextAvailable = 1;
  this.unreservedSeats = new Set();
};

/**
 * @return {number}
 */
SeatManager.prototype.reserve = function() {
  if (this.unreservedSeats.size > 0) {
    const minSeat = Math.min(...this.unreservedSeats);
    if (minSeat < this.nextAvailable) {
      this.unreservedSeats.delete(minSeat);
      return minSeat;
    }
  }
  return this.nextAvailable++;
};

/**
 * @param {number} seatNumber
 * @return {void}
 */
SeatManager.prototype.unreserve = function(seatNumber) {
  this.unreservedSeats.add(seatNumber);
};
```

### Go

> 源码：[1845 Seat Reservation Manager.go](./1845%20Seat%20Reservation%20Manager.go)

```go
// @desc see:https://leetcode.com/problems/seat-reservation-manager/description/

type SeatManager struct {
	q hp
}

func Constructor(n int) SeatManager {
	q := hp{}
	for i := 1; i <= n; i++ {
		heap.Push(&q, i)
	}
	return SeatManager{q}
}

func (this *SeatManager) Reserve() int {
	return heap.Pop(&this.q).(int)
}

func (this *SeatManager) Unreserve(seatNumber int) {
	heap.Push(&this.q, seatNumber)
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

/**
 * Your SeatManager object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Reserve();
 * obj.Unreserve(seatNumber);
 */
```

### Rust

> 源码：[1845 Seat Reservation Manager.rs](./1845%20Seat%20Reservation%20Manager.rs)

```rust
// @desc see:https://leetcode.com/problems/seat-reservation-manager/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub struct SeatManager {
    heap: BinaryHeap<Reverse<i32>>,
}

impl SeatManager {
    fn new(n: i32) -> Self {
        Self {
            heap: (1..=n).map(Reverse).collect(),
        }
    }

    fn reserve(&mut self) -> i32 {
        self.heap.pop().unwrap().0
    }

    fn unreserve(&mut self, seat_number: i32) {
        self.heap.push(Reverse(seat_number));
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1845](https://leetcode.cn/problems/seat-reservation-manager/description/) · [LeetCode #1845](https://leetcode.com/problems/seat-reservation-manager/description/)。
