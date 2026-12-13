# [2402. 会议室 III (Meeting Rooms III)](https://leetcode.cn/problems/meeting-rooms-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/meeting-rooms-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/meeting-rooms-iii/description/) | 源码：[JavaScript](./2402%20Meeting%20Rooms%20III.js) · [Go](./2402%20Meeting%20Rooms%20III.go) · [Rust](./2402%20Meeting%20Rooms%20III.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，共有编号从 <code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个会议室。</p>

<p>给你一个二维整数数组 <code>meetings</code> ，其中 <code>meetings[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示一场会议将会在 <strong>半闭</strong> 时间区间 <code>[start<sub>i</sub>, end<sub>i</sub>)</code> 举办。所有 <code>start<sub>i</sub></code> 的值 <strong>互不相同</strong> 。</p>

<p>会议将会按以下方式分配给会议室：</p>

<ol>
	<li>每场会议都会在未占用且编号 <strong>最小</strong> 的会议室举办。</li>
	<li>如果没有可用的会议室，会议将会延期，直到存在空闲的会议室。延期会议的持续时间和原会议持续时间 <strong>相同</strong> 。</li>
	<li>当会议室处于未占用状态时，将会优先提供给原 <strong>开始</strong> 时间更早的会议。</li>
</ol>

<p>返回举办最多次会议的房间 <strong>编号</strong> 。如果存在多个房间满足此条件，则返回编号 <strong>最小</strong> 的房间。</p>

<p><strong>半闭区间 </strong><code>[a, b)</code> 是 <code>a</code> 和 <code>b</code> 之间的区间，<strong>包括</strong> <code>a</code> 但<strong> 不包括</strong> <code>b</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 2, meetings = [[0,10],[1,5],[2,7],[3,4]]
<strong>输出：</strong>0
<strong>解释：</strong>
- 在时间 0 ，两个会议室都未占用，第一场会议在会议室 0 举办。
- 在时间 1 ，只有会议室 1 未占用，第二场会议在会议室 1 举办。
- 在时间 2 ，两个会议室都被占用，第三场会议延期举办。
- 在时间 3 ，两个会议室都被占用，第四场会议延期举办。
- 在时间 5 ，会议室 1 的会议结束。第三场会议在会议室 1 举办，时间周期为 [5,10) 。
- 在时间 10 ，两个会议室的会议都结束。第四场会议在会议室 0 举办，时间周期为 [10,11) 。
会议室 0 和会议室 1 都举办了 2 场会议，所以返回 0 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 3, meetings = [[1,20],[2,10],[3,5],[4,9],[6,8]]
<strong>输出：</strong>1
<strong>解释：</strong>
- 在时间 1 ，所有三个会议室都未占用，第一场会议在会议室 0 举办。
- 在时间 2 ，会议室 1 和 2 未占用，第二场会议在会议室 1 举办。
- 在时间 3 ，只有会议室 2 未占用，第三场会议在会议室 2 举办。
- 在时间 4 ，所有三个会议室都被占用，第四场会议延期举办。 
- 在时间 5 ，会议室 2 的会议结束。第四场会议在会议室 2 举办，时间周期为 [5,10) 。
- 在时间 6 ，所有三个会议室都被占用，第五场会议延期举办。 
- 在时间 10 ，会议室 1 和 2 的会议结束。第五场会议在会议室 1 举办，时间周期为 [10,12) 。 
会议室 1 和会议室 2 都举办了 2 场会议，所以返回 1 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= meetings.length &lt;= 10<sup>5</sup></code></li>
	<li><code>meetings[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub> &lt; end<sub>i</sub> &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>start<sub>i</sub></code> 的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> $n \le 100$、 $m \le 10^5$，若每次为会议线性扫描全部会议室找最早空闲者，时间为 $O(mn)$，在上限附近偏紧。会议开始时间互不相同，必须按时间顺序分配。
>
> 空闲会议室只需按编号取最小者，占用中的会议室则按结束时间出队。用两个堆分别维护这两类：会议按开始时间排序后，先把已结束的房间归还空闲堆；有空闲则取编号最小者，否则取出最早结束的那间并顺延时长。顺延后的结束时刻等于上一场结束时刻加上会议时长，连续占用可以超过 $2^{31}$，因此该时刻用 $64$ 位整数。

我们定义两个优先队列，分别表示空闲会议室、使用中的会议室。其中：空闲会议室 $\textit{idle}$ 依据**下标**排序；而使用中的会议室 $\textit{busy}$ 依据**结束时间、下标**排序。

先对会议按照开始时间排序，然后遍历会议，对于每个会议：

- 若有使用中的会议室小于当前等于会议的开始时间，将其加入到空闲会议室队列 $\textit{idle}$ 中；
- 若当前有空闲会议室，那么在空闲队列 $\textit{idle}$ 中取出权重最小的会议室，将其加入使用中的队列 $\textit{busy}$ 中；
- 若当前没有空闲会议室，那么在使用队列 $\textit{busy}$ 中找出最早结束时间且下标最小的会议室，重新加入使用中的队列 $\textit{busy}$ 中。

时间复杂度 $O(m (\log m + \log n))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为会议室数量和会议数量。

相似题目：

- [1882. 使用服务器处理任务](https://github.com/doocs/leetcode/blob/main/solution/1800-1899/1882.Process%20Tasks%20Using%20Servers/README.md)

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap)

> **Thinking**
>
> With $n\le 100$ and $m\le 10^5$, scanning every room for each meeting is $O(mn)$ and tight. Start times are distinct, so meetings must be assigned in time order.
>
> Idle rooms are chosen by the smallest index; busy rooms leave by earliest end time. Two heaps maintain these sets. After sorting meetings by start, return finished rooms to the idle heap; take the smallest idle index if any, otherwise delay the earliest-ending room by the meeting length. A delayed end time is the previous end plus the duration, and a long chain exceeds $2^{31}$, so that timestamp is 64-bit.

We define two priority queues to represent idle meeting rooms and busy meeting rooms respectively. The idle meeting rooms $\textit{idle}$ are sorted by **index**; the busy meeting rooms $\textit{busy}$ are sorted by **end time and index**.

First, sort the meetings by start time, then iterate through the meetings. For each meeting:

- If there are busy meeting rooms with end time less than or equal to the current meeting's start time, add them to the idle meeting rooms queue $\textit{idle}$;
- If there are idle meeting rooms available, take the room with the smallest index from the idle queue $\textit{idle}$ and add it to the busy queue $\textit{busy}$;
- If there are no idle meeting rooms, find the room with the earliest end time and smallest index from the busy queue $\textit{busy}$, and add it back to the busy queue $\textit{busy}$.

The time complexity is $O(m (\log m + \log n))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of meeting rooms and meetings respectively.

Similar problems:

- [1882. Process Tasks Using Servers](https://github.com/doocs/leetcode/blob/main/solution/1800-1899/1882.Process%20Tasks%20Using%20Servers/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入会议室数 n 与 meetings"]) --> A["会议按开始时间升序，空闲室小根堆放入 0..n-1"]
    A --> B["遍历会议 [start, end]，将结束时刻 ≤ start 的占用室归还空闲堆"]
    B --> C{"空闲堆是否非空?"}
    C -->|"是"| D["弹出编号最小空闲室，结束时刻设为 end"]
    C -->|"否"| E["弹出最早结束占用室，结束时刻顺延 end - start"]
    D --> F["压入占用堆并累加该室使用次数"]
    E --> F
    F --> Z(["返回使用次数最多且编号最小的会议室"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2402 Meeting Rooms III.js](./2402%20Meeting%20Rooms%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/meeting-rooms-iii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} meetings
 * @return {number}
 */
var mostBooked = function(n, meetings) {
  meetings.sort((a, b) => a[0] - b[0]);

  const roomCount = new Array(n).fill(0);
  const availableRooms = [];
  const occupiedRooms = [];
  for (let i = 0; i < n; i++) {
    availableRooms.push(i);
  }

  for (const [start, end] of meetings) {
    while (occupiedRooms.length > 0 && occupiedRooms[0][0] <= start) {
      const [endTime, roomNumber] = occupiedRooms.shift();
      availableRooms.push(roomNumber);
      availableRooms.sort((a, b) => a - b);
    }

    let assignedRoom;
    let meetingEnd;

    if (availableRooms.length > 0) {
      assignedRoom = availableRooms.shift();
      meetingEnd = end;
    } else {
      const [earliestEndTime, roomNumber] = occupiedRooms.shift();
      assignedRoom = roomNumber;
      meetingEnd = earliestEndTime + (end - start);
    }

    roomCount[assignedRoom]++;
    occupiedRooms.push([meetingEnd, assignedRoom]);
    occupiedRooms.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
  }

  const maxMeetings = Math.max(...roomCount);
  return roomCount.indexOf(maxMeetings);
};
```

### Go

> 源码：[2402 Meeting Rooms III.go](./2402%20Meeting%20Rooms%20III.go)

```go
// @desc see:https://leetcode.com/problems/meeting-rooms-iii/description/

func mostBooked(n int, meetings [][]int) int {
	sort.Slice(meetings, func(i, j int) bool { return meetings[i][0] < meetings[j][0] })
	idle := hp{make([]int, n)}
	for i := 0; i < n; i++ {
		idle.IntSlice[i] = i
	}
	busy := hp2{}
	cnt := make([]int, n)
	for _, v := range meetings {
		s, e := v[0], v[1]
		for len(busy) > 0 && busy[0].end <= s {
			heap.Push(&idle, heap.Pop(&busy).(pair).i)
		}
		var i int
		if idle.Len() > 0 {
			i = heap.Pop(&idle).(int)
			heap.Push(&busy, pair{e, i})
		} else {
			x := heap.Pop(&busy).(pair)
			i = x.i
			heap.Push(&busy, pair{x.end + e - s, i})
		}
		cnt[i]++
	}
	ans := 0
	for i, v := range cnt {
		if cnt[ans] < v {
			ans = i
		}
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

type pair struct{ end, i int }
type hp2 []pair

func (h hp2) Len() int { return len(h) }
func (h hp2) Less(i, j int) bool {
	a, b := h[i], h[j]
	return a.end < b.end || a.end == b.end && a.i < b.i
}
func (h hp2) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp2) Push(v any)   { *h = append(*h, v.(pair)) }
func (h *hp2) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2402 Meeting Rooms III.rs](./2402%20Meeting%20Rooms%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/meeting-rooms-iii/description/

use std::cmp::Reverse;
use std::collections::binary_heap::PeekMut;
use std::collections::{BinaryHeap, VecDeque};

impl Solution {
    pub fn most_booked(n: i32, meetings: Vec<Vec<i32>>) -> i32 {
        let n = n.cast_unsigned();

        let mut meetings = meetings
            .into_iter()
            .map(|meeting| {
                let [start, end] = meeting.try_into().ok().unwrap();

                (start.cast_unsigned(), end.cast_unsigned())
            })
            .collect::<Vec<_>>();

        meetings.sort_unstable_by_key(|&(start, _)| start);

        let mut deallocate_queue = BinaryHeap::<Reverse<(u32, u8)>>::new();
        let mut allocate_queue = VecDeque::new();
        let usage = &mut [0_u32; 100][..n as usize];
        let mut free_rooms = (0..n as u8).map(Reverse).collect::<BinaryHeap<_>>();

        for (start, end) in meetings {
            while let Some(mut top) = deallocate_queue.peek_mut() {
                let Reverse((time, room)) = *top;

                if time <= start {
                    if let Some(allocate_request) = allocate_queue.pop_front() {
                        usage[usize::from(room)] += 1;
                        top.0.0 += allocate_request;
                    } else {
                        PeekMut::pop(top);
                        free_rooms.push(Reverse(room));
                    }
                } else {
                    break;
                }
            }

            if let Some(Reverse(free_room)) = free_rooms.pop() {
                usage[usize::from(free_room)] += 1;

                deallocate_queue.push(Reverse((end, free_room)));
            } else {
                allocate_queue.push_back(end - start);
            }
        }

        while let Some(allocate_request) = allocate_queue.pop_front() {
            let top = &mut *deallocate_queue.peek_mut().unwrap();

            usage[usize::from(top.0.1)] += 1;
            top.0.0 += allocate_request;
        }

        let mut max_room = 0;
        let mut max_room_count = 0;

        (0..).zip(usage).for_each(|(room, &mut count)| {
            if count > max_room_count {
                max_room_count = count;
                max_room = room;
            }
        });

        max_room
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2402](https://leetcode.cn/problems/meeting-rooms-iii/description/) · [LeetCode #2402](https://leetcode.com/problems/meeting-rooms-iii/description/)。
