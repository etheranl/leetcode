# [2662. 前往目标的最小代价 (Minimum Cost of a Path With Special Roads)](https://leetcode.cn/problems/minimum-cost-of-a-path-with-special-roads/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-of-a-path-with-special-roads/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/) | 源码：[JavaScript](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.js) · [Go](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.go) · [Rust](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.rs)

## 题目描述

<p>给你一个数组 <code>start</code> ，其中 <code>start = [startX, startY]</code> 表示你的初始位置位于二维空间上的 <code>(startX, startY)</code> 。另给你一个数组 <code>target</code> ，其中 <code>target = [targetX, targetY]</code> 表示你的目标位置 <code>(targetX, targetY)</code> 。</p>

<p>从位置 <code>(x1, y1)</code> 到空间中任一其他位置 <code>(x2, y2)</code> 的 <strong>代价</strong> 是 <code>|x2 - x1| + |y2 - y1|</code> 。</p>

<p>给你一个二维数组 <code>specialRoads</code> ，表示空间中存在的一些 <strong>特殊路径</strong>。其中 <code>specialRoads[i] = [x1<sub>i</sub>, y1<sub>i</sub>, x2<sub>i</sub>, y2<sub>i</sub>, cost<sub>i</sub>]</code> 表示第 <code>i</code> 条特殊路径可以从 <code>(x1<sub>i</sub>, y1<sub>i</sub>)</code> 到 <code>(x2<sub>i</sub>, y2<sub>i</sub>)</code> ，但成本等于 <code>cost<sub>i</sub></code> 。你可以使用每条特殊路径任意次数。</p>

<p>返回从 <code>(startX, startY)</code> 到 <code>(targetX, targetY)</code> 所需的 <strong>最小</strong> 代价。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">start = [1,1], target = [4,5], specialRoads = [[1,2,3,3,2],[3,4,4,5,1]]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<ol>
	<li>(1,1) 到 (1,2) 花费为 |1 - 1| + |2 - 1| = 1。</li>
	<li>(1,2) 到 (3,3)。使用&nbsp;<code><span class="example-io">specialRoads[0]</span></code><span class="example-io">&nbsp;花费为</span><span class="example-io">&nbsp;2。</span></li>
	<li><span class="example-io">(3,3) </span>到<span class="example-io"> (3,4) </span>花费为<span class="example-io"> |3 - 3| + |4 - 3| = 1。</span></li>
	<li><span class="example-io">(3,4) </span>到<span class="example-io"> (4,5)。</span>使用<span class="example-io"> </span><code><span class="example-io">specialRoads[1]</span></code><span class="example-io"> 花费为</span><span class="example-io"> 1。</span></li>
</ol>

<p><span class="example-io">所以总花费是 1 + 2 + 1 + 1 = 5。</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">start = [3,2], target = [5,7], specialRoads = [[5,7,3,2,1],[3,2,3,4,4],[3,3,5,5,5],[3,4,5,6,6]]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">7</span></p>

<p><b>解释：</b></p>

<p>不使用任何特殊路径，直接从开始到结束位置是最优的，花费为&nbsp;|5 - 3| + |7 - 2| = 7。</p>

<p>注意&nbsp;<span class="example-io"><code>specialRoads[0]</code>&nbsp;直接从 (5,7) 到 (3,2)。</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">start = [1,1], target = [10,4], specialRoads = [[4,2,1,1,3],[1,2,7,4,4],[10,3,6,1,2],[6,1,1,2,3]]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">8</span></p>

<p><b>解释：</b></p>

<ol>
	<li>(1,1) 到 (1,2) 花费为 |1 - 1| + |2 - 1| = 1。</li>
	<li>(1,2) 到 (7,4)。使用&nbsp;<code><span class="example-io">specialRoads[1]</span></code><span class="example-io">&nbsp;花费为</span><span class="example-io">&nbsp;4。</span></li>
	<li>(7,4) 到 (10,4) 花费为 |10 - 7| + |4 - 4| = 3。</li>
</ol>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>start.length == target.length == 2</code></li>
	<li><code>1 &lt;= startX &lt;= targetX &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= startY &lt;= targetY &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= specialRoads.length &lt;= 200</code></li>
	<li><code>specialRoads[i].length == 5</code></li>
	<li><code>startX &lt;= x1<sub>i</sub>, x2<sub>i</sub> &lt;= targetX</code></li>
	<li><code>startY &lt;= y1<sub>i</sub>, y2<sub>i</sub> &lt;= targetY</code></li>
	<li><code>1 &lt;= cost<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra

> **思考**
>
> 平面上可按曼哈顿距离任意走，也可走给定特殊路。状态若取全部格点则无限。最优路径只需在起点、终点与特殊路端点之间转移。
>
> 从起点 Dijkstra：到达 $(x,y)$ 后，既可直接付曼哈顿距离到终点，也可先走到某条特殊路入口再跳到其出口。访问过的点不再扩展。
>
> 特殊路数量 $\le 200$，堆中状态可接受。

我们可以发现，对于访问到的每个坐标点 $(x, y)$，假设从起点到 $(x, y)$ 的最小代价为 $d$。如果选择直接移动到 $(\textit{targetX}, \textit{targetY})$，那么总代价就是 $d + |x - \textit{targetX}| + |y - \textit{targetY}|$。如果选择经过某条特殊路径 $(x_1, y_1) \rightarrow (x_2, y_2)$，那么我们需要可以花费 $|x - x_1| + |y - y_1| + \textit{cost}$ 的代价，从 $(x, y)$ 移动到 $(x_2, y_2)$。

因此，我们可以使用 Dijkstra 算法求出从起点到所有点的最小代价，然后从中选择最小的那个。

我们定义一个优先队列 $q$，队列中的每一个元素是一个三元组 $(d, x, y)$，表示从起点到 $(x, y)$ 的最小代价为 $d$。初始时，我们将 $(0, \textit{startX}, \textit{startY})$ 加入队列中。

在每一步中，我们取出队首元素 $(d, x, y)$，此时我们可以更新答案，即 $\textit{ans} = \min(\textit{ans}, d + \textit{dist}(x, y, \textit{targetX}, \textit{targetY}))$。然后我们枚举所有的特殊路径 $(x_1, y_1) \rightarrow (x_2, y_2)$，将 $(d + \textit{dist}(x, y, x_1, y_1) + \textit{cost}, x_2, y_2)$ 加入队列中。

最后当队列为空时，我们就可以得到答案。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(n^2)$。其中 $n$ 是特殊路径的数量。

## Solution Explanation (English)

### Solution 1: Dijkstra

> **Thinking**
>
> We may walk Manhattan distance freely or use given special roads. Treating every lattice point as a state is infinite. An optimum only turns at the start, the target, and special-road endpoints.
>
> Dijkstra from the start: at $(x,y)$ we may pay Manhattan distance to the target, or walk to a special-road entrance and jump to its exit. Visited points are not expanded again.
>
> At most $200$ special roads, so the heap stays manageable.

We can find that for each coordinate $(x, y)$ we visit, suppose the minimum cost from the start point to $(x, y)$ is $d$. If we choose to move directly to $(\textit{targetX}, \textit{targetY})$, then the total cost is $d + |x - \textit{targetX}| + |y - \textit{targetY}|$. If we choose to go through a special path $(x_1, y_1) \rightarrow (x_2, y_2)$, then we need to spend $|x - x_1| + |y - y_1| + \textit{cost}$ to move from $(x, y)$ to $(x_2, y_2)$.

Therefore, we can use Dijkstra algorithm to find the minimum cost from the start point to all points, and then choose the smallest one from them.

We define a priority queue $q$, each element in the queue is a triple $(d, x, y)$, which means that the minimum cost from the start point to $(x, y)$ is $d$. Initially, we add $(0, \textit{startX}, \textit{startY})$ to the queue.

In each step, we take out the first element $(d, x, y)$ in the queue, at this time we can update the answer, that is $\textit{ans} = \min(\textit{ans}, d + \textit{dist}(x, y, \textit{targetX}, \textit{targetY}))$. Then we enumerate all special paths $(x_1, y_1) \rightarrow (x_2, y_2)$ and add $(d + \textit{dist}(x, y, x_1, y_1) + \textit{cost}, x_2, y_2)$ to the queue.

Finally, when the queue is empty, we can get the answer.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(n^2)$, where $n$ is the number of special paths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 start, target 与特殊路"]) --> A["小根堆放入 (0, startX, startY)"]
    A --> B{"堆非空且未访问?"}
    B -->|"否"| Z(["返回最小代价 ans"])
    B -->|"是"| C["弹出最小状态 (d, x, y) 并标记访问"]
    C --> D["用 d + 到终点曼哈顿距离更新 ans"]
    D --> E["遍历特殊路: d + 到入口距离 + 路费入堆"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2662 Minimum Cost of a Path With Special Roads.js](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/
 */

/**
 * @param {number[]} start
 * @param {number[]} target
 * @param {number[][]} specialRoads
 * @return {number}
 */
function minimumCost(start, target, specialRoads) {
    const dist = (x1, y1, x2, y2)=>{
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    };
    const q = new Heap((a, b)=>a[0] - b[0]);
    q.push([
        0,
        start[0],
        start[1]
    ]);
    const n = 1000000;
    const vis = new Set();
    let ans = 1 << 30;
    while(q.size()){
        const [d, x, y] = q.pop();
        const k = x * n + y;
        if (vis.has(k)) {
            continue;
        }
        vis.add(k);
        ans = Math.min(ans, d + dist(x, y, target[0], target[1]));
        for (const [x1, y1, x2, y2, cost] of specialRoads){
            q.push([
                d + dist(x, y, x1, y1) + cost,
                x2,
                y2
            ]);
        }
    }
    return ans;
}
class Heap {
    data;
    lt;
    constructor(data = [], compare = (lhs, rhs)=>lhs < rhs ? -1 : lhs > rhs ? 1 : 0){
        if (typeof data === 'function') {
            compare = data;
            data = [];
        }
        this.data = [
            null,
            ...data
        ];
        this.lt = (i, j)=>compare(this.data[i], this.data[j]) < 0;
        for(let i = this.size(); i > 0; i--)this.heapify(i);
    }
    size() {
        return this.data.length - 1;
    }
    push(v) {
        this.data.push(v);
        let i = this.size();
        while(i >> 1 !== 0 && this.lt(i, i >> 1))this.swap(i, i >>= 1);
    }
    pop() {
        this.swap(1, this.size());
        const top = this.data.pop();
        this.heapify(1);
        return top;
    }
    top() {
        return this.data[1];
    }
    heapify(i) {
        while(true){
            let min = i;
            const [l, r, n] = [
                i * 2,
                i * 2 + 1,
                this.data.length
            ];
            if (l < n && this.lt(l, min)) min = l;
            if (r < n && this.lt(r, min)) min = r;
            if (min !== i) {
                this.swap(i, min);
                i = min;
            } else break;
        }
    }
    clear() {
        this.data = [
            null
        ];
    }
    swap(i, j) {
        const d = this.data;
        [d[i], d[j]] = [
            d[j],
            d[i]
        ];
    }
}
```

### Go

> 源码：[2662 Minimum Cost of a Path With Special Roads.go](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/

func minimumCost(start []int, target []int, specialRoads [][]int) int {
	ans := 1 << 30
	const n int = 1e6
	pq := hp{{0, start[0], start[1]}}
	vis := map[int]bool{}
	for len(pq) > 0 {
		p := pq[0]
		heap.Pop(&pq)
		d, x, y := p.d, p.x, p.y
		if vis[x*n+y] {
			continue
		}
		vis[x*n+y] = true
		ans = min(ans, d+dist(x, y, target[0], target[1]))
		for _, r := range specialRoads {
			x1, y1, x2, y2, cost := r[0], r[1], r[2], r[3], r[4]
			heap.Push(&pq, tuple{d + dist(x, y, x1, y1) + cost, x2, y2})
		}
	}
	return ans
}

func dist(x1, y1, x2, y2 int) int {
	return abs(x1-x2) + abs(y1-y2)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

type tuple struct {
	d, x, y int
}
type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].d < h[j].d }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2662 Minimum Cost of a Path With Special Roads.rs](./2662%20Minimum%20Cost%20of%20a%20Path%20With%20Special%20Roads.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/

impl Solution {
    pub fn minimum_cost(start: Vec<i32>, target: Vec<i32>, special_roads: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2662](https://leetcode.cn/problems/minimum-cost-of-a-path-with-special-roads/description/) · [LeetCode #2662](https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/)。
