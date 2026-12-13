# [2097. 合法重新排列数对 (Valid Arrangement of Pairs)](https://leetcode.cn/problems/valid-arrangement-of-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`数组`、`欧拉路径`、`欧拉回路`、`半欧拉图`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-arrangement-of-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-arrangement-of-pairs/description/) | 源码：[JavaScript](./2097%20Valid%20Arrangement%20of%20Pairs.js) · [Go](./2097%20Valid%20Arrangement%20of%20Pairs.go) · [Rust](./2097%20Valid%20Arrangement%20of%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的二维整数数组&nbsp;<code>pairs</code>&nbsp;，其中&nbsp;<code>pairs[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;。如果 <code>pairs</code>&nbsp;的一个重新排列，满足对每一个下标 <code>i</code> （&nbsp;<code>1 &lt;= i &lt; pairs.length</code>&nbsp;）都有&nbsp;<code>end<sub>i-1</sub> == start<sub>i</sub></code><sub> </sub>，那么我们就认为这个重新排列是&nbsp;<code>pairs</code> 的一个 <strong>合法重新排列</strong> 。</p>

<p>请你返回 <strong>任意一个</strong>&nbsp;<code>pairs</code> 的合法重新排列。</p>

<p><b>注意：</b>数据保证至少存在一个 <code>pairs</code>&nbsp;的合法重新排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>pairs = [[5,1],[4,5],[11,9],[9,4]]
<b>输出：</b>[[11,9],[9,4],[4,5],[5,1]]
<strong>解释：
</strong>输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 9 == 9 = start<sub>1</sub> 
end<sub>1</sub> = 4 == 4 = start<sub>2</sub>
end<sub>2</sub> = 5 == 5 = start<sub>3</sub>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,3],[3,2],[2,1]]
<b>输出：</b>[[1,3],[3,2],[2,1]]
<strong>解释：</strong>
输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 3 == 3 = start<sub>1</sub>
end<sub>1</sub> = 2 == 2 = start<sub>2</sub>
重新排列后的数组 [[2,1],[1,3],[3,2]] 和 [[3,2],[2,1],[1,3]] 都是合法的。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>pairs = [[1,2],[1,3],[2,1]]
<b>输出：</b>[[1,2],[2,1],[1,3]]
<strong>解释：</strong>
输出的是一个合法重新排列，因为每一个 end<sub>i-1</sub> 都等于 start<sub>i</sub>&nbsp;。
end<sub>0</sub> = 2 == 2 = start<sub>1</sub>
end<sub>1</sub> = 1 == 1 = start<sub>2</sub>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pairs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>pairs[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub>, end<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>start<sub>i</sub> != end<sub>i</sub></code></li>
	<li><code>pairs</code>&nbsp;中不存在一模一样的数对。</li>
	<li>至少 <strong>存在</strong> 一个合法的&nbsp;<code>pairs</code>&nbsp;重新排列。</li>
</ul>

## 解题思路（中文）

### 方法一：欧拉路径

> **思考**
>
> $m$ 达到 $10^5$，把数对全排列再检查首尾相接无法通过。
>
> 合法排列要求每条有向边恰好用一次，开销在寻找这条顺序。
>
> 每个数对 $[u,v]$ 是从 $u$ 到 $v$ 的边，题目保证存在欧拉路径。出度比入度多 $1$ 的点是唯一起点。若所有点出入度相等，从任意有出边的点出发都可以，代码取 $\textit{pairs}[0][0]$。
>
> 因此用邻接表保存尚未使用的出边。Hierholzer 先弹出一条边并递归走完，返回后再把这条边记入答案，最后整体反转。后序记录是因为死胡同必须先写入，回到分叉点再走剩下的边。

我们把每个数对看成一条有向边，并统计每个点的入度。遍历所有有出边的点，若某个点的出度等于入度加 $1$，就把它当作起点；否则起点保持为 $\textit{pairs}[0][0]$。

从起点做深度优先搜索。当前点仍有未使用的出边 $(u,v)$ 时，弹出这条边，先递归访问 $v$，再把边追加到答案末尾。递归结束后答案是欧拉路径的逆序，反转后即得合法排列。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是 $\textit{pairs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Eulerian Path

> **Thinking**
>
> $m$ reaches $10^5$, so permuting the pairs and checking the chain does not fit.
>
> A valid arrangement uses every directed edge once. The cost is finding that order.
>
> Each pair $[u,v]$ is an edge from $u$ to $v$, and such a path is guaranteed. The vertex whose out-degree is one more than its in-degree is the only start. If every vertex is balanced, any vertex with an outgoing edge works, and the code uses $\textit{pairs}[0][0]$.
>
> Unused outgoing edges therefore stay in adjacency lists. Hierholzer pops an edge, finishes the recursive walk, and records the edge on the way back. The answer is reversed once, because a dead end must be written before the walk returns to the branch.

Treat each pair as a directed edge and count the in-degree of every vertex. Scan the vertices that have outgoing edges. If some vertex has out-degree equal to its in-degree plus $1$, it is the start. Otherwise the start stays $\textit{pairs}[0][0]$.

Depth-first search from the start. While the current vertex still has an unused outgoing edge $(u,v)$, pop it, visit $v$ first, then append the edge. After the search the list is the reverse of the Eulerian path, so reverse it.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the length of $\textit{pairs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向边数对 pairs"]) --> A["构建邻接表 g 并统计入度表 indeg"]
    A --> B["找出度等于入度加 1 的点作起点 (否则取首边起点)"]
    B --> C["执行 Hierholzer DFS: 不断弹出当前点未用出边递归"]
    C --> D["回溯时后序记录经过的数对 [u, v]"]
    D --> E["将收集到的数对序列整体反转"]
    E --> Z(["返回合法重排路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2097 Valid Arrangement of Pairs.js](./2097%20Valid%20Arrangement%20of%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-arrangement-of-pairs/description/
 */

/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
function validArrangement(pairs) {
    const g = new Map();
    const indeg = new Map();
    for (const [u, v] of pairs){
        if (!g.has(u)) {
            g.set(u, []);
        }
        g.get(u).push(v);
        indeg.set(v, (indeg.get(v) || 0) + 1);
    }
    let start = pairs[0][0];
    for (const [u, vs] of g){
        if (vs.length === (indeg.get(u) || 0) + 1) {
            start = u;
            break;
        }
    }
    const ans = [];
    const dfs = (u)=>{
        const vs = g.get(u);
        while(vs && vs.length > 0){
            const v = vs.pop();
            dfs(v);
            ans.push([
                u,
                v
            ]);
        }
    };
    dfs(start);
    ans.reverse();
    return ans;
}
```

### Go

> 源码：[2097 Valid Arrangement of Pairs.go](./2097%20Valid%20Arrangement%20of%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/valid-arrangement-of-pairs/description/

func validArrangement(pairs [][]int) [][]int {
	g := map[int][]int{}
	indeg := map[int]int{}

	for _, p := range pairs {
		u, v := p[0], p[1]
		g[u] = append(g[u], v)
		indeg[v]++
	}

	start := pairs[0][0]
	for u, vs := range g {
		if len(vs) == indeg[u]+1 {
			start = u
			break
		}
	}

	ans := [][]int{}
	var dfs func(int)
	dfs = func(u int) {
		for len(g[u]) > 0 {
			vs := g[u]
			v := vs[len(vs)-1]
			g[u] = vs[:len(vs)-1]
			dfs(v)
			ans = append(ans, []int{u, v})
		}
	}

	dfs(start)

	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return ans
}
```

### Rust

> 源码：[2097 Valid Arrangement of Pairs.rs](./2097%20Valid%20Arrangement%20of%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-arrangement-of-pairs/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::slice::IterMut;

impl Solution {
    fn dfs(graph: &mut HashMap<i32, (u32, Vec<i32>)>, node: i32, result: &mut IterMut<Vec<i32>>) {
        while let Some(child) = graph.get_mut(&node).and_then(|(_, nexts)| nexts.pop()) {
            Self::dfs(graph, child, result);

            result.next_back().unwrap().copy_from_slice(&[node, child]);
        }

        graph.remove(&node);
    }

    pub fn valid_arrangement(pairs: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut pairs = pairs;
        let mut graph = HashMap::<_, (u32, Vec<_>)>::new();

        for pair in &pairs {
            let [from, to] = pair.as_slice().try_into().ok().unwrap();

            match graph.entry(from) {
                Entry::Occupied(entry) => entry.into_mut().1.push(to),
                Entry::Vacant(entry) => {
                    entry.insert((0, vec![to]));
                }
            }

            match graph.entry(to) {
                Entry::Occupied(entry) => entry.into_mut().0 += 1,
                Entry::Vacant(entry) => {
                    entry.insert((1, Vec::new()));
                }
            }
        }

        let start = graph
            .iter()
            .find_map(|(&node, (in_degree, nexts))| (nexts.len() as u32 > *in_degree).then_some(node))
            .unwrap_or_else(|| pairs[0][0]);

        Self::dfs(&mut graph, start, &mut pairs.iter_mut());

        pairs
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2097](https://leetcode.cn/problems/valid-arrangement-of-pairs/description/) · [LeetCode #2097](https://leetcode.com/problems/valid-arrangement-of-pairs/description/)。
