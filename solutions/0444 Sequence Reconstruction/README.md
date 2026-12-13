# [444. 序列重建 (Sequence Reconstruction) 🔒](https://leetcode.cn/problems/sequence-reconstruction/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/sequence-reconstruction/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sequence-reconstruction/description/) | 源码：[JavaScript](./444%20Sequence%20Reconstruction.js) · [Go](./444%20Sequence%20Reconstruction.go) · [Rust](./444%20Sequence%20Reconstruction.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，其中 <code>nums</code> 是范围为 <code>[1，n]</code> 的整数的排列。还提供了一个 2D 整数数组&nbsp;<code>sequences</code>&nbsp;，其中&nbsp;<code>sequences[i]</code>&nbsp;是&nbsp;<code>nums</code>&nbsp;的子序列。<br />
检查 <code>nums</code> 是否是唯一的最短&nbsp;<strong>超序列</strong> 。最短 <strong>超序列</strong> 是 <strong>长度最短</strong> 的序列，并且所有序列&nbsp;<code>sequences[i]</code>&nbsp;都是它的子序列。对于给定的数组&nbsp;<code>sequences</code>&nbsp;，可能存在多个有效的 <strong>超序列</strong> 。</p>

<ul>
	<li>例如，对于&nbsp;<code>sequences = [[1,2],[1,3]]</code>&nbsp;，有两个最短的 <strong>超序列</strong> ，<code>[1,2,3]</code> 和 <code>[1,3,2]</code> 。</li>
	<li>而对于&nbsp;<code>sequences = [[1,2],[1,3],[1,2,3]]</code>&nbsp;，唯一可能的最短 <strong>超序列</strong> 是 <code>[1,2,3]</code> 。<code>[1,2,3,4]</code> 是可能的超序列，但不是最短的。</li>
</ul>

<p><em>如果 <code>nums</code> 是序列的唯一最短 <strong>超序列</strong> ，则返回 <code>true</code> ，否则返回 <code>false</code> 。</em><br />
<strong>子序列</strong> 是一个可以通过从另一个序列中删除一些元素或不删除任何元素，而不改变其余元素的顺序的序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], sequences = [[1,2],[1,3]]
<strong>输出：</strong>false
<strong>解释：</strong>有两种可能的超序列：[1,2,3]和[1,3,2]。
序列 [1,2] 是[<u><strong>1,2</strong></u>,3]和[<u><strong>1</strong></u>,3,<u><strong>2</strong></u>]的子序列。
序列 [1,3] 是[<u><strong>1</strong></u>,2,<u><strong>3</strong></u>]和[<u><strong>1,3</strong></u>,2]的子序列。
因为 nums 不是唯一最短的超序列，所以返回false。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], sequences = [[1,2]]
<strong>输出：</strong>false
<strong>解释：</strong>最短可能的超序列为 [1,2]。
序列 [1,2] 是它的子序列：[<u><strong>1,2</strong></u>]。
因为 nums 不是最短的超序列，所以返回false。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], sequences = [[1,2],[1,3],[2,3]]
<strong>输出：</strong>true
<strong>解释：</strong>最短可能的超序列为[1,2,3]。
序列 [1,2] 是它的一个子序列：[<strong>1,2</strong>,3]。
序列 [1,3] 是它的一个子序列：[<u><strong>1</strong></u>,2,<u><strong>3</strong></u>]。
序列 [2,3] 是它的一个子序列：[1,<u><strong>2,3</strong></u>]。
因为 nums 是唯一最短的超序列，所以返回true。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>nums</code>&nbsp;是&nbsp;<code>[1, n]</code>&nbsp;范围内所有整数的排列</li>
	<li><code>1 &lt;= sequences.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= sequences[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= sum(sequences[i].length) &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= sequences[i][j] &lt;= n</code></li>
	<li><code>sequences</code>&nbsp;的所有数组都是 <strong>唯一 </strong>的</li>
	<li><code>sequences[i]</code>&nbsp;是&nbsp;<code>nums</code> 的一个子序列</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 要判断 $\textit{nums}$ 是否为所有序列的唯一最短超序列。多个拓扑序意味着超序列不唯一。
>
> 把每个 $\textit{seq}$ 的相邻对建成有向边并统计入度。队列里始终只能有一个入度为 $0$ 的点，才能逐步确定唯一顺序；一旦同时出现两个，返回失败。
>
> 循环结束时队列为空则全部排出，顺序唯一。不必与 $\textit{nums}$ 逐位比较：唯一拓扑序若存在，只能是 $\textit{nums}$（题目保证 $\textit{nums}$ 是 $[1,n]$ 的排列且覆盖）。

我们可以先遍历每个子序列 $\textit{seq}$，对于每个相邻的元素 $a$ 和 $b$，我们在 $a$ 和 $b$ 之间建立一条有向边 $a \to b$。同时统计每个节点的入度，最后将所有入度为 $0$ 的节点加入队列中。

当队列中的节点个数等于 $1$ 时，我们取出队首节点 $i$，将 $i$ 从图中删除，并将 $i$ 的所有相邻节点的入度减 $1$。如果减 $1$ 后相邻节点的入度为 $0$，则将这些节点加入队列中。重复上述操作，直到队列的长度不为 $1$。此时判断队列是否为空，如果不为空，说明有多个最短超序列，返回 `false`；如果为空，说明只有一个最短超序列，返回 `true`。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是节点的个数和边的个数。

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> We must decide whether $\textit{nums}$ is the unique shortest supersequence of the given sequences. Several topological orders would mean several supersequences.
>
> Turn consecutive pairs in each $\textit{seq}$ into directed edges and record indegrees. The queue may hold only one zero-indegree node at a time—two candidates mean the order is not unique.
>
> An empty queue at the end means every node was forced. We need not compare against $\textit{nums}$ position-wise: if a unique order exists, it has to be $\textit{nums}$.

We can first traverse each subsequence $\textit{seq}$. For each pair of adjacent elements $a$ and $b$, we establish a directed edge $a \to b$. At the same time, we count the in-degree of each node, and finally add all nodes with an in-degree of $0$ to the queue.

When the number of nodes in the queue is equal to $1$, we take out the head node $i$, remove $i$ from the graph, and decrease the in-degree of all adjacent nodes of $i$ by $1$. If the in-degree of the adjacent nodes becomes $0$ after decreasing, add these nodes to the queue. Repeat the above operation until the length of the queue is not $1$. At this point, check whether the queue is empty. If it is not empty, it means there are multiple shortest supersequences, return `false`; if it is empty, it means there is only one shortest supersequence, return `true`.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the number of nodes and edges, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入序列 nums 与子序列集 sequences"]) --> A["由 sequences 相邻元素建有向图与入度数组"]
    A --> B["将所有入度为 0 的节点放入队列 q"]
    B --> C{"队列长度刚好等于 1?"}
    C -->|"否"| Z(["若非空则不唯一否则检查遍历总数"])
    C -->|"是"| D["出队节点 u 并核对是否匹配 nums 当前位"]
    D --> E["遍历 u 的后继减少入度并将入度归 0 者入队"]
    E --> C
    Z --> F(["返回是否唯一重建序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[444 Sequence Reconstruction.js](./444%20Sequence%20Reconstruction.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sequence-reconstruction/description/
 */

function sequenceReconstruction(nums, sequences) {
    const n = nums.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const indeg = Array(n).fill(0);
    for (const seq of sequences){
        for(let i = 1; i < seq.length; ++i){
            const [a, b] = [
                seq[i - 1] - 1,
                seq[i] - 1
            ];
            g[a].push(b);
            ++indeg[b];
        }
    }
    const q = indeg.map((v, i)=>v === 0 ? i : -1).filter((v)=>v !== -1);
    while(q.length === 1){
        const i = q.pop();
        for (const j of g[i]){
            if (--indeg[j] === 0) {
                q.push(j);
            }
        }
    }
    return q.length === 0;
}
```

### Go

> 源码：[444 Sequence Reconstruction.go](./444%20Sequence%20Reconstruction.go)

```go
// @desc see:https://leetcode.com/problems/sequence-reconstruction/description/

func sequenceReconstruction(nums []int, sequences [][]int) bool {
	n := len(nums)
	indeg := make([]int, n)
	g := make([][]int, n)
	for _, seq := range sequences {
		for i, b := range seq[1:] {
			a := seq[i] - 1
			b -= 1
			g[a] = append(g[a], b)
			indeg[b]++
		}
	}
	q := []int{}
	for i, x := range indeg {
		if x == 0 {
			q = append(q, i)
		}
	}
	for len(q) == 1 {
		i := q[0]
		q = q[1:]
		for _, j := range g[i] {
			indeg[j]--
			if indeg[j] == 0 {
				q = append(q, j)
			}
		}
	}
	return len(q) == 0
}
```

### Rust

> 源码：[444 Sequence Reconstruction.rs](./444%20Sequence%20Reconstruction.rs)

```rust
// @desc see:https://leetcode.com/problems/sequence-reconstruction/description/

use std::collections::HashSet;
use std::collections::VecDeque;

impl Solution {
    pub fn sequence_reconstruction(org: Vec<i32>, seqs: Vec<Vec<i32>>) -> bool {
        let n = org.len();
        let mut indegree = vec![0; n];
        let mut marked = vec![false; n];
        let mut graph = vec![HashSet::new(); n];
        for seq in seqs {
            let m = seq.len();
            for i in 0..m {
                let u = (seq[i] - 1) as usize;
                if u >= n {
                    return false;
                }
                marked[u] = true;
                if i + 1 < m {
                    let v = (seq[i + 1] - 1) as usize;
                    if v >= n {
                        return false;
                    }
                    if v == u {
                        return false;
                    }
                    if graph[u].insert(v) {
                        indegree[v] += 1;
                    }
                }
            }
        }
        if marked.iter().any(|x| !x) {
            return false;
        }
        let mut queue: VecDeque<usize> = VecDeque::new();
        let mut stack = vec![];
        for i in 0..n {
            if indegree[i] == 0 {
                queue.push_back(i);
            }
        }
        while !queue.is_empty() {
            if queue.len() > 1 {
                return false;
            }
            if let Some(u) = queue.pop_front() {
                stack.push((u + 1) as i32);
                for &v in &graph[u] {
                    indegree[v] -= 1;
                    if indegree[v] == 0 {
                        queue.push_back(v);
                    }
                }
            }
        }
        stack == org
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #444](https://leetcode.cn/problems/sequence-reconstruction/description/) · [LeetCode #444](https://leetcode.com/problems/sequence-reconstruction/description/)。
