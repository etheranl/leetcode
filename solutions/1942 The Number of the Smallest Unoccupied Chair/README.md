# [1942. 最小未被占据椅子的编号 (The Number of the Smallest Unoccupied Chair)](https://leetcode.cn/problems/the-number-of-the-smallest-unoccupied-chair/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-the-smallest-unoccupied-chair/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/) | 源码：[JavaScript](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.js) · [Go](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.go) · [Rust](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.rs)

## 题目描述

<p>有 <code>n</code> 个朋友在举办一个派对，这些朋友从 <code>0</code> 到 <code>n - 1</code> 编号。派对里有 <strong>无数</strong> 张椅子，编号为 <code>0</code> 到 <code>infinity</code> 。当一个朋友到达派对时，他会占据 <strong>编号最小</strong> 且未被占据的椅子。</p>

<ul>
	<li>比方说，当一个朋友到达时，如果椅子 <code>0</code> ，<code>1</code> 和 <code>5</code> 被占据了，那么他会占据 <code>2</code> 号椅子。</li>
</ul>

<p>当一个朋友离开派对时，他的椅子会立刻变成未占据状态。如果同一时刻有另一个朋友到达，可以立即占据这张椅子。</p>

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>times</code> ，其中 <code>times[i] = [arrival<sub>i</sub>, leaving<sub>i</sub>]</code> 表示第 <code>i</code> 个朋友到达和离开的时刻，同时给你一个整数 <code>targetFriend</code> 。所有到达时间 <strong>互不相同</strong> 。</p>

<p>请你返回编号为 <code>targetFriend</code> 的朋友占据的 <strong>椅子编号</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>times = [[1,4],[2,3],[4,6]], targetFriend = 1
<b>输出：</b>1
<b>解释：</b>
- 朋友 0 时刻 1 到达，占据椅子 0 。
- 朋友 1 时刻 2 到达，占据椅子 1 。
- 朋友 1 时刻 3 离开，椅子 1 变成未占据。
- 朋友 0 时刻 4 离开，椅子 0 变成未占据。
- 朋友 2 时刻 4 到达，占据椅子 0 。
朋友 1 占据椅子 1 ，所以返回 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>times = [[3,10],[1,5],[2,6]], targetFriend = 0
<b>输出：</b>2
<b>解释：</b>
- 朋友 1 时刻 1 到达，占据椅子 0 。
- 朋友 2 时刻 2 到达，占据椅子 1 。
- 朋友 0 时刻 3 到达，占据椅子 2 。
- 朋友 1 时刻 5 离开，椅子 0 变成未占据。
- 朋友 2 时刻 6 离开，椅子 1 变成未占据。
- 朋友 0 时刻 10 离开，椅子 2 变成未占据。
朋友 0 占据椅子 2 ，所以返回 2 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == times.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>times[i].length == 2</code></li>
	<li><code>1 &lt;= arrival<sub>i</sub> &lt; leaving<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= targetFriend &lt;= n - 1</code></li>
	<li>每个 <code>arrival<sub>i</sub></code> 时刻 <strong>互不相同</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 按到达顺序分配当前最小空椅，离开后椅子归还。若每次扫描全部椅子， $n\log n$ 之外还要线性找空位，常数偏大。
>
> 空闲椅号与「离开时间、椅号」分别用小根堆维护。处理到达时先弹出所有已离开者归还椅号，再取堆顶空椅。
>
> 目标朋友取到椅号即可停止。排序加堆操作为 $O(n \log n)$。

我们首先将每个朋友的到达时间、离开时间和编号组成一个三元组，然后按到达时间排序。

我们使用一个小根堆 $\textit{idle}$ 来存储当前空闲的椅子编号，初始时，我们将 $0, 1, \ldots, n-1$ 加入 $\textit{idle}$ 中。使用一个小根堆 $\textit{busy}$ 存储二元组 $(\textit{leaving}, \textit{chair})$，其中 $\textit{leaving}$ 表示离开时间，而 $\textit{chair}$ 表示椅子编号。

遍历每个朋友的到达时间、离开时间和编号，对于每个朋友，我们首先将所有离开时间小于等于当前朋友到达时间的朋友从 $\textit{busy}$ 中弹出，将他们占据的椅子编号加入 $\textit{idle}$ 中。然后我们从 $\textit{idle}$ 中弹出一个椅子编号，将其分配给当前朋友，将 $(\textit{leaving}, \textit{chair})$ 加入 $\textit{busy}$ 中。如果当前朋友的编号等于 $\textit{targetFriend}$，我们返回当前分配的椅子编号。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为朋友的个数。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap)

> **Thinking**
>
> Friends take the smallest idle chair on arrival and release it on leaving. Scanning all chairs each time adds a linear factor.
>
> A min-heap of idle indices and a min-heap of $(\textit{leaving},\textit{chair})$ handle reuse. On arrival we free every expired chair, then pop the smallest idle index.
>
> We stop when the target friend is seated. Sorting plus heaps is $O(n \log n)$.

First, we create a tuple for each friend consisting of their arrival time, leaving time, and index, then sort these tuples by arrival time.

We use a min-heap $\textit{idle}$ to store the currently available chair numbers. Initially, we add $0, 1, \ldots, n-1$ to $\textit{idle}$. We also use a min-heap $\textit{busy}$ to store tuples $(\textit{leaving}, \textit{chair})$, where $\textit{leaving}$ represents the leaving time and $\textit{chair}$ represents the chair number.

We iterate through each friend's arrival time, leaving time, and index. For each friend, we first remove all friends from $\textit{busy}$ whose leaving time is less than or equal to the current friend's arrival time, and add their chair numbers back to $\textit{idle}$. Then we pop a chair number from $\textit{idle}$, assign it to the current friend, and add $(\textit{leaving}, \textit{chair})$ to $\textit{busy}$. If the current friend's index is equal to $\textit{targetFriend}$, we return the assigned chair number.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of friends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入时刻表 times 与 targetFriend"]) --> A["拆分为到达与离开事件并按时间排序(同刻先离后到)"]
    A --> B["初始化空闲椅子编号小根堆 idle，记录每位朋友所坐椅号"]
    B --> C["顺序处理事件"]
    C --> D{"当前为离开事件?"}
    D -->|"是"| E["将朋友归还的椅号压回小根堆 idle"]
    D -->|"否"| F["从 idle 弹出最小空椅(无则取新编号)，若为 targetFriend 返回"]
    E --> C
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1942 The Number of the Smallest Unoccupied Chair.js](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/
 */

/**
 * @param {number[][]} times
 * @param {number} targetFriend
 * @return {number}
 */
var smallestChair = function(times, targetFriend) {
  const events = [];

  for (let i = 0; i < times.length; i++) {
    events.push([times[i][0], 'arrive', i]);
    events.push([times[i][1], 'leave', i]);
  }

  events.sort((a, b) => a[0] - b[0] || (a[1] === 'leave' ? -1 : 1));

  const availableChairs = [];
  const occupiedChairs = new Map();
  let nextChair = 0;

  for (const [time, eventType, friendId] of events) {
    if (eventType === 'leave') {
      const chairNumber = occupiedChairs.get(friendId);
      occupiedChairs.delete(friendId);
      availableChairs.push(chairNumber);
      availableChairs.sort((a, b) => a - b);
    } else {
      let assignedChair;
      if (availableChairs.length > 0) {
        assignedChair = availableChairs.shift();
      } else {
        assignedChair = nextChair++;
      }

      occupiedChairs.set(friendId, assignedChair);

      if (friendId === targetFriend) {
        return assignedChair;
      }
    }
  }
};
```

### Go

> 源码：[1942 The Number of the Smallest Unoccupied Chair.go](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/

func smallestChair(times [][]int, targetFriend int) int {
	idle := hp{}
	busy := hp2{}
	for i := range times {
		times[i] = append(times[i], i)
		heap.Push(&idle, i)
	}
	sort.Slice(times, func(i, j int) bool { return times[i][0] < times[j][0] })
	for _, e := range times {
		arrival, leaving, i := e[0], e[1], e[2]
		for len(busy) > 0 && busy[0].t <= arrival {
			heap.Push(&idle, heap.Pop(&busy).(pair).i)
		}
		j := heap.Pop(&idle).(int)
		if i == targetFriend {
			return j
		}
		heap.Push(&busy, pair{leaving, j})
	}
	return -1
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

type pair struct{ t, i int }
type hp2 []pair

func (h hp2) Len() int           { return len(h) }
func (h hp2) Less(i, j int) bool { return h[i].t < h[j].t || (h[i].t == h[j].t && h[i].i < h[j].i) }
func (h hp2) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp2) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp2) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1942 The Number of the Smallest Unoccupied Chair.rs](./1942%20The%20Number%20of%20the%20Smallest%20Unoccupied%20Chair.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/

use std::cmp::{Ordering, Reverse};
use std::collections::BinaryHeap;
use std::mem;

struct Item {
    leaving: u32,
    chair: u32,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.leaving.cmp(&self.leaving)
    }
}

struct Allocator {
    occupied: BinaryHeap<Item>,
    idle: BinaryHeap<Reverse<u32>>,
    prev_idle: u32,
}

impl Allocator {
    fn allocate(&mut self, arrival: u32) -> u32 {
        while let Some(&Item { leaving, chair }) = self.occupied.peek() {
            if leaving <= arrival {
                self.occupied.pop();

                if chair == self.prev_idle {
                    self.prev_idle = self.prev_idle.wrapping_sub(1);
                } else {
                    self.idle.push(Reverse(chair));
                }
            } else {
                break;
            }
        }

        if let Some(Reverse(chair)) = self.idle.pop() {
            chair
        } else {
            self.prev_idle = self.prev_idle.wrapping_add(1);

            self.prev_idle
        }
    }
}

impl Default for Allocator {
    fn default() -> Self {
        Self {
            occupied: BinaryHeap::new(),
            idle: BinaryHeap::new(),
            prev_idle: u32::MAX,
        }
    }
}

impl Solution {
    fn partition<T>(values: &mut [T], mut f: impl FnMut(&T) -> bool) -> usize {
        let mut result = 0;
        let mut iter = values.iter_mut();

        'outer: while let Some(left) = iter.next() {
            if !f(left) {
                loop {
                    if let Some(right) = iter.next_back() {
                        if f(right) {
                            mem::swap(left, right);

                            break;
                        }
                    } else {
                        break 'outer;
                    }
                }
            }

            result += 1;
        }

        result
    }

    pub fn smallest_chair(times: Vec<Vec<i32>>, target_friend: i32) -> i32 {
        let mut times = times
            .into_iter()
            .map(|time| {
                let [arrival, leaving] = time.try_into().ok().unwrap();

                (arrival.cast_unsigned(), leaving.cast_unsigned())
            })
            .collect::<Box<_>>();

        let target_friend = target_friend.cast_unsigned() as usize;
        let target_arrival = times[target_friend].0;
        let split = Self::partition(&mut times, |&(arrival_time, _)| arrival_time < target_arrival);
        let times = &mut times[..split];

        times.sort_unstable_by_key(|&(arrival_time, _)| arrival_time);

        let mut allocator = Allocator::default();

        for &(arrival, leaving) in &*times {
            let chair = allocator.allocate(arrival);

            allocator.occupied.push(Item { leaving, chair });
        }

        allocator.allocate(target_arrival) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1942](https://leetcode.cn/problems/the-number-of-the-smallest-unoccupied-chair/description/) · [LeetCode #1942](https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/)。
