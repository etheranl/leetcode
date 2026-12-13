# [2532. 过桥的时间 (Time to Cross a Bridge)](https://leetcode.cn/problems/time-to-cross-a-bridge/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/time-to-cross-a-bridge/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-to-cross-a-bridge/description/) | 源码：[JavaScript](./2532%20Time%20to%20Cross%20a%20Bridge.js) · [Go](./2532%20Time%20to%20Cross%20a%20Bridge.go) · [Rust](./2532%20Time%20to%20Cross%20a%20Bridge.rs)

## 题目描述

<p>共有 <code>k</code> 位工人计划将 <code>n</code> 个箱子从右侧的（旧）仓库移动到左侧的（新）仓库。给你两个整数 <code>n</code> 和 <code>k</code>，以及一个二维整数数组 <code>time</code> ，数组的大小为 <code>k x 4</code> ，其中 <code>time[i] = [right<sub>i</sub>, pick<sub>i</sub>, left<sub>i</sub>, put<sub>i</sub>]</code> 。</p>

<p>一条河将两座仓库分隔，只能通过一座桥通行。旧仓库位于河的右岸，新仓库在河的左岸。开始时，所有 <code>k</code> 位工人都在桥的左侧等待。为了移动这些箱子，第 <code>i</code> 位工人（下标从 <strong>0</strong> 开始）可以：</p>

<ul>
	<li>从左岸（新仓库）跨过桥到右岸（旧仓库），用时 <code>right<sub>i</sub></code> 分钟。</li>
	<li>从旧仓库选择一个箱子，并返回到桥边，用时 <code>pick<sub>i</sub></code> 分钟。不同工人可以同时搬起所选的箱子。</li>
	<li>从右岸（旧仓库）跨过桥到左岸（新仓库），用时 <code>left<sub>i</sub></code> 分钟。</li>
	<li>将箱子放入新仓库，并返回到桥边，用时 <code>put<sub>i</sub></code> 分钟。不同工人可以同时放下所选的箱子。</li>
</ul>

<p>如果满足下面任一条件，则认为工人 <code>i</code> 的 <strong>效率低于</strong> 工人 <code>j</code> ：</p>

<ul>
	<li><code>left<sub>i</sub> + right<sub>i</sub> &gt; left<sub>j</sub> + right<sub>j</sub></code></li>
	<li><code>left<sub>i</sub> + right<sub>i</sub> == left<sub>j</sub> + right<sub>j</sub></code> 且 <code>i &gt; j</code></li>
</ul>

<p>工人通过桥时需要遵循以下规则：</p>

<ul>
	<li>同时只能有一名工人过桥。</li>
	<li>当桥梁未被使用时，优先让右侧 <strong>效率最低</strong> 的工人（已经拿起盒子的工人）过桥。如果不是，优先让左侧 <strong>效率最低</strong> 的工人通过。</li>
	<li>如果左侧已经派出足够的工人来拾取所有剩余的箱子，则 <strong>不会</strong> 再从左侧派出工人。</li>
</ul>

<p><span class="text-only" data-eleid="8" style="white-space: pre;">请你返回最后一个箱子 </span><strong><span class="text-only" data-eleid="9" style="white-space: pre;">到达桥左侧</span></strong><span class="text-only" data-eleid="10" style="white-space: pre;"> 的时间。</span></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 1, k = 3, time = [[1,1,2,1],[1,1,3,1],[1,1,4,1]]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><b>解释：</b></p>

<pre>
从 0 到 1 分钟：工人 2 通过桥到达右侧。
从 1 到 2 分钟：工人 2 从右侧仓库拿起箱子。
从 2 到 6 分钟：工人 2 通过桥到达左侧。
从 6 到 7 分钟：工人 2 向左侧仓库放下箱子。
整个过程在 7 分钟后结束。我们返回 6 因为该问题要求的是最后一名工人到达桥梁左侧的时间。
</pre>
</div>

<p><strong class="example">示例&nbsp;2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, k = 2, time =</span> [[1,5,1,8],[10,10,10,10]]</p>

<p><b>输出：</b>37</p>

<p><strong>解释：</strong></p>

<pre>
<img src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2500-2599/2532.Time%20to%20Cross%20a%20Bridge/images/378539249-c6ce3c73-40e7-4670-a8b5-7ddb9abede11.png" style="width: 450px; height: 176px;" />
</pre>

<p>最后一个盒子在37秒时到达左侧。请注意，我们并 <strong>没有</strong> 放下最后一个箱子，因为那样会花费更多时间，而且它们已经和工人们一起在左边。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 10<sup>4</sup></code></li>
	<li><code>time.length == k</code></li>
	<li><code>time[i].length == 4</code></li>
	<li><code>1 &lt;= left<sub>i</sub>, pick<sub>i</sub>, right<sub>i</sub>, put<sub>i</sub> &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大小根堆） + 模拟

> **思考**
>
> 桥同时只能过一人，右岸等待优先，同岸则过桥时间之和更大者优先。箱子数为 $n$，工人状态随时间在两岸等待与装卸之间切换，直接按秒推进在时间范围 $10^9$ 下不可行。
>
> 按过桥时间和将工人排序，下标越大越慢，等待队列用大根堆取最慢者。装卸完成时间用小根堆，到期后回到对应等待堆。当前两岸都无人可过时，把时钟跳到下一完成时刻。右岸有人则让其先回左岸；否则派左岸的人带下一箱过去。最后一箱送回左岸的时刻即为答案。

我们先将工人按照效率从高到底排序，这样，下标越大的工人，效率越低。

接下来，我们用四个优先队列模拟工人的状态：

- `wait_in_left`：大根堆，存储当前在左岸等待的工人的下标；
- `wait_in_right`：大根堆，存储当前在右岸等待的工人的下标；
- `work_in_left`：小根堆，存储当前在左岸工作的工人放好箱子的时间以及工人的下标；
- `work_in_right`：小根堆，存储当前在右岸工作的工人拿好箱子的时间以及工人的下标。

初始时，所有工人都在左岸，因此 `wait_in_left` 中存储所有工人的下标。用变量 `cur` 记录当前时间。

然后，我们模拟整个过程。我们先判断当前时刻，`work_in_left` 是否有工人已经放好箱子，如果有，我们将工人放入 `wait_in_left` 中，然后将工人从 `work_in_left` 中移除。同理，我们再判断 `work_in_right` 是否有工人已经放好箱子，如果有，我们将工人放入 `wait_in_right` 中，然后将工人从 `work_in_right` 中移除。

接着，我们判断当前时刻是否有工人在左岸等待，记为 `left_to_go`，同时，我们判断当前时刻是否有工人在右岸等待，记为 `right_to_go`。如果不存在等待过岸的工人，我们直接将 `cur` 更新为下一个工人放好箱子的时间，然后继续模拟过程。

如果 `right_to_go` 为 `true`，我们从 `wait_in_right` 中取出一个工人，更新 `cur` 为当前时间加上该工人从右岸过左岸的时间，如果此时所有工人都已经过了右岸，我们直接将 `cur` 作为答案返回；否则，我们将该工人放入 `work_in_left` 中。

如果 `left_to_go` 为 `true`，我们从 `wait_in_left` 中取出一个工人，更新 `cur` 为当前时间加上该工人从左岸过右岸的时间，然后将该工人放入 `work_in_right` 中，并且将箱子数量减一。

循环上述过程，直到箱子数量为零，此时 `cur` 即为答案。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 和 $k$ 分别为工人数量和箱子数量。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max-Heap and Min-Heap) + Simulation

> **Thinking**
>
> Only one worker may cross at a time; the right bank has priority, and on the same bank the slower crosser goes first. Advancing second by second is impossible when times reach $10^9$.
>
> Sort workers by the sum of crossing times so larger indices are slower, and store waiting workers in max-heaps. Finish times of loading/unloading sit in min-heaps and return to the corresponding wait heap. If nobody can cross now, jump the clock to the next finish. A waiter on the right crosses back first; otherwise the next left-bank worker takes a box. The time the last box returns is the answer.

First, we sort the workers by efficiency in descending order, so the worker with the highest index has the lowest efficiency.

Next, we use four priority queues to simulate the state of the workers:

- `wait_in_left`: Max-heap, storing the indices of workers currently waiting on the left bank;
- `wait_in_right`: Max-heap, storing the indices of workers currently waiting on the right bank;
- `work_in_left`: Min-heap, storing the time when workers currently working on the left bank finish placing boxes and the indices of the workers;
- `work_in_right`: Min-heap, storing the time when workers currently working on the right bank finish picking up boxes and the indices of the workers.

Initially, all workers are on the left bank, so `wait_in_left` stores the indices of all workers. We use the variable `cur` to record the current time.

Then, we simulate the entire process. First, we check if any worker in `work_in_left` has finished placing boxes at the current time. If so, we move the worker to `wait_in_left` and remove the worker from `work_in_left`. Similarly, we check if any worker in `work_in_right` has finished picking up boxes. If so, we move the worker to `wait_in_right` and remove the worker from `work_in_right`.

Next, we check if there are any workers waiting on the left bank at the current time, denoted as `left_to_go`. At the same time, we check if there are any workers waiting on the right bank, denoted as `right_to_go`. If there are no workers waiting to cross the river, we directly update `cur` to the next time when a worker finishes placing boxes and continue the simulation.

If `right_to_go` is `true`, we take a worker from `wait_in_right`, update `cur` to the current time plus the time it takes for the worker to cross from the right bank to the left bank. If all workers have crossed to the right bank at this point, we directly return `cur` as the answer; otherwise, we move the worker to `work_in_left`.

If `left_to_go` is `true`, we take a worker from `wait_in_left`, update `cur` to the current time plus the time it takes for the worker to cross from the left bank to the right bank, then move the worker to `work_in_right` and decrement the number of boxes.

Repeat the above process until the number of boxes is zero. At this point, `cur` is the answer.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ and $k$ are the number of workers and the number of boxes, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入箱数 n 与工人时间数组"]) --> A["建左右等待大根堆与装卸完成小根堆"]
    A --> B{"尚有箱未搬或右岸有人?"}
    B -->|"是"| C["将完成时刻 ≤ cur 的工人移回等待堆"]
    C --> D{"判定两岸等待与箱数状态"}
    D -->|"右岸有人"| E["右岸最慢工人过桥返左，更新 cur 入左堆"]
    D -->|"左岸派人"| F["左岸最慢工人带箱过桥，更新 cur 入右堆"]
    D -->|"皆不可行"| G["快进 cur 至工作堆顶最早完成时刻"]
    E --> B
    F --> B
    G --> B
    B -->|"否"| Z(["返回最后一箱送达时刻 cur"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2532 Time to Cross a Bridge.js](./2532%20Time%20to%20Cross%20a%20Bridge.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-to-cross-a-bridge/description/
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
 * @param {number} n
 * @param {number} k
 * @param {number[][]} time
 * @return {number}
 */
var findCrossingTime = function(n, k, time) {
  const workers = time.map((t, i) => [t[0], t[1], t[2], t[3], i]);
  workers.sort((a, b) => {
    const sa = a[0] + a[2];
    const sb = b[0] + b[2];
    return sa === sb ? a[4] - b[4] : sa - sb;
  });

  const waitLeft = new Heap((a, b) => b - a);
  const waitRight = new Heap((a, b) => b - a);
  const workLeft = new Heap((a, b) => a[0] - b[0]);
  const workRight = new Heap((a, b) => a[0] - b[0]);

  for (let i = 0; i < k; i++) waitLeft.push(i);

  let cur = 0;
  let remaining = n;
  while (true) {
    while (workLeft.size && workLeft.peek()[0] <= cur) {
      waitLeft.push(workLeft.pop()[1]);
    }
    while (workRight.size && workRight.peek()[0] <= cur) {
      waitRight.push(workRight.pop()[1]);
    }
    const leftToGo = remaining > 0 && waitLeft.size > 0;
    const rightToGo = waitRight.size > 0;
    if (!leftToGo && !rightToGo) {
      let nxt = Infinity;
      if (remaining > 0 && workLeft.size) nxt = Math.min(nxt, workLeft.peek()[0]);
      if (workRight.size) nxt = Math.min(nxt, workRight.peek()[0]);
      cur = nxt;
      continue;
    }
    if (rightToGo) {
      const i = waitRight.pop();
      cur += workers[i][2];
      if (remaining === 0 && waitRight.size === 0 && workRight.size === 0) {
        return cur;
      }
      if (remaining > 0) {
        workLeft.push([cur + workers[i][3], i]);
      }
    } else {
      const i = waitLeft.pop();
      cur += workers[i][0];
      remaining--;
      workRight.push([cur + workers[i][1], i]);
    }
  }
};
```

### Go

> 源码：[2532 Time to Cross a Bridge.go](./2532%20Time%20to%20Cross%20a%20Bridge.go)

```go
// @desc see:https://leetcode.com/problems/time-to-cross-a-bridge/description/

func findCrossingTime(n int, k int, time [][]int) int {
	sort.SliceStable(time, func(i, j int) bool { return time[i][0]+time[i][2] < time[j][0]+time[j][2] })
	waitInLeft := hp{}
	waitInRight := hp{}
	workInLeft := hp2{}
	workInRight := hp2{}
	for i := range time {
		heap.Push(&waitInLeft, i)
	}
	cur := 0
	for {
		for len(workInLeft) > 0 {
			if workInLeft[0].t > cur {
				break
			}
			heap.Push(&waitInLeft, heap.Pop(&workInLeft).(pair).i)
		}
		for len(workInRight) > 0 {
			if workInRight[0].t > cur {
				break
			}
			heap.Push(&waitInRight, heap.Pop(&workInRight).(pair).i)
		}
		leftToGo := n > 0 && waitInLeft.Len() > 0
		rightToGo := waitInRight.Len() > 0
		if !leftToGo && !rightToGo {
			nxt := 1 << 30
			if len(workInLeft) > 0 {
				nxt = min(nxt, workInLeft[0].t)
			}
			if len(workInRight) > 0 {
				nxt = min(nxt, workInRight[0].t)
			}
			cur = nxt
			continue
		}
		if rightToGo {
			i := heap.Pop(&waitInRight).(int)
			cur += time[i][2]
			if n == 0 && waitInRight.Len() == 0 && len(workInRight) == 0 {
				return cur
			}
			heap.Push(&workInLeft, pair{cur + time[i][3], i})
		} else {
			i := heap.Pop(&waitInLeft).(int)
			cur += time[i][0]
			n--
			heap.Push(&workInRight, pair{cur + time[i][1], i})
		}
	}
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

type pair struct{ t, i int }
type hp2 []pair

func (h hp2) Len() int           { return len(h) }
func (h hp2) Less(i, j int) bool { return h[i].t < h[j].t }
func (h hp2) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp2) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp2) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2532 Time to Cross a Bridge.rs](./2532%20Time%20to%20Cross%20a%20Bridge.rs)

```rust
// @desc see:https://leetcode.com/problems/time-to-cross-a-bridge/description/

impl Solution {
    pub fn find_crossing_time(n: i32, k: i32, time: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2532](https://leetcode.cn/problems/time-to-cross-a-bridge/description/) · [LeetCode #2532](https://leetcode.com/problems/time-to-cross-a-bridge/description/)。
