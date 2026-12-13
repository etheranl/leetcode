# [4122. 信号激活的最早时刻 (Earliest Signal Activation Times)](https://leetcode.cn/problems/earliest-signal-activation-times/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`堆（优先队列）`、`拓扑排序`
>
> [力扣中文题面](https://leetcode.cn/problems/earliest-signal-activation-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/earliest-signal-activation-times/description/) | 源码：[JavaScript](./4122%20Earliest%20Signal%20Activation%20Times.js) · [Go](./4122%20Earliest%20Signal%20Activation%20Times.go) · [Rust](./4122%20Earliest%20Signal%20Activation%20Times.rs)

## 题目描述

<p>给你一个整数 <code>n</code> 和一张包含 <code>n</code> 个节点的 <strong>有向</strong> 图，节点编号从 0 到 <code>n - 1</code>。该图用二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, delay<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 指向节点 <code>v<sub>i</sub></code> 的边，信号沿这条边传播需要 <code>delay<sub>i</sub></code> 个时间单位。</p>

<p>如果存在一条从节点 <code>u</code> 指向节点 <code>v</code> 的边，则称节点 <code>u</code> 是节点 <code>v</code> 的一个 <strong>入邻居</strong>。</p>

<p>节点 0 在时刻 0 处于 <strong>激活</strong> 状态，其余节点初始时均未激活。</p>

<p>当一个节点在时刻 <code>t</code> 激活时，它会 <strong>立即</strong> 沿每条 <strong>出边</strong> 各发送一个信号。节点一旦激活，就会保持激活状态，不会再次发送这些信号。沿一条延迟为 <code>d</code> 的边发送的信号会在时刻 <code>t + d</code> 到达。</p>

<p>另给你一个长度为 <code>n</code> 的整数数组 <code>requiredSignals</code>，其中 <code>requiredSignals[i]</code> 表示节点 <code>i</code> 在激活之前 <strong>必须</strong> 从多少个 <strong>不同的入邻居</strong> 收到信号。</p>

<p>对于尚未激活的节点 <code>i</code>，它会在收到来自 <strong>至少</strong> <code>requiredSignals[i]</code> 个 <strong>不同的入邻居</strong> 的信号的 <strong>最早</strong> 时刻 <code>t</code> 激活。</p>

<p>返回一个长度为 <code>n</code> 的数组 <code>ans</code>，其中 <code>ans[i]</code> 是节点 <code>i</code> 激活的 <strong>最早</strong> 时刻。如果节点 <code>i</code> <strong>永远不会</strong> 激活，则 <code>ans[i]</code> 应为 -1。</p>

<p><strong>注意：</strong> <code>requiredSignals[0]</code> 的值不影响结果，因为节点 0 在时刻 0 就已激活，并在该时刻沿出边发送信号。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1,1],[0,2,1]], requiredSignals = [1,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>节点 0 在时刻 0 处于激活状态，向节点 1 和节点 2 发送信号。</li>
	<li>在时刻 1，两个信号均已到达。节点 1 收到了所需的 1 个信号，因此激活。</li>
	<li>节点 2 需要收到来自 2 个不同入邻居的信号，但它只有一个入邻居，因此永远不会激活。</li>
	<li>因此，<code>ans = [0, 1, -1]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,1],[0,2,1],[1,3,2],[2,3,2]], requiredSignals = [3,1,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,1,1,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>尽管 <code>requiredSignals[0] = 3</code>，节点 0 在时刻 0 仍处于激活状态，并向节点 1 和节点 2 发送信号。</li>
	<li>在时刻 1，节点 1 和节点 2 各自收到所需的 1 个信号并激活，随后各自立即向节点 3 发送一个信号。</li>
	<li>两个信号都在时刻 <code>1 + 2 = 3</code> 到达节点 3。它们来自两个不同的入邻居，因此节点 3 在时刻 3 激活。</li>
	<li>因此，<code>ans = [0, 1, 1, 3]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,2],[1,2,3],[0,2,5],[2,3,1]], requiredSignals = [3,1,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,2,5,6]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>节点 0 在时刻 0 处于激活状态，向节点 1 和节点 2 发送信号。</li>
	<li>节点 1 在时刻 2 收到信号，随即激活并向节点 2 发送一个信号。</li>
	<li>在时刻 5，节点 2 收到来自节点 0 和节点 1 的信号，其中来自节点 1 的信号到达时刻为 <code>2 + 3 = 5</code>。节点 2 已收到来自 2 个不同入邻居的信号，满足激活条件，于是激活并向节点 3 发送一个信号。</li>
	<li>节点 3 在时刻 <code>5 + 1 = 6</code> 收到该信号并激活。</li>
	<li>因此，<code>ans = [0, 2, 5, 6]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,2],[1,0,1],[1,2,1],[2,3,1],[3,2,1]], requiredSignals = [3,1,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,2,-1,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>节点 0 在时刻 0 处于激活状态，向节点 1 发送一个信号。</li>
	<li>节点 1 在时刻 2 激活，并向节点 0 和节点 2 发送信号。这两个信号都在时刻 3 到达。</li>
	<li>节点 0 已经激活，因此收到另一个信号后不会再次发送信号。</li>
	<li>节点 2 必须收到节点 1 和节点 3 各自发出的信号，但它只收到了节点 1 发出的信号。节点 3 正在等待来自节点 2 的信号，因此节点 2 和节点 3 都不会激活。</li>
	<li>因此，<code>ans = [0, 2, -1, -1]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == requiredSignals.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>5</sup></code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, delay<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= delay<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li>从任意节点 <code>u<sub>i</sub></code> 到任意节点 <code>v<sub>i</sub></code> 至多有一条有向边。</li>
	<li><code>1 &lt;= requiredSignals[i] &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：小根堆模拟（类 Dijkstra 拓扑传播）

> **思考**
>
> 这是一个带激活阈值的最短路/信号传播问题：每个节点需要集齐来自 $\textit{requiredSignals}[u]$ 个不同入邻居的信号才能激活，而所有边延迟均为正整数且无重边。
>
> 由于每个节点最多激活一次、并在激活瞬间沿出边各发一次信号，因此任意节点收到的每个信号天然来自不同的入邻居，无需额外去重。
>
> 又因边权 $\textit{delay}_i \ge 1$，新发出的信号到达时刻必然严格晚于当前时刻，用小根堆按到达时刻从小到大处理信号事件，就能保证节点第 $\textit{requiredSignals}[u]$ 次收到信号的时刻恰好是它的最早激活时刻。

建立有向邻接表 `adj`，初始化答案数组 `result` 全为 `-1`，复制需求计数数组 `req = requiredSignals`。

题目规定节点 $0$ 在时刻 $0$ 无条件激活（忽略 `requiredSignals[0]`），因此将 `req[0]` 设为 $1$，并向按到达时刻排序的小根堆 `minHeap` 中放入初始事件 `[0, 0]`，使节点 $0$ 与其余节点统一处理。

不断从堆顶取出最早到达的事件 `[t, u]`：

1. 将 `req[u]` 减 $1$；
2. 若减 $1$ 后 `req[u] !== 0`，说明节点 $u$ 尚未收齐所需信号（`> 0`）或此前早已激活（`< 0`），直接跳过；
3. 若减 $1$ 后恰好 `req[u] === 0`，说明时刻 $t$ 正好是节点 $u$ 首次满足激活条件的时刻：记录 `result[u] = t`，并遍历 $u$ 的每条出边 $(u \to v, d)$，将信号到达事件 `[t + d, v]` 压入小根堆。

因为每个节点最多激活一次，每条有向边最多向堆中推入一个事件。堆空后，未被激活的节点在 `result` 中自然保持 `-1`。

时间复杂度 $O(n + m \log (m + 1))$（即 $O(n + m \log m)$），空间复杂度 $O(n + m)$。其中 $n$ 是节点数，$m$ 是有向边数 `edges.length`。

## Solution Explanation (English)

### Solution 1: Min-Heap Simulation (Dijkstra-like Topological Propagation)

> **Thinking**
>
> This is a shortest-path / signal-propagation problem with activation thresholds: each node needs to collect signals from $\textit{requiredSignals}[u]$ distinct incoming neighbors to activate, and all edge delays are positive integers with no parallel edges.
>
> Because each node activates at most once and sends a signal along each outgoing edge only at the moment it activates, every signal received by any node naturally comes from a distinct incoming neighbor—no extra deduplication is needed.
>
> Furthermore, since edge weights satisfy $\textit{delay}_i \ge 1$, newly sent signals always arrive strictly later than the current time. Using a min-heap to process signal events in increasing order of arrival time guarantees that the $\textit{requiredSignals}[u]$-th signal a node receives arrives at its exact earliest activation time.

Build the directed adjacency list `adj`, initialize the answer array `result` to `-1` everywhere, and copy the requirement counts into `req = requiredSignals`.

The problem specifies that node $0$ activates unconditionally at time $0$ (ignoring `requiredSignals[0]`), so set `req[0] = 1` and push the initial event `[0, 0]` into the min-heap `minHeap` ordered by arrival time, handling node $0$ uniformly with all other nodes.

Repeatedly pop the earliest arriving event `[t, u]` from the heap:

1. Decrement `req[u]` by $1$;
2. If `req[u] !== 0` after decrementing, node $u$ has either not yet collected enough signals (`> 0`) or already activated earlier (`< 0`), so skip it;
3. If `req[u] === 0` after decrementing, time $t$ is the exact moment node $u$ first satisfies its activation condition: set `result[u] = t`, and for each outgoing edge $(u \to v, d)$ from $u$, push the signal arrival event `[t + d, v]` into the min-heap.

Because each node activates at most once, each directed edge pushes at most one event into the heap. Once the heap is empty, unactivated nodes remain `-1` in `result`.

The time complexity is $O(n + m \log (m + 1))$ (i.e., $O(n + m \log m)$), and the space complexity is $O(n + m)$, where $n$ is the number of nodes and $m$ is `edges.length`, the number of directed edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图边延迟与 requiredSignals"]) --> A["建图并将初始已满足信号节点以时刻 0 入小根堆"]
    A --> B{"小根堆非空?"}
    B -->|"是"| C["弹出最早到达信号事件 (time, u)"]
    C --> D{"u 集齐 requiredSignals[u] 且未激活?"}
    D -->|"是"| E["记录 u 激活时刻 time 并沿出边推送 (time+delay, v)"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回各节点最早激活时刻数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4122 Earliest Signal Activation Times.js](./4122%20Earliest%20Signal%20Activation%20Times.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/earliest-signal-activation-times/description/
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
 * @param {number[][]} edges
 * @param {number[]} requiredSignals
 * @return {number[]}
 */
var earliestActivationTimes = function(n, edges, requiredSignals) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    adj[edges[i][0]].push([edges[i][1], edges[i][2]]);
  }
  const result = new Array(n).fill(-1);
  const req = Int32Array.from(requiredSignals);
  req[0] = 1;
  const minHeap = new Heap((a, b) => a[0] - b[0]);
  minHeap.push([0, 0]);

  while (minHeap.size > 0) {
    const [t, u] = minHeap.pop();
    if (--req[u] !== 0) continue;
    result[u] = t;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      minHeap.push([t + nbrs[i][1], nbrs[i][0]]);
    }
  }
  return result;
};
```

### Go

> 源码：[4122 Earliest Signal Activation Times.go](./4122%20Earliest%20Signal%20Activation%20Times.go)

```go
// @desc see:https://leetcode.com/problems/earliest-signal-activation-times/description/

import "container/heap"
func earliestActivationTimes(n int, edges [][]int, requiredSignals []int) []int64 {
	type edge struct{ to, delay int }
	g := make([][]edge, n)
	for _, e := range edges {
		g[e[0]] = append(g[e[0]], edge{e[1], e[2]})
	}

	ans := make([]int64, n)
	for i := range ans {
		ans[i] = -1
	}
	h := &hp{{}}
	requiredSignals[0] = 1

	for h.Len() > 0 {
		top := heap.Pop(h).(pair)
		t := top.t
		x := top.x
		requiredSignals[x]--
		if requiredSignals[x] != 0 { // x 尚未激活或者已经激活
			continue
		}
		ans[x] = t
		for _, e := range g[x] {
			heap.Push(h, pair{t + int64(e.delay), e.to})
		}
	}

	return ans
}

type pair struct {
	t int64
	x int
}
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].t < h[j].t }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() (v any)      { a := *h; *h, v = a[:len(a)-1], a[len(a)-1]; return }
```

### Rust

> 源码：[4122 Earliest Signal Activation Times.rs](./4122%20Earliest%20Signal%20Activation%20Times.rs)

```rust
// @desc see:https://leetcode.com/problems/earliest-signal-activation-times/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn earliest_activation_times(
        n: i32,
        edges: Vec<Vec<i32>>,
        mut required_signals: Vec<i32>,
    ) -> Vec<i64> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            g[e[0] as usize].push((e[1] as usize, e[2] as i64));
        }

        let mut ans = vec![-1i64; n];
        let mut heap = BinaryHeap::new();
        heap.push(Reverse((0i64, 0usize)));
        required_signals[0] = 1;

        while let Some(Reverse((t, x))) = heap.pop() {
            required_signals[x] -= 1;
            if required_signals[x] != 0 {
                continue;
            }
            ans[x] = t;
            for &(to, delay) in &g[x] {
                heap.push(Reverse((t + delay, to)));
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4122](https://leetcode.cn/problems/earliest-signal-activation-times/description/) · [LeetCode #4122](https://leetcode.com/problems/earliest-signal-activation-times/description/)。
