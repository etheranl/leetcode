# [1319. 连通网络的操作次数 (Number of Operations to Make Network Connected)](https://leetcode.cn/problems/number-of-operations-to-make-network-connected/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-operations-to-make-network-connected/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/) | 源码：[JavaScript](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.js) · [Go](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.go) · [Rust](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.rs)

## 题目描述

<p>用以太网线缆将&nbsp;<code>n</code>&nbsp;台计算机连接成一个网络，计算机的编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n-1</code>。线缆用&nbsp;<code>connections</code>&nbsp;表示，其中&nbsp;<code>connections[i] = [a, b]</code>&nbsp;连接了计算机&nbsp;<code>a</code>&nbsp;和&nbsp;<code>b</code>。</p>

<p>网络中的任何一台计算机都可以通过网络直接或者间接访问同一个网络中其他任意一台计算机。</p>

<p>给你这个计算机网络的初始布线&nbsp;<code>connections</code>，你可以拔开任意两台直连计算机之间的线缆，并用它连接一对未直连的计算机。请你计算并返回使所有计算机都连通所需的最少操作次数。如果不可能，则返回&nbsp;-1 。&nbsp;</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1677.png" style="height: 167px; width: 570px;"></strong></p>

<pre><strong>输入：</strong>n = 4, connections = [[0,1],[0,2],[1,2]]
<strong>输出：</strong>1
<strong>解释：</strong>拔下计算机 1 和 2 之间的线缆，并将它插到计算机 1 和 3 上。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1677.png" style="height: 175px; width: 660px;"></strong></p>

<pre><strong>输入：</strong>n = 6, connections = [[0,1],[0,2],[0,3],[1,2],[1,3]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 6, connections = [[0,1],[0,2],[0,3],[1,2]]
<strong>输出：</strong>-1
<strong>解释：</strong>线缆数量不足。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 5, connections = [[0,1],[0,2],[3,4],[2,3]]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>1 &lt;= connections.length &lt;= min(n*(n-1)/2, 10^5)</code></li>
	<li><code>connections[i].length == 2</code></li>
	<li><code>0 &lt;= connections[i][0], connections[i][1]&nbsp;&lt; n</code></li>
	<li><code>connections[i][0] != connections[i][1]</code></li>
	<li>没有重复的连接。</li>
	<li>两台计算机不会通过多条线缆连接。</li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 用已有线缆把 $n$ 台机器连成一个网络，每次操作搬动一条线。 $n$、 $m$ 可达 $10^5$，不宜反复建图试连。连通分量数为 $k$ 时，至少需要 $k-1$ 条多余边才能拼成一棵生成树。
>
> 并查集扫描边：两端已在同一集合则记为冗余，否则合并并减少分量。若冗余边少于 $k-1$，无法连通，返回 $-1$；否则答案为 $k-1$。

我们可以用并查集维护计算机之间的联通关系。遍历所有的连接，对于每个连接 $(a, b)$，如果 $a$ 和 $b$ 已经联通，那么这个连接是多余的，我们将多余的连接数加一；否则，我们将 $a$ 和 $b$ 连通，然后将联通分量数减一。

最后，如果联通分量数减一大于多余的连接数，说明我们无法使所有计算机联通，返回 -1；否则，返回联通分量数减一。

时间复杂度 $O(m \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是计算机的数量和连接的数量。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> We may move existing cables so $n$ machines become one network. With $n,m$ up to $10^5$, rebuilding the graph is the wrong tool. $k$ components need at least $k-1$ spare edges to become a tree.
>
> Union-find over the edges: a link inside one component is redundant, otherwise we merge and decrease $k$. If the spare count is below $k-1$ the answer is $-1$; otherwise it is $k-1$.

We can use a union-find data structure to maintain the connectivity between computers. Traverse all connections, and for each connection $(a, b)$, if $a$ and $b$ are already connected, then this connection is redundant, and we increment the count of redundant connections. Otherwise, we connect $a$ and $b$, and decrement the number of connected components.

Finally, if the number of connected components minus one is greater than the number of redundant connections, it means we cannot connect all computers, so we return -1. Otherwise, we return the number of connected components minus one.

The time complexity is $O(m \log n)$, and the space complexity is $O(n)$, where $n$ and $m$ are the number of computers and the number of connections, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n 与边表 connections"]) --> A["初始化并查集 p[0..n-1]"]
    A --> B["遍历边 (a, b), 查找各自根节点"]
    B --> C{"find(a) = find(b)?"}
    C -->|"是"| D["冗余边计数 cnt 加 1"]
    C -->|"否"| E["合并集合, 连通分量减 1"]
    D --> F{"遍历完所有边: cnt ≥ 连通分量数 - 1?"}
    E --> F
    F -->|"是"| G(["返回所需操作次数 分量数 - 1"])
    F -->|"否"| H(["线缆不足返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1319 Number of Operations to Make Network Connected.js](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/
 */

/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
function makeConnected(n, connections) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    let cnt = 0;
    for (const [a, b] of connections){
        const [pa, pb] = [
            find(a),
            find(b)
        ];
        if (pa === pb) {
            ++cnt;
        } else {
            p[pa] = pb;
            --n;
        }
    }
    return cnt >= n - 1 ? n - 1 : -1;
}
```

### Go

> 源码：[1319 Number of Operations to Make Network Connected.go](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.go)

```go
// @desc see:https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/

func makeConnected(n int, connections [][]int) int {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	cnt := 0
	var find func(x int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, e := range connections {
		pa, pb := find(e[0]), find(e[1])
		if pa == pb {
			cnt++
		} else {
			p[pa] = pb
			n--
		}
	}
	if n-1 > cnt {
		return -1
	}
	return n - 1
}
```

### Rust

> 源码：[1319 Number of Operations to Make Network Connected.rs](./1319%20Number%20of%20Operations%20to%20Make%20Network%20Connected.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/

use std::collections::VecDeque;

impl Solution {
    pub fn make_connected(n: i32, connections: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;

        if connections.len() < n - 1 {
            -1
        } else {
            let mut graph = vec![Vec::new(); n];

            for connection in connections {
                let [from, to] = connection.try_into().ok().unwrap();
                let from = from as usize;
                let to = to as usize;

                graph[from].push(to);
                graph[to].push(from);
            }

            let mut queue = VecDeque::new();
            let mut visited = vec![false; n];
            let mut components = 0;

            for node in 0..n {
                if let visited_value @ false = &mut visited[node] {
                    *visited_value = true;

                    components += 1;

                    let mut node = node;

                    loop {
                        for &next in &graph[node] {
                            if let visited_value @ false = &mut visited[next] {
                                *visited_value = true;
                                queue.push_back(next);
                            }
                        }

                        if let Some(next) = queue.pop_front() {
                            node = next;
                        } else {
                            break;
                        }
                    }
                }
            }

            components - 1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1319](https://leetcode.cn/problems/number-of-operations-to-make-network-connected/description/) · [LeetCode #1319](https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/)。
