# [3425. 最长特殊路径 (Longest Special Path)](https://leetcode.cn/problems/longest-special-path/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-special-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-special-path/description/) | 源码：[JavaScript](./3425%20Longest%20Special%20Path.js) · [Go](./3425%20Longest%20Special%20Path.go) · [Rust](./3425%20Longest%20Special%20Path.rs)

## 题目描述

<p>给你一棵根节点为节点 <code>0</code>&nbsp;的无向树，树中有 <code>n</code>&nbsp;个节点，编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;，这棵树通过一个长度为 <code>n - 1</code>&nbsp;的二维数组&nbsp;<code>edges</code>&nbsp;表示，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, length<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;之间有一条长度为&nbsp;<code>length<sub>i</sub></code>&nbsp;的边。同时给你一个整数数组&nbsp;<code>nums</code>&nbsp;，其中&nbsp;<code>nums[i]</code>&nbsp;表示节点 <code>i</code>&nbsp;的值。</p>

<p><strong>特殊路径</strong>&nbsp;指的是树中一条从祖先节点 <strong>往下</strong> 到后代节点且经过节点的值 <strong>互不相同</strong>&nbsp;的路径。</p>

<p><b>注意</b>&nbsp;，一条路径可以开始和结束于同一节点。</p>

<p>请你返回一个长度为 2 的数组&nbsp;<code data-stringify-type="code">result</code>&nbsp;，其中&nbsp;<code>result[0]</code>&nbsp;是 <strong>最长</strong>&nbsp;特殊路径的 <strong>长度</strong>&nbsp;，<code>result[1]</code>&nbsp;是所有 <strong>最长</strong>特殊路径中的 <strong>最少</strong>&nbsp;节点数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1,2],[1,2,3],[1,3,5],[1,4,4],[2,5,6]], nums = [2,1,2,1,3,1]</span></p>

<p><span class="example-io"><b>输出：</b>[6,2]</span></p>

<p><strong>解释：</strong></p>

<h4>下图中，<code>nums</code>&nbsp;所代表节点的值用对应颜色表示。</h4>

<p><img alt="" src="./images/tree3.jpeg" style="width: 250px; height: 350px;" /></p>

<p>最长特殊路径为&nbsp;<code>2 -&gt; 5</code> 和&nbsp;<code>0 -&gt; 1 -&gt; 4</code>&nbsp;，两条路径的长度都为 6 。所有特殊路径里，节点数最少的路径含有 2 个节点。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[1,0,8]], nums = [2,2]</span></p>

<p><span class="example-io"><b>输出：</b>[0,1]</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/tree4.jpeg" style="width: 190px; height: 75px;" /></p>

<p>最长特殊路径为&nbsp;<code>0</code> 和&nbsp;<code>1</code>&nbsp;，两条路径的长度都为 0 。所有特殊路径里，节点数最少的路径含有 1&nbsp;个节点。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup><span style="font-size: 10.8333px;">4</span></sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= length<sub>i</sub> &lt;= 10<sup>3</sup></code></li>
	<li><code>nums.length == n</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 特殊路径要求树上一段路径中结点值互不相同（或按题意至多一种重复）。 $n\le 5\times 10^4$，不能枚举所有路径。
>
> 树路径的窗口可以用 DFS 深度与「每种值上次出现的深度」来刻画：一旦当前路径上出现重复值，左端必须收到该值上一次出现位置之后。
>
> 因此从根向下走，维护前缀边权和与各值最近下标，用双指针把合法起点压在栈里。路径长度与结点数同时更新，得到最长特殊路径及其最少结点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A special path is a tree path whose node values are unique (or, per the statement, allow at most one kind of repeat). $n\le 5\times 10^4$ forbids enumerating paths.
>
> A path window is described by DFS depth and the last depth of each value: a repeated value forces the left end past its previous occurrence.
>
> We walk from the root, keep prefix edge weights and last positions, and two-pointer the legal start on the stack. Length and node count are updated together to obtain the longest special path with the fewest nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点值 nums"]) --> A["建邻接表并从根启动 DFS 维护前缀距离栈"]
    A --> B["用数组记录当前路径每种值上次出现的深度"]
    B --> C{"当前节点值已在合法窗口内出现?"}
    C -->|"是"| D["将窗口上界 depth_limit 收紧至旧位置下一层"]
    C -->|"否"| E["保持当前合法起始深度不变"]
    D --> F["用当前前缀距与上界距更新最长路径与最少点数"]
    E --> F
    F --> Z(["返回 [最长路径长, 最少节点数]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3425 Longest Special Path.js](./3425%20Longest%20Special%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-special-path/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number[]}
 */
var longestSpecialPath = function(edges, nums) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, l] of edges) {
        adj[u].push([v, l]);
        adj[v].push([u, l]);
    }
    let maxVal = 0;
    for (const v of nums) {
        if (v > maxVal) maxVal = v;
    }
    const lastDepth = new Int32Array(maxVal + 1).fill(-1);
    const prefix = new Int32Array(n);

    let maxLen = -1;
    let minNodes = Infinity;

    const stkU = [0];
    const stkP = [-1];
    const stkD = [0];
    const stkL = [-1];
    const stkDist = [0];

    while (stkU.length > 0) {
        const u = stkU.pop();
        const p = stkP.pop();
        if (u < 0) {
            lastDepth[nums[~u]] = p;
            continue;
        }
        const d = stkD.pop();
        const left = stkL.pop();
        const dist = stkDist.pop();

        prefix[d] = dist;
        const val = nums[u];
        const prevD = lastDepth[val];
        lastDepth[val] = d;
        const newLeft = prevD > left ? prevD : left;

        const len = dist - prefix[newLeft + 1];
        const nodes = d - newLeft;
        if (len > maxLen || (len === maxLen && nodes < minNodes)) {
            maxLen = len;
            minNodes = nodes;
        }

        stkU.push(~u);
        stkP.push(prevD);

        for (const [v, w] of adj[u]) {
            if (v === p) continue;
            stkU.push(v);
            stkP.push(u);
            stkD.push(d + 1);
            stkL.push(newLeft);
            stkDist.push(dist + w);
        }
    }
    return [maxLen, minNodes];
};
```

### Go

> 源码：[3425 Longest Special Path.go](./3425%20Longest%20Special%20Path.go)

```go
// @desc see:https://leetcode.com/problems/longest-special-path/description/

func longestSpecialPath(edges [][]int, nums []int) []int {
	type edge struct{ to, weight int }
	g := make([][]edge, len(nums))
	for _, e := range edges {
		x, y, w := e[0], e[1], e[2]
		g[x] = append(g[x], edge{y, w})
		g[y] = append(g[y], edge{x, w})
	}

	maxLen := -1
	minNodes := 0
	dis := []int{0}
	// 颜色 -> 该颜色最近一次出现的深度 +1，注意这里已经 +1 了，下面不需要再 +1
	lastDepth := map[int]int{}

	var dfs func(int, int, int, int)
	dfs = func(x, fa, topDepth, last1 int) {
		color := nums[x]
		last2 := lastDepth[color]
		topDepth = max(topDepth, min(last1, last2)) // 维护窗口左端点

		length := dis[len(dis)-1] - dis[topDepth]
		nodes := len(dis) - topDepth
		if length > maxLen || length == maxLen && nodes < minNodes {
			maxLen = length
			minNodes = nodes
		}

		lastDepth[color] = len(dis)
		for _, e := range g[x] {
			y := e.to
			if y != fa {
				dis = append(dis, dis[len(dis)-1]+e.weight)
				dfs(y, x, topDepth, max(last1, last2)) // 维护 last1
				dis = dis[:len(dis)-1] // 恢复现场
			}
		}
		lastDepth[color] = last2 // 恢复现场
	}

	dfs(0, -1, 0, 0)
	return []int{maxLen, minNodes}
}
```

### Rust

> 源码：[3425 Longest Special Path.rs](./3425%20Longest%20Special%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-special-path/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_special_path(edges: Vec<Vec<i32>>, nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (x, y, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[x].push((y, w));
            g[y].push((x, w));
        }

        struct State<'a> {
            g: &'a [Vec<(usize, i32)>],
            nums: &'a [i32],
            dis: Vec<i32>,
            last_depth: HashMap<i32, usize>,
            max_len: i32,
            min_nodes: i32,
        }

        fn dfs(st: &mut State<'_>, x: usize, fa: usize, mut top_depth: usize, last1: usize) {
            let color = st.nums[x];
            let last2 = *st.last_depth.get(&color).unwrap_or(&0);
            top_depth = top_depth.max(last1.min(last2));

            let length = *st.dis.last().unwrap() - st.dis[top_depth];
            let nodes = (st.dis.len() - top_depth) as i32;
            if length > st.max_len || (length == st.max_len && nodes < st.min_nodes) {
                st.max_len = length;
                st.min_nodes = nodes;
            }

            st.last_depth.insert(color, st.dis.len());
            for &(y, w) in &st.g[x] {
                if y != fa {
                    let next_dis = *st.dis.last().unwrap() + w;
                    st.dis.push(next_dis);
                    dfs(st, y, x, top_depth, last1.max(last2));
                    st.dis.pop();
                }
            }
            st.last_depth.insert(color, last2);
        }

        let mut st = State {
            g: &g,
            nums: &nums,
            dis: vec![0],
            last_depth: HashMap::new(),
            max_len: -1,
            min_nodes: 0,
        };
        dfs(&mut st, 0, usize::MAX, 0, 0);
        vec![st.max_len, st.min_nodes]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3425](https://leetcode.cn/problems/longest-special-path/description/) · [LeetCode #3425](https://leetcode.com/problems/longest-special-path/description/)。
