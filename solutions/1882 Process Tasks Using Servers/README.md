# [1882. 使用服务器处理任务 (Process Tasks Using Servers)](https://leetcode.cn/problems/process-tasks-using-servers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/process-tasks-using-servers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/process-tasks-using-servers/description/) | 源码：[JavaScript](./1882%20Process%20Tasks%20Using%20Servers.js) · [Go](./1882%20Process%20Tasks%20Using%20Servers.go) · [Rust](./1882%20Process%20Tasks%20Using%20Servers.rs)

## 题目描述

<p>给你两个 <strong>下标从 0 开始</strong> 的整数数组 <code>servers</code> 和 <code>tasks</code> ，长度分别为 <code>n</code>​​​​​​ 和 <code>m</code>​​​​​​ 。<code>servers[i]</code> 是第 <code>i<sup>​​​​​​</sup></code>​​​​ 台服务器的 <strong>权重</strong> ，而 <code>tasks[j]</code> 是处理第 <code>j<sup>​​​​​​</sup></code> 项任务 <strong>所需要的时间</strong>（单位：秒）。</p>

<p>你正在运行一个仿真系统，在处理完所有任务后，该系统将会关闭。每台服务器只能同时处理一项任务。第 <code>0</code> 项任务在第 <code>0</code> 秒可以开始处理，相应地，第 <code>j</code> 项任务在第 <code>j</code> 秒可以开始处理。处理第 <code>j</code> 项任务时，你需要为它分配一台 <strong>权重最小</strong> 的空闲服务器。如果存在多台相同权重的空闲服务器，请选择 <strong>下标最小</strong> 的服务器。如果一台空闲服务器在第 <code>t</code> 秒分配到第 <code>j</code> 项任务，那么在 <code>t + tasks[j]</code> 时它将恢复空闲状态。</p>

<p>如果没有空闲服务器，则必须等待，直到出现一台空闲服务器，并 <strong>尽可能早</strong> 地处理剩余任务。 如果有多项任务等待分配，则按照 <strong>下标递增</strong> 的顺序完成分配。</p>

<p>如果同一时刻存在多台空闲服务器，可以同时将多项任务分别分配给它们。</p>

<p>构建长度为 <code>m</code> 的答案数组 <code>ans</code> ，其中 <code>ans[j]</code> 是第 <code>j</code> 项任务分配的服务器的下标。</p>

<p>返回答案数组<em> </em><code>ans</code>​​​​ 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>servers = [3,3,2], tasks = [1,2,3,2,1,2]
<strong>输出：</strong>[2,2,0,2,1,2]
<strong>解释：</strong>事件按时间顺序如下：
- 0 秒时，第 0 项任务加入到任务队列，使用第 2 台服务器处理到 1 秒。
- 1 秒时，第 2 台服务器空闲，第 1 项任务加入到任务队列，使用第 2 台服务器处理到 3 秒。
- 2 秒时，第 2 项任务加入到任务队列，使用第 0 台服务器处理到 5 秒。
- 3 秒时，第 2 台服务器空闲，第 3 项任务加入到任务队列，使用第 2 台服务器处理到 5 秒。
- 4 秒时，第 4 项任务加入到任务队列，使用第 1 台服务器处理到 5 秒。
- 5 秒时，所有服务器都空闲，第 5 项任务加入到任务队列，使用第 2 台服务器处理到 7 秒。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>servers = [5,1,4,3,2], tasks = [2,1,2,4,5,2,1]
<strong>输出：</strong>[1,4,1,4,1,3,2]
<strong>解释：</strong>事件按时间顺序如下：
- 0 秒时，第 0 项任务加入到任务队列，使用第 1 台服务器处理到 2 秒。
- 1 秒时，第 1 项任务加入到任务队列，使用第 4 台服务器处理到 2 秒。
- 2 秒时，第 1 台和第 4 台服务器空闲，第 2 项任务加入到任务队列，使用第 1 台服务器处理到 4 秒。
- 3 秒时，第 3 项任务加入到任务队列，使用第 4 台服务器处理到 7 秒。
- 4 秒时，第 1 台服务器空闲，第 4 项任务加入到任务队列，使用第 1 台服务器处理到 9 秒。
- 5 秒时，第 5 项任务加入到任务队列，使用第 3 台服务器处理到 7 秒。
- 6 秒时，第 6 项任务加入到任务队列，使用第 2 台服务器处理到 7 秒。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>servers.length == n</code></li>
	<li><code>tasks.length == m</code></li>
	<li><code>1 <= n, m <= 2 * 10<sup>5</sup></code></li>
	<li><code>1 <= servers[i], tasks[j] <= 2 * 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 任务按时间 $0,1,2,\ldots$ 到达，空闲时选权重最小、下标最小的服务器；若都忙则等最早空闲者。每次线性找服务器为 $O(n)$，任务数达 $10^5$ 不可行。
>
> 空闲堆存 $(\text{权重},\text{下标})$，忙碌堆存 $(\text{空闲时刻},\text{权重},\text{下标})$。到第 $j$ 个任务时先把已完成的搬回空闲堆；若仍无空闲，则从忙碌堆取出最早结束者并接上该任务。同一台服务器被连续占用时，空闲时刻是任务时长之和，最大约为 $4\times 10^{10}$，因此该字段用 $64$ 位整数。

我们用一个小根堆 $\textit{idle}$ 来维护所有的空闲服务器，其中每个元素是一个二元组 $(x, i)$，表示第 $i$ 台服务器的权重为 $x$。用一个小根堆 $\textit{busy}$ 来维护所有的忙碌服务器，其中每个元素是一个三元组 $(w, s, i)$，表示第 $i$ 台服务器在第 $w$ 秒恢复空闲，权重为 $s$。初始时我们将所有的服务器加入到 $\textit{idle}$ 中。

接下来，我们遍历所有的任务，对于第 $j$ 项任务，我们首先将所有在第 $j$ 秒或之前恢复空闲的服务器从 $\textit{busy}$ 中移除，添加到 $\textit{idle}$ 中。然后我们从 $\textit{idle}$ 中取出一个权重最小的服务器，将其加入到 $\textit{busy}$ 中，处理第 $j$ 项任务。如果 $\textit{idle}$ 为空，我们从 $\textit{busy}$ 中取出一个恢复时间最早的服务器，将其加入到 $\textit{busy}$ 中，处理第 $j$ 项任务。

遍历结束后，我们得到了答案数组 $\textit{ans}$。

Rust 实现使用 `BinaryHeap` 配合 `Reverse` 模拟小根堆，空闲堆存放 $(\textit{weight}, \textit{index})$ 二元组，忙碌堆存放 $(\textit{free\_time}, \textit{weight}, \textit{index})$ 三元组，堆顶弹出顺序与上述一致。

时间复杂度 $O((n + m) \log n)$。其中 $n$ 为服务器的数量， $m$ 为任务的数量。空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为服务器和任务的数量。

相似题目：

- [2402. 会议室 III](https://github.com/doocs/leetcode/blob/main/solution/2400-2499/2402.Meeting%20Rooms%20III/README.md)

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap)

> **Thinking**
>
> Tasks arrive at times $0,1,2,\ldots$. A free server with the smallest weight (then smallest index) is chosen; if none is free we wait for the earliest one. Scanning all servers per task is too slow.
>
> An idle heap stores $(\textit{weight},\textit{index})$; a busy heap stores $(\text{free time},\textit{weight},\textit{index})$. At task $j$ move finished servers back, or if none are idle take the earliest busy server and chain the new task onto it. A chained free time is a sum of task lengths and reaches $4\times 10^{10}$, so that field is a 64-bit integer.

We use a min-heap $\textit{idle}$ to maintain all idle servers, where each element is a tuple $(x, i)$ representing the $i$-th server with weight $x$. We use another min-heap $\textit{busy}$ to maintain all busy servers, where each element is a tuple $(w, s, i)$ representing the $i$-th server that will be idle at time $w$ with weight $s$. Initially, we add all servers to $\textit{idle}$.

Next, we iterate through all tasks. For the $j$-th task, we first remove all servers from $\textit{busy}$ that will be idle at or before time $j$ and add them to $\textit{idle}$. Then we take the server with the smallest weight from $\textit{idle}$, add it to $\textit{busy}$, and assign it to the $j$-th task. If $\textit{idle}$ is empty, we take the server with the earliest idle time from $\textit{busy}$, add it to $\textit{busy}$, and assign it to the $j$-th task.

After iterating through all tasks, we obtain the answer array $\textit{ans}$.

The Rust version uses `BinaryHeap` with `Reverse` to emulate the min-heaps: the idle heap holds $(\textit{weight}, \textit{index})$ pairs and the busy heap holds $(\textit{free\_time}, \textit{weight}, \textit{index})$ triples, so the pop order matches the description above.

The time complexity is $O((n + m) \log n)$, and the space complexity is $O(n)$, where $n$ is the number of servers and $m$ is the number of tasks, and $n$ and $m$ are the number of servers and tasks, respectively.

Similar problems:

- [2402. Meeting Rooms III](https://github.com/doocs/leetcode/blob/main/solution/2400-2499/2402.Meeting%20Rooms%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["全部服务器以 (weight, index) 入空闲堆 idle"]) --> A["按秒遍历任务 j = 0..m-1"]
    A --> B["将忙碌堆 busy 中释放时间 ≤ j 的移回 idle"]
    B --> C{"idle 堆非空?"}
    C -->|"是"| D["弹出 idle 堆顶处理, free = j + tasks[j] 入 busy"]
    C -->|"否"| E["弹出 busy 最早空闲者顺延至 free + tasks[j] 回 busy"]
    D --> F["记录所用服务器 index"]
    E --> F
    F --> A
    A -->|"分配完毕"| Z(["返回服务器下标数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1882 Process Tasks Using Servers.js](./1882%20Process%20Tasks%20Using%20Servers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/process-tasks-using-servers/description/
 */

/**
 * @param {number[]} servers
 * @param {number[]} tasks
 * @return {number[]}
 */
function assignTasks(servers, tasks) {
    const idle = new _PQ((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    const busy = new _PQ((a, b)=>a[0] === b[0] ? a[1] === b[1] ? a[2] - b[2] : a[1] - b[1] : a[0] - b[0]);
    for(let i = 0; i < servers.length; ++i){
        idle.enqueue([
            servers[i],
            i
        ]);
    }
    const ans = [];
    for(let j = 0; j < tasks.length; ++j){
        const t = tasks[j];
        while(!busy.isEmpty() && busy.front()[0] <= j){
            const [_, s, i] = busy.dequeue();
            idle.enqueue([
                s,
                i
            ]);
        }
        if (!idle.isEmpty()) {
            const [s, i] = idle.dequeue();
            busy.enqueue([
                j + t,
                s,
                i
            ]);
            ans.push(i);
        } else {
            const [w, s, i] = busy.dequeue();
            busy.enqueue([
                w + t,
                s,
                i
            ]);
            ans.push(i);
        }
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

> 源码：[1882 Process Tasks Using Servers.go](./1882%20Process%20Tasks%20Using%20Servers.go)

```go
// @desc see:https://leetcode.com/problems/process-tasks-using-servers/description/

func assignTasks(servers []int, tasks []int) (ans []int) {
	idle := hp{}
	busy := hp2{}
	for i, x := range servers {
		heap.Push(&idle, pair{x, i})
	}
	for j, t := range tasks {
		for len(busy) > 0 && busy[0].w <= j {
			p := heap.Pop(&busy).(tuple)
			heap.Push(&idle, pair{p.s, p.i})
		}
		if idle.Len() > 0 {
			p := heap.Pop(&idle).(pair)
			ans = append(ans, p.i)
			heap.Push(&busy, tuple{j + t, p.s, p.i})
		} else {
			p := heap.Pop(&busy).(tuple)
			ans = append(ans, p.i)
			heap.Push(&busy, tuple{p.w + t, p.s, p.i})
		}
	}
	return
}

type pair struct {
	s int
	i int
}

type hp []pair

func (h hp) Len() int { return len(h) }
func (h hp) Less(i, j int) bool {
	a, b := h[i], h[j]
	return a.s < b.s || a.s == b.s && a.i < b.i
}
func (h hp) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)   { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }

type tuple struct {
	w int
	s int
	i int
}

type hp2 []tuple

func (h hp2) Len() int { return len(h) }
func (h hp2) Less(i, j int) bool {
	a, b := h[i], h[j]
	return a.w < b.w || a.w == b.w && (a.s < b.s || a.s == b.s && a.i < b.i)
}
func (h hp2) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp2) Push(v any)   { *h = append(*h, v.(tuple)) }
func (h *hp2) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[1882 Process Tasks Using Servers.rs](./1882%20Process%20Tasks%20Using%20Servers.rs)

```rust
// @desc see:https://leetcode.com/problems/process-tasks-using-servers/description/

impl Solution {
    pub fn assign_tasks(servers: Vec<i32>, tasks: Vec<i32>) -> Vec<i32> {
        use std::cmp::Reverse;
        use std::collections::BinaryHeap;

        let mut idle: BinaryHeap<Reverse<(i32, usize)>> = BinaryHeap::new();
        for (i, &x) in servers.iter().enumerate() {
            idle.push(Reverse((x, i)));
        }
        let mut busy: BinaryHeap<Reverse<(i64, i32, usize)>> = BinaryHeap::new();
        let mut ans = vec![0; tasks.len()];
        for (j, &t) in tasks.iter().enumerate() {
            let t = i64::from(t);
            while let Some(&Reverse((w, s, i))) = busy.peek() {
                if w > j as i64 {
                    break;
                }
                busy.pop();
                idle.push(Reverse((s, i)));
            }
            if let Some(Reverse((s, i))) = idle.pop() {
                ans[j] = i as i32;
                busy.push(Reverse((j as i64 + t, s, i)));
            } else {
                let Reverse((w, s, i)) = busy.pop().unwrap();
                ans[j] = i as i32;
                busy.push(Reverse((w + t, s, i)));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1882](https://leetcode.cn/problems/process-tasks-using-servers/description/) · [LeetCode #1882](https://leetcode.com/problems/process-tasks-using-servers/description/)。
