# [332. 重新安排行程 (Reconstruct Itinerary)](https://leetcode.cn/problems/reconstruct-itinerary/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`数组`、`字符串`、`排序`、`欧拉路径`、`欧拉回路`、`堆（优先队列）`、`半欧拉图`
>
> [力扣中文题面](https://leetcode.cn/problems/reconstruct-itinerary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reconstruct-itinerary/description/) | 源码：[JavaScript](./332%20Reconstruct%20Itinerary.js) · [Go](./332%20Reconstruct%20Itinerary.go) · [Rust](./332%20Reconstruct%20Itinerary.rs)

## 题目描述

<p>给你一份航线列表 <code>tickets</code> ，其中 <code>tickets[i] = [from<sub>i</sub>, to<sub>i</sub>]</code> 表示飞机出发和降落的机场地点。请你对该行程进行重新规划排序。</p>

<p>所有这些机票都属于一个从 <code>JFK</code>（肯尼迪国际机场）出发的先生，所以该行程必须从 <code>JFK</code> 开始。如果存在多种有效的行程，请你按字典排序返回最小的行程组合。</p>

<ul>
	<li>例如，行程 <code>["JFK", "LGA"]</code> 与 <code>["JFK", "LGB"]</code> 相比就更小，排序更靠前。</li>
</ul>

<p>假定所有机票至少存在一种合理的行程。且所有的机票 必须都用一次 且 只能用一次。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/itinerary1-graph.jpg" style="width: 382px; height: 222px;" />
<pre>
<strong>输入：</strong>tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]
<strong>输出：</strong>["JFK","MUC","LHR","SFO","SJC"]
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/itinerary2-graph.jpg" style="width: 222px; height: 230px;" />
<pre>
<strong>输入：</strong>tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]
<strong>输出：</strong>["JFK","ATL","JFK","SFO","ATL","SFO"]
<strong>解释：</strong>另一种有效的行程是 ["JFK","SFO","ATL","JFK","ATL","SFO"] ，但是它字典排序更大更靠后。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= tickets.length <= 300</code></li>
	<li><code>tickets[i].length == 2</code></li>
	<li><code>from<sub>i</sub>.length == 3</code></li>
	<li><code>to<sub>i</sub>.length == 3</code></li>
	<li><code>from<sub>i</sub></code> 和 <code>to<sub>i</sub></code> 由大写英文字母组成</li>
	<li><code>from<sub>i</sub> != to<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：欧拉路径

> **思考**
>
> 每张机票用且仅用一次，行程字典序最小。这是有向图的欧拉路径，Hierholzer 从 `JFK` 出发即可。
>
> 先按终点逆序存边，弹出时即得字典序最小的下一条。后序把结点写入答案再反转，保证死胡同先记下、主干后走。题目保证有解。

题目实际上是给定 $n$ 个点和 $m$ 条边，要求从指定的起点出发，经过所有的边恰好一次，使得路径字典序最小。这是一个典型的欧拉路径问题。

由于本题保证了至少存在一种合理的行程，因此，我们直接利用 Hierholzer 算法，输出从起点出发的欧拉路径即可。

时间复杂度 $O(m \log m)$，空间复杂度 $O(m)$。其中 $m$ 是边的数量。

## Solution Explanation (English)

### Solution 1: Eulerian Path

> **Thinking**
>
> Use every ticket once and produce the lexicographically smallest itinerary: an Eulerian path starting at `JFK`.
>
> Store destinations in reverse order so the last pop is the smallest next hop. Append nodes in postorder and reverse; dead ends are recorded first. A tour is guaranteed.

The problem is essentially about finding a path that starts from a specified starting point, passes through all the edges exactly once, and has the smallest lexicographical order among all such paths, given $n$ vertices and $m$ edges. This is a classic Eulerian path problem.

Since the problem guarantees that there is at least one feasible itinerary, we can directly use the Hierholzer algorithm to output the Eulerian path starting from the starting point.

The time complexity is $O(m \log m)$, and the space complexity is $O(m)$, where $m$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入机票列表 tickets"]) --> A["建图并将各出发地终点列表按字典序逆序排序"]
    A --> B["从 JFK 启动 Hierholzer DFS"]
    B --> C{"当前节点还有未飞出的终点?"}
    C -->|"是"| D["弹出字典序最小终点并继续递归"]
    D --> C
    C -->|"否"| E["死胡同回溯将当前节点加入 route"]
    E --> Z(["全部边走完后反转 route 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[332 Reconstruct Itinerary.js](./332%20Reconstruct%20Itinerary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reconstruct-itinerary/description/
 */

/**
 * @param {string[][]} tickets
 * @return {string[]}
 */
var findItinerary = function (tickets) {
  const graph = new Map();
  for (const [from, to] of tickets) {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
  }
  for (const list of graph.values()) list.sort().reverse();
  const route = [], stack = ['JFK'];
  while (stack.length) {
    const next = graph.get(stack[stack.length - 1]);
    if (next && next.length) stack.push(next.pop());
    else route.push(stack.pop());
  }
  return route.reverse();
};
```

### Go

> 源码：[332 Reconstruct Itinerary.go](./332%20Reconstruct%20Itinerary.go)

```go
// @desc see:https://leetcode.com/problems/reconstruct-itinerary/description/

func findItinerary(tickets [][]string) (ans []string) {
	sort.Slice(tickets, func(i, j int) bool {
		return tickets[i][0] > tickets[j][0] || (tickets[i][0] == tickets[j][0] && tickets[i][1] > tickets[j][1])
	})
	g := make(map[string][]string)
	for _, ticket := range tickets {
		g[ticket[0]] = append(g[ticket[0]], ticket[1])
	}
	var dfs func(f string)
	dfs = func(f string) {
		for len(g[f]) > 0 {
			t := g[f][len(g[f])-1]
			g[f] = g[f][:len(g[f])-1]
			dfs(t)
		}
		ans = append(ans, f)
	}
	dfs("JFK")
	for i := 0; i < len(ans)/2; i++ {
		ans[i], ans[len(ans)-1-i] = ans[len(ans)-1-i], ans[i]
	}
	return
}
```

### Rust

> 源码：[332 Reconstruct Itinerary.rs](./332%20Reconstruct%20Itinerary.rs)

```rust
// @desc see:https://leetcode.com/problems/reconstruct-itinerary/description/

use std::borrow::BorrowMut;
use std::cmp::Reverse;
use std::collections::HashMap;

impl Solution {
    fn name_to_id(name: &str) -> u32 {
        let [a, b, c] = name.as_bytes().try_into().unwrap();

        u32::from_le_bytes([c, b, a, 0])
    }

    fn id_to_name(id: u32) -> String {
        let [c, b, a, _] = id.to_le_bytes();

        String::from_utf8(vec![a, b, c]).unwrap()
    }

    fn dfs(graph: &mut HashMap<u32, Vec<u32>>, node: u32, result: &mut impl Iterator<Item = impl BorrowMut<String>>) {
        while let Some(next) = graph.get_mut(&node).and_then(Vec::pop) {
            Self::dfs(graph, next, result);
        }

        *result.next().unwrap().borrow_mut() = Self::id_to_name(node);
    }

    pub fn find_itinerary(tickets: Vec<Vec<String>>) -> Vec<String> {
        let length = tickets.len() + 1;
        let mut graph = HashMap::<u32, Vec<u32>>::new();

        for ticket in tickets {
            let [from, to]: &[String; 2] = ticket.as_slice().try_into().unwrap();
            let from = Self::name_to_id(from);
            let to = Self::name_to_id(to);

            graph
                .entry(from)
                .and_modify(|nexts| nexts.push(to))
                .or_insert_with(|| vec![to]);
        }

        for nexts in graph.values_mut() {
            nexts.sort_unstable_by_key(|&next| Reverse(next));
        }

        let mut result = vec![String::new(); length];

        Self::dfs(&mut graph, Self::name_to_id("JFK"), &mut result.iter_mut().rev());

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #332](https://leetcode.cn/problems/reconstruct-itinerary/description/) · [LeetCode #332](https://leetcode.com/problems/reconstruct-itinerary/description/)。
