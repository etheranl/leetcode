# [1494. 并行课程 II (Parallel Courses II)](https://leetcode.cn/problems/parallel-courses-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`动态规划`、`位掩码`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/parallel-courses-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/parallel-courses-ii/description/) | 源码：[JavaScript](./1494%20Parallel%20Courses%20II.js) · [Go](./1494%20Parallel%20Courses%20II.go) · [Rust](./1494%20Parallel%20Courses%20II.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;表示某所大学里课程的数目，编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;，数组&nbsp;<code>relations</code>&nbsp;中，&nbsp;<code>relations[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp; 表示一个先修课的关系，也就是课程&nbsp;<code>x<sub>i</sub></code>&nbsp;必须在课程&nbsp;<code>y<sub>i</sub></code><sub>&nbsp;</sub>之前上。同时你还有一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>在一个学期中，你 <strong>最多</strong>&nbsp;可以同时上 <code>k</code>&nbsp;门课，前提是这些课的先修课在之前的学期里已经上过了。</p>

<p>请你返回上完所有课最少需要多少个学期。题目保证一定存在一种上完所有课的方式。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/leetcode_parallel_courses_1.png" style="height: 164px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 4, relations = [[2,1],[3,1],[1,4]], k = 2
<strong>输出：</strong>3 
<strong>解释：</strong>上图展示了题目输入的图。在第一个学期中，我们可以上课程 2 和课程 3 。然后第二个学期上课程 1 ，第三个学期上课程 4 。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/leetcode_parallel_courses_2.png" style="height: 234px; width: 300px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 5, relations = [[2,1],[3,1],[4,1],[1,5]], k = 2
<strong>输出：</strong>4 
<strong>解释：</strong>上图展示了题目输入的图。一个最优方案是：第一学期上课程 2 和 3，第二学期上课程 4 ，第三学期上课程 1 ，第四学期上课程 5 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 11, relations = [], k = 2
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 15</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
	<li><code>0 &lt;=&nbsp;relations.length &lt;= n * (n-1) / 2</code></li>
	<li><code>relations[i].length == 2</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= n</code></li>
	<li><code>x<sub>i</sub> != y<sub>i</sub></code></li>
	<li>所有先修关系都是不同的，也就是说&nbsp;<code>relations[i] != relations[j]</code>&nbsp;。</li>
	<li>题目输入的图是个有向无环图。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + BFS + 子集枚举

> **思考**
>
> $n\le 15$，每学期至多修 $k$ 门且须满足先修。状态是已修课程的二进制集合，边权均为 $1$，最短学期数即 BFS 层数。
>
> 当前可修的是先修已全部完成且尚未修的课。若不超过 $k$ 门则全部修；否则枚举恰好 $k$ 门的子集入队。终点为除 $0$ 号空位外的全 $1$。

我们用数组 $d[i]$ 表示课程 $i$ 的先修课程的集合。由于数据规模 $n\lt 15$，我们可以用一个整数的二进制位（状态压缩）来表示集合，其中第 $j$ 位为 $1$ 表示课程 $j$ 是课程 $i$ 的先修课程。

我们用一个状态变量 $\textit{cur}$ 表示当前已经上过的课程的集合，初始时 $\textit{cur}=0$。如果 $\textit{cur}=2^{n+1}-2$，表示所有课程都上过了，返回当前学期即可。

如果课程 $i$ 的先修课程 $d[i]$ 的集合是 $\textit{cur}$ 的子集，说明课程 $i$ 可以上。这样我们可以找到当前 $\textit{cur}$ 状态的下一个状态 $\textit{nxt}$，表示后续学期可以上的课程集合。

如果 $\textit{nxt}$ 的二进制表示中 $1$ 的个数小于等于 $k$，说明后续学期可以上的课程数不超过 $k$，我们就可以将 $\textit{nxt}$ 加入队列中。否则，说明后续学期可以上的课程数超过 $k$，那么我们就应该从后续可以上的课程中选择 $k$ 门课程，这样才能保证后续学期可以上的课程数不超过 $k$。我们可以枚举 $\textit{nxt}$ 的所有子集，将子集加入队列中。

时间复杂度 $O(3^n)$，空间复杂度 $O(2^n)$。其中 $n$ 是题目给定的课程数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 15$. At most $k$ courses per term, prerequisites respected. A bit mask is the set of finished courses; BFS gives the fewest terms.
>
> A course is ready when all its prerequisite bits are on. If at most $k$ are ready, take them all; otherwise enqueue every $k$-subset. The target is all courses bits set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, relations, k"]) --> A["状压各课先修掩码 d[i]，BFS 队列初始化 (0, 0)"]
    A --> B["弹出当前已修掩码 cur 与学期数 t"]
    B --> C["找出先修已满足且未修的可修集 avail"]
    C --> D{"avail 课程数 ≤ k?"}
    D -->|"是"| E["全部选修后将新状态入队并判重"]
    D -->|"否"| F["枚举恰好 k 门的子集依次入队并判重"]
    E --> Z(["到达全修状态返回 t + 1"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1494 Parallel Courses II.js](./1494%20Parallel%20Courses%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/parallel-courses-ii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number} k
 * @return {number}
 */
function minNumberOfSemesters(n, relations, k) {
    const d = Array(n + 1).fill(0);
    for (const [x, y] of relations){
        d[y] |= 1 << x;
    }
    const q = [
        [
            0,
            0
        ]
    ];
    const vis = new Set([
        0
    ]);
    while(q.length){
        const [cur, t] = q.shift();
        if (cur === (1 << n + 1) - 2) {
            return t;
        }
        let nxt = 0;
        for(let i = 1; i <= n; ++i){
            if ((cur & d[i]) === d[i]) {
                nxt |= 1 << i;
            }
        }
        nxt ^= cur;
        if (bitCount(nxt) <= k) {
            if (!vis.has(nxt | cur)) {
                vis.add(nxt | cur);
                q.push([
                    nxt | cur,
                    t + 1
                ]);
            }
        } else {
            const x = nxt;
            while(nxt > 0){
                if (bitCount(nxt) === k && !vis.has(nxt | cur)) {
                    vis.add(nxt | cur);
                    q.push([
                        nxt | cur,
                        t + 1
                    ]);
                }
                nxt = nxt - 1 & x;
            }
        }
    }
    return 0;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[1494 Parallel Courses II.go](./1494%20Parallel%20Courses%20II.go)

```go
// @desc see:https://leetcode.com/problems/parallel-courses-ii/description/

func minNumberOfSemesters(n int, relations [][]int, k int) int {
	d := make([]int, n+1)
	for _, e := range relations {
		d[e[1]] |= 1 << e[0]
	}
	type pair struct{ v, t int }
	q := []pair{pair{0, 0}}
	vis := map[int]bool{0: true}
	for len(q) > 0 {
		p := q[0]
		q = q[1:]
		cur, t := p.v, p.t
		if cur == (1<<(n+1))-2 {
			return t
		}
		nxt := 0
		for i := 1; i <= n; i++ {
			if (cur & d[i]) == d[i] {
				nxt |= 1 << i
			}
		}
		nxt ^= cur
		if bits.OnesCount(uint(nxt)) <= k {
			if !vis[nxt|cur] {
				vis[nxt|cur] = true
				q = append(q, pair{nxt | cur, t + 1})
			}
		} else {
			x := nxt
			for nxt > 0 {
				if bits.OnesCount(uint(nxt)) == k && !vis[nxt|cur] {
					vis[nxt|cur] = true
					q = append(q, pair{nxt | cur, t + 1})
				}
				nxt = (nxt - 1) & x
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[1494 Parallel Courses II.rs](./1494%20Parallel%20Courses%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/parallel-courses-ii/description/

struct Context<'a> {
    graph: &'a [u16],
    cache: &'a mut [u8],
    k: u8,
}

impl Solution {
    fn combinations(mut bits: u16, mut n: u8, k: u8, base: u16, f: &mut impl FnMut(u16)) {
        if k == 0 {
            f(base);
        } else {
            let next_k = k - 1;

            loop {
                let bit = bits.isolate_lowest_one();

                bits ^= bit;
                n -= 1;

                Self::combinations(bits, n, next_k, base | bit, f);

                if n == next_k {
                    break;
                }
            }
        }
    }

    fn dfs(context: &mut Context, nodes: u16, nodes_count: u8) -> u8 {
        if nodes == 0 {
            0
        } else {
            let mut candidate = context.cache[usize::from(nodes)];

            if candidate == u8::MAX {
                // Find nodes that has no in degrees.

                let mut start_nodes = nodes;
                let mut iter = nodes;

                loop {
                    let node = iter.trailing_zeros();
                    let node_bit = 1 << node;

                    start_nodes &= context.graph[node as usize];

                    iter ^= node_bit;

                    if iter == 0 {
                        break;
                    }
                }

                // Iterate all combinations.

                let start_nodes_count = start_nodes.count_ones() as u8;

                if start_nodes_count <= context.k {
                    // We have enough parallelism to select all nodes.

                    candidate = Self::dfs(context, nodes & !start_nodes, nodes_count - start_nodes_count);
                } else {
                    // We have to choose `k` nodes out of `start_nodes_count` nodes.

                    let next_nodes_count = nodes_count - context.k;

                    Self::combinations(start_nodes, start_nodes_count, context.k, 0, &mut |start_nodes| {
                        candidate = candidate.min(Self::dfs(context, nodes & !start_nodes, next_nodes_count));
                    });
                }

                candidate += 1;

                context.cache[usize::from(nodes)] = candidate;
            }

            candidate
        }
    }

    pub fn min_number_of_semesters(n: i32, relations: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = n as u8;
        let mut graph = vec![0; usize::from(n)].into_boxed_slice();

        for relation in relations {
            let [from, to] = relation.try_into().ok().unwrap();

            graph[from.cast_unsigned() as usize - 1] |= 1 << (to - 1);
        }

        // Pre-invert children so we don’t need to invert them later on.

        for children in &mut *graph {
            *children = !*children;
        }

        let mut cache = vec![u8::MAX; 1 << n].into_boxed_slice();

        // DFS.

        let mut context = Context {
            graph: &graph,
            cache: &mut cache,
            k: k as _,
        };

        i32::from(Self::dfs(&mut context, (1 << n) - 1, n))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1494](https://leetcode.cn/problems/parallel-courses-ii/description/) · [LeetCode #1494](https://leetcode.com/problems/parallel-courses-ii/description/)。
