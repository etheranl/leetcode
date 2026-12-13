# [1519. 子树中标签相同的节点数 (Number of Nodes in the Sub-Tree With the Same Label)](https://leetcode.cn/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`哈希表`、`计数`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/) | 源码：[JavaScript](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.js) · [Go](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.go) · [Rust](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.rs)

## 题目描述

<p>给你一棵树（即，一个连通的无环无向图），这棵树由编号从 <code>0</code>&nbsp; 到 <code>n - 1</code> 的 n 个节点组成，且恰好有 <code>n - 1</code> 条 <code>edges</code> 。树的根节点为节点 <code>0</code> ，树上的每一个节点都有一个标签，也就是字符串 <code>labels</code> 中的一个小写字符（编号为 <code>i</code> 的 节点的标签就是 <code>labels[i]</code> ）</p>

<p>边数组 <code>edges</code> 以 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 的形式给出，该格式表示节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条边。</p>

<p>返回一个大小为 <em><code>n</code></em> 的数组，其中 <code>ans[i]</code> 表示第 <code>i</code> 个节点的子树中与节点 <code>i</code> 标签相同的节点数。</p>

<p>树 <code>T</code> 中的子树是由 <code>T</code> 中的某个节点及其所有后代节点组成的树。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q3e1.jpg" style="height: 321px; width: 441px;" /></p>

<pre>
<strong>输入：</strong>n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], labels = "abaedcd"
<strong>输出：</strong>[2,1,1,1,1,1,1]
<strong>解释：</strong>节点 0 的标签为 'a' ，以 'a' 为根节点的子树中，节点 2 的标签也是 'a' ，因此答案为 2 。注意树中的每个节点都是这棵子树的一部分。
节点 1 的标签为 'b' ，节点 1 的子树包含节点 1、4 和 5，但是节点 4、5 的标签与节点 1 不同，故而答案为 1（即，该节点本身）。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/q3e2.jpg" style="height: 321px; width: 381px;" /></p>

<pre>
<strong>输入：</strong>n = 4, edges = [[0,1],[1,2],[0,3]], labels = "bbbb"
<strong>输出：</strong>[4,2,1,1]
<strong>解释：</strong>节点 2 的子树中只有节点 2 ，所以答案为 1 。
节点 3 的子树中只有节点 3 ，所以答案为 1 。
节点 1 的子树中包含节点 1 和 2 ，标签都是 'b' ，因此答案为 2 。
节点 0 的子树中包含节点 0、1、2 和 3，标签都是 'b'，因此答案为 4 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/q3e3.jpg" style="height: 321px; width: 381px;" /></p>

<pre>
<strong>输入：</strong>n = 5, edges = [[0,1],[0,2],[1,3],[0,4]], labels = "aabab"
<strong>输出：</strong>[3,2,1,1,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>,&nbsp;b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> !=&nbsp;b<sub>i</sub></code></li>
	<li><code>labels.length == n</code></li>
	<li><code>labels</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 对每个节点统计其树中与自身标签相同的节点数。 $n\le 10^5$，若对每个节点单独再遍历子树，总时间平方级。标签只有 $26$ 种，适合在一次深度优先中维护全局计数。
>
> 进入节点 $i$ 前记下标签 $\textit{labels}[i]$ 的当前出现次数，离开时再读一次，两者之差便是该子树内该标签的出现次数。先减后加的写法把「进入快照」存在 $\textit{ans}[i]$ 里，回溯后加上最新计数即可，额外空间仅为字母表大小。

我们先将边数组转换为邻接表 $g$。

接下来我们从根节点 $0$ 开始遍历其子树，过程中维护一个计数器 $\textit{cnt}$，用于统计当前各个字母出现的次数。

在访问某个节点 $i$ 时，我们先将 $\textit{ans}[i]$ 减去 $\textit{cnt}[\textit{labels}[i]]$，然后将 $\textit{cnt}[\textit{labels}[i]]$ 加 $1$，表示当前节点 $i$ 的标签出现了一次。接下来递归访问其子节点，最后将 $\textit{ans}[i]$ 加上 $\textit{cnt}[\textit{labels}[i]]$。也即是说，我们将每个点离开时的计数器值减去每个点进来时的计数器值，就得到了以该点为根的子树中各个字母出现的次数。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 为节点数；而 $C$ 为字符集大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For every node we need how many nodes in its subtree share its label. $n\le 10^5$, so a fresh walk from each node is quadratic. There are only $26$ labels, which a single DFS can count globally.
>
> Before entering $i$, remember the current frequency of $\textit{labels}[i]$; after leaving, read it again. The difference is the count inside that subtree. Storing the entry snapshot in $\textit{ans}[i]$ (subtract first, add later) avoids an extra array; extra memory is just the alphabet.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, edges, labels"]) --> A["建邻接表 g 与 26 字母全局计数 cnt"]
    A --> B["DFS 进入节点 i 时记快照 ans[i] = -cnt[label]"]
    B --> C["cnt[label]++ 并递归所有非父子节点"]
    C --> D["回溯离开时累加最新计数 ans[i] += cnt[label]"]
    D --> Z(["遍历结束返回各节点子树同标签数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1519 Number of Nodes in the Sub-Tree With the Same Label.js](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} labels
 * @return {number[]}
 */
function countSubTrees(n, edges, labels) {
    const dfs = (i, fa)=>{
        const k = labels.charCodeAt(i) - 97;
        ans[i] -= cnt[k];
        cnt[k]++;
        for (const j of g[i]){
            if (j !== fa) {
                dfs(j, i);
            }
        }
        ans[i] += cnt[k];
    };
    const ans = new Array(n).fill(0), cnt = new Array(26).fill(0);
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[1519 Number of Nodes in the Sub-Tree With the Same Label.go](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.go)

```go
// @desc see:https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/

func countSubTrees(n int, edges [][]int, labels string) []int {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ans := make([]int, n)
	cnt := [26]int{}
	var dfs func(int, int)
	dfs = func(i, fa int) {
		k := labels[i] - 'a'
		ans[i] -= cnt[k]
		cnt[k]++
		for _, j := range g[i] {
			if j != fa {
				dfs(j, i)
			}
		}
		ans[i] += cnt[k]
	}
	dfs(0, -1)
	return ans
}
```

### Rust

> 源码：[1519 Number of Nodes in the Sub-Tree With the Same Label.rs](./1519%20Number%20of%20Nodes%20in%20the%20Sub-Tree%20With%20the%20Same%20Label.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/

impl Solution {
    fn dfs(graph: &[(u8, Vec<usize>)], counts: &mut [i32; 26], result: &mut [i32], node: usize, parent: usize) {
        let (label, ref children) = graph[node];
        let index = usize::from(label) - usize::from(b'a');
        let old_count = counts[index];

        for &child in children {
            if child != parent {
                Self::dfs(graph, counts, result, child, node);
            }
        }

        let new_count = &mut counts[index];

        *new_count += 1;

        result[node] = *new_count - old_count;
    }

    pub fn count_sub_trees(n: i32, edges: Vec<Vec<i32>>, labels: String) -> Vec<i32> {
        let n = n.cast_unsigned() as _;

        let mut graph = labels
            .into_bytes()
            .into_iter()
            .map(|label| (label, Vec::new()))
            .collect::<Box<_>>();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from.cast_unsigned() as usize;
            let to = to.cast_unsigned() as usize;

            graph[from].1.push(to);
            graph[to].1.push(from);
        }

        let mut result = vec![0; n];

        Self::dfs(&graph, &mut [0; 26], &mut result, 0, usize::MAX);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1519](https://leetcode.cn/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/) · [LeetCode #1519](https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/description/)。
