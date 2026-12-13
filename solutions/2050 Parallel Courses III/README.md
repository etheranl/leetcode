# [2050. 并行课程 III (Parallel Courses III)](https://leetcode.cn/problems/parallel-courses-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`动态规划`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/parallel-courses-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/parallel-courses-iii/description/) | 源码：[JavaScript](./2050%20Parallel%20Courses%20III.js) · [Go](./2050%20Parallel%20Courses%20III.go) · [Rust](./2050%20Parallel%20Courses%20III.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示有&nbsp;<code>n</code>&nbsp;节课，课程编号从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;。同时给你一个二维整数数组&nbsp;<code>relations</code>&nbsp;，其中&nbsp;<code>relations[j] = [prevCourse<sub>j</sub>, nextCourse<sub>j</sub>]</code>&nbsp;，表示课程&nbsp;<code>prevCourse<sub>j</sub></code>&nbsp;必须在课程&nbsp;<code>nextCourse<sub>j</sub></code>&nbsp;<strong>之前</strong>&nbsp;完成（先修课的关系）。同时给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>time</code>&nbsp;，其中&nbsp;<code>time[i]</code>&nbsp;表示完成第&nbsp;<code>(i+1)</code>&nbsp;门课程需要花费的 <strong>月份</strong>&nbsp;数。</p>

<p>请你根据以下规则算出完成所有课程所需要的 <strong>最少</strong>&nbsp;月份数：</p>

<ul>
	<li>如果一门课的所有先修课都已经完成，你可以在 <strong>任意</strong>&nbsp;时间开始这门课程。</li>
	<li>你可以&nbsp;<strong>同时</strong>&nbsp;上&nbsp;<strong>任意门课程</strong>&nbsp;。</li>
</ul>

<p>请你返回完成所有课程所需要的 <strong>最少</strong>&nbsp;月份数。</p>

<p><strong>注意：</strong>测试数据保证一定可以完成所有课程（也就是先修课的关系构成一个有向无环图）。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1:</strong></p>

<p><strong><img alt="" src="./images/ex1.png" style="width: 392px; height: 232px;"></strong></p>

<pre><strong>输入：</strong>n = 3, relations = [[1,3],[2,3]], time = [3,2,5]
<b>输出：</b>8
<b>解释：</b>上图展示了输入数据所表示的先修关系图，以及完成每门课程需要花费的时间。
你可以在月份 0 同时开始课程 1 和 2 。
课程 1 花费 3 个月，课程 2 花费 2 个月。
所以，最早开始课程 3 的时间是月份 3 ，完成所有课程所需时间为 3 + 5 = 8 个月。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/ex2.png" style="width: 500px; height: 365px;"></strong></p>

<pre><b>输入：</b>n = 5, relations = [[1,5],[2,5],[3,5],[3,4],[4,5]], time = [1,2,3,4,5]
<b>输出：</b>12
<b>解释：</b>上图展示了输入数据所表示的先修关系图，以及完成每门课程需要花费的时间。
你可以在月份 0 同时开始课程 1 ，2 和 3 。
在月份 1，2 和 3 分别完成这三门课程。
课程 4 需在课程 3 之后开始，也就是 3 个月后。课程 4 在 3 + 4 = 7 月完成。
课程 5 需在课程 1，2，3 和 4 之后开始，也就是在 max(1,2,3,7) = 7 月开始。
所以完成所有课程所需的最少时间为 7 + 5 = 12 个月。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= relations.length &lt;= min(n * (n - 1) / 2, 5 * 10<sup>4</sup>)</code></li>
	<li><code>relations[j].length == 2</code></li>
	<li><code>1 &lt;= prevCourse<sub>j</sub>, nextCourse<sub>j</sub> &lt;= n</code></li>
	<li><code>prevCourse<sub>j</sub> != nextCourse<sub>j</sub></code></li>
	<li>所有的先修课程对&nbsp;<code>[prevCourse<sub>j</sub>, nextCourse<sub>j</sub>]</code>&nbsp;都是 <strong>互不相同</strong>&nbsp;的。</li>
	<li><code>time.length == n</code></li>
	<li><code>1 &lt;= time[i] &lt;= 10<sup>4</sup></code></li>
	<li>先修课程图是一个有向无环图。</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序 + 动态规划

> **思考**
>
> 课程带先修关系与学时，完成时间为最长依赖链上的学时和。 $n \le 5 \times 10^4$，不能枚举路径。入度为零的课可立即开始，其完成时间为自身学时。
>
> 拓扑序下， $f[j] = \max(f[j], f[i]+\textit{time}[j])$，即所有先修都结束后再学 $j$。答案为所有 $f$ 的最大。
>
> 队列处理入度，保证每个点在先修齐全后更新一次。

我们首先根据给定的先修课程关系，构建出一个有向无环图，对该图进行拓扑排序，然后根据拓扑排序的结果，使用动态规划求出完成所有课程所需要的最少时间。

我们定义以下几个数据结构或变量：

- 邻接表 $g$ 存储有向无环图，同时使用一个数组 $\textit{indeg}$ 存储每个节点的入度；
- 队列 $q$ 存储所有入度为 $0$ 的节点；
- 数组 $f$ 存储每个节点的最早完成时间，初始时 $f[i] = 0$；
- 变量 $\textit{ans}$ 记录最终的答案，初始时 $\textit{ans} = 0$；

当 $q$ 非空时，依次取出队首节点 $i$，遍历 $g[i]$ 中的每个节点 $j$，更新 $f[j] = \max(f[j], f[i] + \textit{time}[j])$，同时更新 $\textit{ans} = \max(\textit{ans}, f[j])$，并将 $j$ 的入度减 $1$，如果此时 $j$ 的入度为 $0$，则将 $j$ 加入队列 $q$ 中；

最终返回 $\textit{ans}$。

时间复杂度 $O(m + n)$，空间复杂度 $O(m + n)$。其中 $m$ 是数组 $\textit{relations}$ 的长度。

## Solution Explanation (English)

### Solution 1: Topological Sorting + Dynamic Programming

> **Thinking**
>
> Courses have prerequisites and durations; the finish time is the heaviest path in the DAG. With $n \le 5 \times 10^4$ we cannot list paths. Sources start immediately and finish in their own $\textit{time}$.
>
> In topological order, $f[j] = \max(f[j], f[i]+\textit{time}[j])$ once every predecessor $i$ is done. The answer is the maximum $f$.
>
> A queue of zero in-degree nodes updates each course only after all prerequisites.

First, we construct a directed acyclic graph based on the given prerequisite course relationships, perform topological sorting on this graph, and then use dynamic programming to find the minimum time required to complete all courses according to the results of the topological sorting.

We define the following data structures or variables:

- Adjacency list $g$ stores the directed acyclic graph, and an array $\textit{indeg}$ stores the in-degree of each node;
- Queue $q$ stores all nodes with an in-degree of $0$;
- Array $f$ stores the earliest completion time of each node, initially $f[i] = 0$;
- Variable $\textit{ans}$ records the final answer, initially $\textit{ans} = 0$;

When $q$ is not empty, take out the head node $i$ in turn, traverse each node $j$ in $g[i]$, update $f[j] = \max(f[j], f[i] + \textit{time}[j])$, update $\textit{ans} = \max(\textit{ans}, f[j])$ at the same time, and reduce the in-degree of $j$ by $1$. If the in-degree of $j$ is $0$ at this time, add $j$ to the queue $q$;

Finally, return $\textit{ans}$.

The time complexity is $O(m + n)$, and the space complexity is $O(m + n)$, where $m$ is the length of the array $\textit{relations}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入课程数 n, 依赖 relations 与学时 time"]) --> A["建有向图并统计入度, 入度为 0 者入队且 f[i] = time[i]"]
    A --> B{"队列非空?"}
    B -->|"是"| C["弹出队首课程 u, 遍历其后续课程 v"]
    C --> D["状态转移 f[v] = max(f[v], f[u] + time[v])"]
    D --> E["入度 indeg[v] 减 1, 若归零则入队"]
    E --> B
    B -->|"否"| Z(["返回所有 f[i] 的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2050 Parallel Courses III.js](./2050%20Parallel%20Courses%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/parallel-courses-iii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number[]} time
 * @return {number}
 */
function minimumTime(n, relations, time) {
    const g = Array(n).fill(0).map(()=>[]);
    const indeg = Array(n).fill(0);
    for (const [a, b] of relations){
        g[a - 1].push(b - 1);
        ++indeg[b - 1];
    }
    const q = [];
    const f = Array(n).fill(0);
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (indeg[i] === 0) {
            q.push(i);
            f[i] = time[i];
            ans = Math.max(ans, f[i]);
        }
    }
    while(q.length > 0){
        const i = q.shift();
        for (const j of g[i]){
            f[j] = Math.max(f[j], f[i] + time[j]);
            ans = Math.max(ans, f[j]);
            if (--indeg[j] === 0) {
                q.push(j);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2050 Parallel Courses III.go](./2050%20Parallel%20Courses%20III.go)

```go
// @desc see:https://leetcode.com/problems/parallel-courses-iii/description/

func minimumTime(n int, relations [][]int, time []int) int {
	g := make([][]int, n)
	indeg := make([]int, n)
	for _, e := range relations {
		a, b := e[0]-1, e[1]-1
		g[a] = append(g[a], b)
		indeg[b]++
	}
	f := make([]int, n)
	q := []int{}
	ans := 0
	for i, v := range indeg {
		if v == 0 {
			q = append(q, i)
			f[i] = time[i]
			ans = max(ans, time[i])
		}
	}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		for _, j := range g[i] {
			indeg[j]--
			if indeg[j] == 0 {
				q = append(q, j)
			}
			f[j] = max(f[j], f[i]+time[j])
			ans = max(ans, f[j])
		}
	}
	return ans
}
```

### Rust

> 源码：[2050 Parallel Courses III.rs](./2050%20Parallel%20Courses%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/parallel-courses-iii/description/

use std::cell::Cell;
use std::mem;

impl Solution {
    pub fn minimum_time(n: i32, relations: Vec<Vec<i32>>, time: Vec<i32>) -> i32 {
        let _ = n;
        let states = time
            .into_iter()
            .map(|x| Cell::new(x.cast_unsigned()))
            .collect::<Vec<_>>();
        let n = states.len();
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for relation in relations {
            let [prev, next] = relation.try_into().ok().unwrap();

            graph[prev.cast_unsigned() as usize - 1].push(next as u16 - 1);
        }

        let mut result = 0;
        let mut stack = Vec::new();

        for node in 0..n {
            let children = &mut graph[node];
            let mut state = &states[node];

            if !children.is_empty() {
                let mut max = 0;
                let mut iter = mem::take(children).into_iter();

                loop {
                    loop {
                        if let Some(child) = iter.next() {
                            stack.push((state, max, iter));

                            let node = usize::from(child);
                            let children = &mut graph[node];

                            state = &states[node];

                            if !children.is_empty() {
                                max = 0;
                                iter = mem::take(&mut graph[usize::from(child)]).into_iter();

                                continue;
                            }
                        } else {
                            state.set(state.get() + max);
                        }

                        break;
                    }

                    if let Some((top_state, top_max, top_iter)) = stack.pop() {
                        max = top_max.max(state.get());
                        state = top_state;
                        iter = top_iter;
                    } else {
                        break;
                    }
                }
            }

            result = result.max(state.get());
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2050](https://leetcode.cn/problems/parallel-courses-iii/description/) · [LeetCode #2050](https://leetcode.com/problems/parallel-courses-iii/description/)。
