# [4003. 交替方向的最小路径代价 III (Minimum Cost Path with Alternating Directions III)](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`矩阵`、`最短路`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/) | 源码：[JavaScript](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.js) · [Go](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.go) · [Rust](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.rs)

## 题目描述

<p>给你两个整数 <code>m</code> 和 <code>n</code>，表示一个网格的行数和列数。你的目标是到达单元格 <code>(m - 1, n - 1)</code>。同时给你一个二维整数数组 <code>penalty</code>。</p>

<p>进入单元格 <code>(i, j)</code> 的代价为 <code>(i + 1) * (j + 1)</code>。</p>

<p>你从单元格 <code>(0, 0)</code> 开始，最初需要支付其入口代价。进入 <code>(0, 0)</code> 后执行的行动从 1 开始编号。</p>

<p>在每次行动中，你可以移动到一个&nbsp;<strong>相邻&nbsp;</strong>的单元格，或者在当前单元格等待。如果满足以下条件，则移动遵循奇偶性规则：</p>

<ul>
	<li>在&nbsp;<strong>奇数编号&nbsp;</strong>的行动中，你向&nbsp;<strong>右&nbsp;</strong>或向&nbsp;<strong>下&nbsp;</strong>移动。</li>
	<li>在&nbsp;<strong>偶数编号&nbsp;</strong>的行动中，你向&nbsp;<strong>左&nbsp;</strong>或向&nbsp;<strong>上&nbsp;</strong>移动。</li>
</ul>

<p>行动的代价由以下方式决定：</p>

<ul>
	<li>如果你遵循奇偶性规则移动，只需支付目标单元格的入口代价。</li>
	<li>如果你在&nbsp;<strong>违反&nbsp;</strong>奇偶性规则的方向上移动，支付目标单元格的入口代价加上 <code>penalty[i][j]</code>，其中 <code>(i, j)</code> 是你移动前所在的单元格。</li>
	<li>如果你在单元格 <code>(i, j)</code> 中<strong>等待</strong>，支付 <code>penalty[i][j]</code>。</li>
</ul>

<p>在每次移动或等待之后，行动编号增加 1。因此，无论是否支付了惩罚代价，所需遵循的奇偶性规则在每次行动后都会交替改变。</p>

<p>返回到达 <code>(m - 1, n - 1)</code> 所需的&nbsp;<strong>最小&nbsp;</strong>总代价。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 2, n = 2, penalty = [[5,3],[1,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>最优路径为：</p>

<ul>
	<li>从单元格 <code>(0, 0)</code> 开始，入口代价为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>行动 1</strong>：向下移动到单元格 <code>(1, 0)</code>，入口代价为 <code>(1 + 1) * (0 + 1) = 2</code>。</li>
	<li><strong>行动 2</strong>：向右移动到单元格 <code>(1, 1)</code>，入口代价为 <code>(1 + 1) * (1 + 1) = 4</code>，因为违反了偶数奇偶性规则，额外代价为 <code>penalty[1][0] = 1</code>。</li>
</ul>

<p>因此，总代价为 <code>1 + 2 + 4 + 1 = 8</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 2, n = 2, penalty = [[0,7],[3,2]]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>最优路径为：</p>

<ul>
	<li>从单元格 <code>(0, 0)</code> 开始，入口代价为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>行动 1</strong>：在单元格 <code>(0, 0)</code> 等待，额外代价为 <code>penalty[0][0] = 0</code>，将奇偶性翻转为偶数。</li>
	<li><strong>行动 2</strong>：向右移动到单元格 <code>(0, 1)</code>，入口代价为 <code>(0 + 1) * (1 + 1) = 2</code>，因为违反了偶数奇偶性规则，额外代价为 <code>penalty[0][0] = 0</code>。</li>
	<li><strong>行动 3</strong>：向下移动到单元格 <code>(1, 1)</code>，入口代价为 <code>(1 + 1) * (1 + 1) = 4</code>。</li>
</ul>

<p>因此，总代价为 <code>1 + 0 + 2 + 0 + 4 = 7</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">m = 2, n = 3, penalty = [[8,0,9],[7,4,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>最优路径为：</p>

<ul>
	<li>从单元格 <code>(0, 0)</code> 开始，入口代价为 <code>(0 + 1) * (0 + 1) = 1</code>。</li>
	<li><strong>行动 1</strong>：向右移动到单元格 <code>(0, 1)</code>，入口代价为 <code>(0 + 1) * (1 + 1) = 2</code>。</li>
	<li><strong>行动 2</strong>：向右移动到单元格 <code>(0, 2)</code>，入口代价为 <code>(0 + 1) * (2 + 1) = 3</code>，因为违反了偶数奇偶性规则，额外代价为 <code>penalty[0][1] = 0</code>。</li>
	<li><strong>行动 3</strong>：向下移动到单元格 <code>(1, 2)</code>，入口代价为 <code>(1 + 1) * (2 + 1) = 6</code>。</li>
</ul>

<p>因此，总代价为 <code>1 + 2 + 3 + 0 + 6 = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>penalty.length == m</code></li>
	<li><code>penalty[i].length == n</code></li>
	<li><code>0 &lt;= penalty[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：Dijkstra

> **思考**
>
> 格子上既可移动也可原地等待，下一步的行列奇偶会翻转，且移动代价还取决于方向是否与当前奇偶相符。 $mn\le 10^5$，若只按格子做分层递推，难以同时处理「等待改奇偶」与「方向不匹配时额外罚款」。
>
> 把位置与「下一步是奇步还是偶步」合成状态后，等待与四向移动都成为非负权边：等待只付 $\textit{penalty}$ 并翻转奇偶；移动则加上目标格代价，并在方向与当前奇偶不一致时再付一次罚款。
>
> 该状态图上的最短路即首次到达终点的最小代价，用 Dijkstra 求解。

进入格子 $(i, j)$ 的代价为 $(i+1)(j+1)$。行动编号从 $1$ 起：奇数行动应向右或向下，偶数行动应向左或向上；也可在原地等待。不遵循奇偶性规则的移动需额外支付当前格的 $\textit{penalty}$，等待同样支付 $\textit{penalty}$。每次行动后奇偶性翻转。

用状态 $(i, j, k)$ 表示位于 $(i, j)$、下一次行动奇偶性为 $k$（ $k = 1$ 表示奇数行动， $k = 0$ 表示偶数行动）时的最小代价。起点为 $(0, 0, 1)$，初始代价为 $1$。

从当前状态可：

- **等待**：代价增加 $\textit{penalty}[i][j]$，奇偶性翻转；
- **移动**：枚举四个方向，代价增加目标格入口费用；若方向与当前奇偶性不符，再加 $\textit{penalty}[i][j]$，到达新格后奇偶性翻转。

对状态图跑 Dijkstra，首次弹出终点 $(m-1, n-1)$ 即为答案。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Dijkstra

> **Thinking**
>
> A cell allows both a move and a wait. The parity of the next step flips, and a move's cost depends on whether its direction matches that parity. On $mn\le 10^5$, a recurrence over cells alone does not cleanly capture waiting and the direction penalty together.
>
> Pairing position with the next-step parity turns waits and the four moves into nonnegative edges: a wait pays $\textit{penalty}$ and flips parity; a move adds the destination cost and, if the direction mismatches the current parity, the same penalty.
>
> The shortest path in this state graph is the first time we reach the destination, which Dijkstra computes.

The cost to enter cell $(i, j)$ is $(i+1)(j+1)$. Actions are numbered from $1$: on odd actions you should move right or down, and on even actions left or up; you may also wait in place. Moving against the parity rule costs an extra $\textit{penalty}$ of the current cell, and waiting also costs $\textit{penalty}$. After every action the required parity flips.

Use state $(i, j, k)$ for the minimum cost of being at $(i, j)$ when the next action has parity $k$ ($k = 1$ for an odd action, $k = 0$ for an even action). The start is $(0, 0, 1)$ with cost $1$.

From the current state you may:

- **Wait**: add $\textit{penalty}[i][j]$ and flip the parity;
- **Move**: enumerate four directions, add the destination entrance cost; if the direction mismatches the current parity, also add $\textit{penalty}[i][j]$, then flip the parity at the new cell.

Run Dijkstra on this state graph; the first time $(m-1, n-1)$ is popped is the answer.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格尺寸与 penalty"]) --> A["状态 (r, c, 奇偶步) 入小根堆"]
    A --> B{"弹出最小代价状态到达终点?"}
    B -->|"是"| Z(["返回当前最小路径代价"])
    B -->|"否"| C["扩展原地等待边: 代价+penalty 并翻转奇偶"]
    C --> D["扩展四向移动边: 方向不符则附加罚款"]
    D --> E["松弛最短路 dist 并压入堆中"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4003 Minimum Cost Path with Alternating Directions III.js](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} penalty
 * @return {number}
 */
function minCost(m, n, penalty) {
    const dist = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>[
                Infinity,
                Infinity
            ]));
    dist[0][0][1] = 1;
    const pq = _minPQ((x)=>x[0]);
    pq.enqueue([
        1,
        0,
        0,
        1
    ]);
    const dirs = [
        [
            -1,
            0
        ],
        [
            0,
            1
        ],
        [
            0,
            -1
        ],
        [
            1,
            0
        ]
    ];
    while(!pq.isEmpty()){
        const [d, i, j, k] = pq.dequeue();
        if (i === m - 1 && j === n - 1) {
            return d;
        }
        if (d > dist[i][j][k]) {
            continue;
        }
        const p = penalty[i][j];
        let nd = d + p;
        if (nd < dist[i][j][k ^ 1]) {
            dist[i][j][k ^ 1] = nd;
            pq.enqueue([
                nd,
                i,
                j,
                k ^ 1
            ]);
        }
        for(let idx = 0; idx < 4; idx++){
            const [dx, dy] = dirs[idx];
            const x = i + dx;
            const y = j + dy;
            if (0 <= x && x < m && 0 <= y && y < n) {
                nd = d + (x + 1) * (y + 1) + (idx & 1 ^ k) * p;
                if (nd < dist[x][y][k ^ 1]) {
                    dist[x][y][k ^ 1] = nd;
                    pq.enqueue([
                        nd,
                        x,
                        y,
                        k ^ 1
                    ]);
                }
            }
        }
    }
    return -1;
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
function _minPQ(fn) { return new _PQ((a, b) => fn(a) - fn(b)); }
```

### Go

> 源码：[4003 Minimum Cost Path with Alternating Directions III.go](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/

const inf int64 = 1 << 60

type tuple struct {
	d    int64
	i, j int
	k    int
}

type hp []tuple

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].d < h[j].d }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *hp) Push(x any) {
	*h = append(*h, x.(tuple))
}

func (h *hp) Pop() any {
	a := *h
	v := a[len(a)-1]
	*h = a[:len(a)-1]
	return v
}

func minCost(m int, n int, penalty [][]int) int64 {
	dist := make([][][]int64, m)
	for i := range dist {
		dist[i] = make([][]int64, n)
		for j := range dist[i] {
			dist[i][j] = []int64{inf, inf}
		}
	}
	dist[0][0][1] = 1

	pq := hp{{1, 0, 0, 1}}
	heap.Init(&pq)

	dirs := [][2]int{{-1, 0}, {0, 1}, {0, -1}, {1, 0}}

	for pq.Len() > 0 {
		cur := heap.Pop(&pq).(tuple)
		d, i, j, k := cur.d, cur.i, cur.j, cur.k

		if i == m-1 && j == n-1 {
			return d
		}
		if d > dist[i][j][k] {
			continue
		}

		p := penalty[i][j]

		nd := d + int64(p)
		if nd < dist[i][j][k^1] {
			dist[i][j][k^1] = nd
			heap.Push(&pq, tuple{nd, i, j, k ^ 1})
		}

		for idx, dir := range dirs {
			x, y := i+dir[0], j+dir[1]
			if 0 <= x && x < m && 0 <= y && y < n {
				nd = d + int64((x+1)*(y+1)+((idx&1)^k)*p)
				if nd < dist[x][y][k^1] {
					dist[x][y][k^1] = nd
					heap.Push(&pq, tuple{nd, x, y, k ^ 1})
				}
			}
		}
	}

	return -1
}
```

### Rust

> 源码：[4003 Minimum Cost Path with Alternating Directions III.rs](./4003%20Minimum%20Cost%20Path%20with%20Alternating%20Directions%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_cost(m: i32, n: i32, penalty: Vec<Vec<i32>>) -> i64 {
        const INF: i64 = 1 << 60;
        let (m, n) = (m as usize, n as usize);
        let mut dist = vec![vec![[INF; 2]; n]; m];
        dist[0][0][1] = 1;

        let mut pq = BinaryHeap::new();
        pq.push(Reverse((1i64, 0usize, 0usize, 1usize)));

        const DIRS: [(isize, isize); 4] = [(-1, 0), (0, 1), (0, -1), (1, 0)];

        while let Some(Reverse((d, i, j, k))) = pq.pop() {
            if i == m - 1 && j == n - 1 {
                return d;
            }
            if d > dist[i][j][k] {
                continue;
            }

            let p = penalty[i][j] as i64;
            let nd = d + p;
            if nd < dist[i][j][k ^ 1] {
                dist[i][j][k ^ 1] = nd;
                pq.push(Reverse((nd, i, j, k ^ 1)));
            }

            for (idx, &(di, dj)) in DIRS.iter().enumerate() {
                let x = i as isize + di;
                let y = j as isize + dj;
                if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                    let (xu, yu) = (x as usize, y as usize);
                    let nd = d + (xu as i64 + 1) * (yu as i64 + 1) + (((idx & 1) ^ k) as i64) * p;
                    if nd < dist[xu][yu][k ^ 1] {
                        dist[xu][yu][k ^ 1] = nd;
                        pq.push(Reverse((nd, xu, yu, k ^ 1)));
                    }
                }
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4003](https://leetcode.cn/problems/minimum-cost-path-with-alternating-directions-iii/description/) · [LeetCode #4003](https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/)。
