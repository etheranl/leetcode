# [1203. 项目管理 (Sort Items by Groups Respecting Dependencies)](https://leetcode.cn/problems/sort-items-by-groups-respecting-dependencies/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-items-by-groups-respecting-dependencies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/) | 源码：[JavaScript](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.js) · [Go](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.go) · [Rust](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.rs)

## 题目描述

<p>有 <code>n</code> 个项目，每个项目或者不属于任何小组，或者属于 <code>m</code> 个小组之一。<code>group[i]</code> 表示第 <code>i</code> 个项目所属的小组，如果第 <code>i</code> 个项目不属于任何小组，则 <code>group[i]</code> 等于 <code>-1</code>。项目和小组都是从零开始编号的。可能存在小组不负责任何项目，即没有任何项目属于这个小组。</p>

<p>请你帮忙按要求安排这些项目的进度，并返回排序后的项目列表：</p>

<ul>
	<li>同一小组的项目，排序后在列表中彼此相邻。</li>
	<li>项目之间存在一定的依赖关系，我们用一个列表 <code>beforeItems</code> 来表示，其中 <code>beforeItems[i]</code> 表示在进行第 <code>i</code> 个项目前（位于第 <code>i</code> 个项目左侧）应该完成的所有项目。</li>
</ul>

<p>如果存在多个解决方案，只需要返回其中任意一个即可。如果没有合适的解决方案，就请返回一个 <strong>空列表 </strong>。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1359_ex1.png" style="height: 181px; width: 191px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3,6],[],[],[]]
<strong>输出：</strong>[6,3,4,1,5,2,0,7]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 8, m = 2, group = [-1,-1,1,0,0,1,0,-1], beforeItems = [[],[6],[5],[6],[3],[],[4],[]]
<strong>输出：</strong>[]
<strong>解释：</strong>与示例 1 大致相同，但是在排序后的列表中，4 必须放在 6 的前面。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= m <= n <= 3 * 10<sup>4</sup></code></li>
	<li><code>group.length == beforeItems.length == n</code></li>
	<li><code>-1 <= group[i] <= m - 1</code></li>
	<li><code>0 <= beforeItems[i].length <= n - 1</code></li>
	<li><code>0 <= beforeItems[i][j] <= n - 1</code></li>
	<li><code>i != beforeItems[i][j]</code></li>
	<li><code>beforeItems[i]</code> 不含重复元素</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> 仅对项目做一次拓扑排序会打散同一小组，无法保证组内项目相邻。 $n \le 3\times 10^4$，需要线性级的构图与排序。
>
> 约束分两层：组与组之间有先后，组内项目之间另有先后。无组项目可各成一组，使每个项目都属于某个组。组间边来自跨组依赖，组内边来自同组依赖。
>
> 为此先对组图拓扑，再按组序对组内项目拓扑。任一层出现环则无解。两层图把「组必须成块」与「项目先后」拆开，各做一次 Kahn 算法即可。

我们先遍历数组 $\textit{group}$，对于每个项目，如果其不属于任何小组，则将其新建一个小组，编号为 $m$，并将 $m$ 的值加一。这样我们就能保证所有项目都属于某个小组了。然后，我们用一个数组 $\textit{groupItems}$ 记录每个小组包含的项目，数组下标为小组编号，数组值为包含的项目列表。

接下来，我们需要建图。对于每个项目，我们需要建立两种图，一种是项目间的图，一种是小组间的图。我们遍历数组 $\textit{group}$，对于当前项目 $i$，它所在的小组为 $\textit{group}[i]$，我们遍历 $\textit{beforeItems}[i]$，对于其中的每个项目 $j$，如果 $\textit{group}[i] = \textit{group}[j]$，说明 $i$ 和 $j$ 属于同一小组，我们在项目图中添加一条 $j \to i$ 的边，否则说明 $i$ 和 $j$ 属于不同的小组，我们在小组间的图中添加一条 $\textit{group}[j] \to \textit{group}[i]$ 的边，并且更新对应的入度数组。

接下来，我们先对小组间的图进行拓扑排序，得到排序后的小组列表 $\textit{groupOrder}$，如果排序后的列表长度不等于小组总数，说明无法完成排序，返回空列表。否则，我们遍历 $\textit{groupOrder}$，对于其中的每个小组 $gi$，我们将该小组包含的项目列表 $\textit{groupItems}[gi]$ 进行拓扑排序，得到排序后的项目列表 $\textit{itemOrder}$，如果排序后的列表长度不等于该小组包含的项目总数，说明无法完成排序，返回空列表。否则，我们将 $\textit{itemOrder}$ 中的项目加入答案数组中，最终返回该答案数组即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是项目总数和小组总数。

## Solution Explanation (English)

### Solution 1: Topological Sorting

> **Thinking**
>
> A single topological sort on items can split a group, so items from the same group need not stay together. With $n \le 3\times 10^4$ we need linear-time graph construction.
>
> Constraints sit on two layers: groups precede other groups, and items precede other items inside a group. Ungrouped items become singleton groups. Cross-group dependencies become group edges; same-group dependencies become item edges.
>
> We topologically sort groups first, then items inside each group in that order. A cycle at either layer means no answer. The two graphs separate “groups stay contiguous” from “item order”, each handled by Kahn's algorithm.

First, we traverse the array $\textit{group}$. For each project, if it does not belong to any group, we create a new group for it with the ID $m$, and increment $m$. This ensures that all projects belong to some group. Then, we use an array $\textit{groupItems}$ to record the projects contained in each group. The array index is the group ID, and the array value is the list of projects in the group.

Next, we need to build the graph. For each project, we need to build two types of graphs: one for the projects and one for the groups. We traverse the array $\textit{group}$. For the current project $i$, its group is $\textit{group}[i]$. We traverse $\textit{beforeItems}[i]$, and for each project $j$ in it, if $\textit{group}[i] = \textit{group}[j]$, it means that $i$ and $j$ belong to the same group. We add an edge $j \to i$ in the project graph. Otherwise, it means that $i$ and $j$ belong to different groups. We add an edge $\textit{group}[j] \to \textit{group}[i]$ in the group graph, and update the corresponding in-degree array.

Next, we perform topological sorting on the group graph to get the sorted group list $\textit{groupOrder}$. If the length of the sorted list is not equal to the total number of groups, it means that the sorting cannot be completed, so we return an empty list. Otherwise, we traverse $\textit{groupOrder}$, and for each group $gi$, we perform topological sorting on the project list $\textit{groupItems}[gi]$ to get the sorted project list $\textit{itemOrder}$. If the length of the sorted list is not equal to the total number of projects in the group, it means that the sorting cannot be completed, so we return an empty list. Otherwise, we add the projects in $\textit{itemOrder}$ to the answer array, and finally return this answer array.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the total number of projects and groups, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, m, group 与前置依赖 beforeItems"]) --> A["为无组项目分配独立组号"]
    A --> B["分别构建组间有向图与组内项目有向图"]
    B --> C["对组间图执行 Kahn 拓扑排序"]
    C --> D{"组间存在环?"}
    D -->|"是"| E(["返回空数组 []"])
    D -->|"否"| F["按组序对各组内项目拓扑排序"]
    F --> G{"组内存在环?"}
    G -->|"是"| E
    G -->|"否"| Z(["拼接各组项目序列并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1203 Sort Items by Groups Respecting Dependencies.js](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
function sortItems(n, m, group, beforeItems) {
    let idx = m;
    const groupItems = new Array(n + m).fill(0).map(()=>[]);
    const itemDegree = new Array(n).fill(0);
    const gorupDegree = new Array(n + m).fill(0);
    const itemGraph = new Array(n).fill(0).map(()=>[]);
    const groupGraph = new Array(n + m).fill(0).map(()=>[]);
    for(let i = 0; i < n; ++i){
        if (group[i] === -1) {
            group[i] = idx++;
        }
        groupItems[group[i]].push(i);
    }
    for(let i = 0; i < n; ++i){
        for (const j of beforeItems[i]){
            if (group[i] === group[j]) {
                ++itemDegree[i];
                itemGraph[j].push(i);
            } else {
                ++gorupDegree[group[i]];
                groupGraph[group[j]].push(group[i]);
            }
        }
    }
    let items = new Array(n + m).fill(0).map((_, i)=>i);
    const topoSort = (graph, degree, items)=>{
        const q = [];
        for (const i of items){
            if (degree[i] === 0) {
                q.push(i);
            }
        }
        const ans = [];
        while(q.length){
            const i = q.pop();
            ans.push(i);
            for (const j of graph[i]){
                if (--degree[j] === 0) {
                    q.push(j);
                }
            }
        }
        return ans.length === items.length ? ans : [];
    };
    const groupOrder = topoSort(groupGraph, gorupDegree, items);
    if (groupOrder.length === 0) {
        return [];
    }
    const ans = [];
    for (const gi of groupOrder){
        items = groupItems[gi];
        const itemOrder = topoSort(itemGraph, itemDegree, items);
        if (itemOrder.length !== items.length) {
            return [];
        }
        ans.push(...itemOrder);
    }
    return ans;
}
```

### Go

> 源码：[1203 Sort Items by Groups Respecting Dependencies.go](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.go)

```go
// @desc see:https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/

func sortItems(n int, m int, group []int, beforeItems [][]int) []int {
	idx := m
	groupItems := make([][]int, n+m)
	itemDegree := make([]int, n)
	groupDegree := make([]int, n+m)
	itemGraph := make([][]int, n)
	groupGraph := make([][]int, n+m)
	for i, g := range group {
		if g == -1 {
			group[i] = idx
			idx++
		}
		groupItems[group[i]] = append(groupItems[group[i]], i)
	}
	for i, gi := range group {
		for _, j := range beforeItems[i] {
			gj := group[j]
			if gi == gj {
				itemDegree[i]++
				itemGraph[j] = append(itemGraph[j], i)
			} else {
				groupDegree[gi]++
				groupGraph[gj] = append(groupGraph[gj], gi)
			}
		}
	}
	items := make([]int, n+m)
	for i := range items {
		items[i] = i
	}
	topoSort := func(degree []int, graph [][]int, items []int) []int {
		q := []int{}
		for _, i := range items {
			if degree[i] == 0 {
				q = append(q, i)
			}
		}
		ans := []int{}
		for len(q) > 0 {
			i := q[0]
			q = q[1:]
			ans = append(ans, i)
			for _, j := range graph[i] {
				degree[j]--
				if degree[j] == 0 {
					q = append(q, j)
				}
			}
		}
		return ans
	}
	groupOrder := topoSort(groupDegree, groupGraph, items)
	if len(groupOrder) != len(items) {
		return nil
	}
	ans := []int{}
	for _, gi := range groupOrder {
		items = groupItems[gi]
		itemOrder := topoSort(itemDegree, itemGraph, items)
		if len(items) != len(itemOrder) {
			return nil
		}
		ans = append(ans, itemOrder...)
	}
	return ans
}
```

### Rust

> 源码：[1203 Sort Items by Groups Respecting Dependencies.rs](./1203%20Sort%20Items%20by%20Groups%20Respecting%20Dependencies.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/

use std::{iter, mem};

#[derive(Default)]
enum State {
    #[default]
    NotVisited,
    Visiting,
    Visited,
}

impl Solution {
    fn dfs(graph: &[Vec<i32>], node: usize, states: &mut [State], result: &mut Vec<i32>) -> bool {
        for &dependency in &graph[node] {
            let state = &mut states[dependency as usize];

            match state {
                State::NotVisited => {
                    *state = State::Visiting;

                    if !Self::dfs(graph, dependency as usize, states, result) {
                        return false;
                    }
                }
                State::Visiting => return false,
                State::Visited => {}
            }
        }

        states[node] = State::Visited;
        result.push(node as _);

        true
    }

    fn topological_sort(
        graph: &[Vec<i32>],
        nodes: impl IntoIterator<Item = usize>,
        states: &mut [State],
        result: &mut Vec<i32>,
    ) -> bool {
        for node in nodes {
            let state = &mut states[node];

            if matches!(state, State::NotVisited) {
                *state = State::Visiting;

                if !Self::dfs(graph, node, states, result) {
                    return false;
                }
            }
        }

        true
    }

    pub fn sort_items(n: i32, m: i32, group: Vec<i32>, before_items: Vec<Vec<i32>>) -> Vec<i32> {
        // Topologically sort items.

        let n = n as usize;
        let mut sorted_items = Vec::with_capacity(n);
        let mut states = iter::repeat_with(State::default).take(n).collect::<Vec<_>>();

        if !Self::topological_sort(&before_items, 0..n, &mut states, &mut sorted_items) {
            return Vec::new();
        }

        // Assign group to all items.

        let mut m = m;
        let mut group = group;

        for group in &mut group {
            if *group == -1 {
                *group = m;
                m += 1;
            }
        }

        // Build group graph.

        let m = m as usize;
        let mut group_graph = vec![Vec::new(); m];

        for (item, dependencies) in before_items.iter().enumerate() {
            let current_group = group[item];
            let current_group_dependencies = &mut group_graph[current_group as usize];

            for &dependency in dependencies {
                let dependency_group = group[dependency as usize];

                if dependency_group != current_group {
                    current_group_dependencies.push(dependency_group);
                }
            }
        }

        // Topologically sort groups.

        let mut sorted_groups = Vec::with_capacity(m);

        states.clear();
        states.extend(iter::repeat_with(State::default).take(m));

        if !Self::topological_sort(&group_graph, 0..m, &mut states, &mut sorted_groups) {
            return Vec::new();
        }

        let mut groups = vec![Vec::new(); m];

        for item in sorted_items {
            groups[group[item as usize] as usize].push(item);
        }

        sorted_groups
            .into_iter()
            .flat_map(|group| mem::take(&mut groups[group as usize]))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1203](https://leetcode.cn/problems/sort-items-by-groups-respecting-dependencies/description/) · [LeetCode #1203](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/description/)。
