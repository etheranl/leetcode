# [3367. 移除边之后的权重最大和 (Maximize Sum of Weights after Edge Removals)](https://leetcode.cn/problems/maximize-sum-of-weights-after-edge-removals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-sum-of-weights-after-edge-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/) | 源码：[JavaScript](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.js) · [Go](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.go) · [Rust](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.rs)

## 题目描述

<p>存在一棵具有 <code>n</code> 个节点的<strong>无向</strong>树，节点编号为 <code>0</code> 到 <code>n - 1</code>。给你一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示在树中节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条权重为 <code>w<sub>i</sub></code> 的边。</p>

<p>你的任务是移除零条或多条边，使得：</p>

<ul>
	<li>每个节点与<strong>至多</strong> <code>k</code> 个其他节点有边直接相连，其中 <code>k</code> 是给定的输入。</li>
	<li>剩余边的权重之和&nbsp;<strong>最大化&nbsp;</strong>。</li>
</ul>

<p>返回在进行必要的移除后，剩余边的权重的&nbsp;<strong>最大&nbsp;</strong>可能和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,4],[0,2,2],[2,3,12],[2,4,6]], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">22</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/test1drawio.png" style="width: 250px; height: 250px;" /></p>

<ul>
	<li>节点 2 与其他 3 个节点相连。我们移除边 <code>[0, 2, 2]</code>，确保没有节点与超过 <code>k = 2</code> 个节点相连。</li>
	<li>权重之和为 22，无法获得更大的和。因此，答案是 22。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,5],[1,2,10],[0,3,15],[3,4,20],[3,5,5],[0,6,10]], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">65</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于没有节点与超过 <code>k = 3</code> 个节点相连，我们不移除任何边。</li>
	<li>权重之和为 65。因此，答案是 65。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= n - 1</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= edges[i][0] &lt;= n - 1</code></li>
	<li><code>0 &lt;= edges[i][1] &lt;= n - 1</code></li>
	<li><code>1 &lt;= edges[i][2] &lt;= 10<sup>6</sup></code></li>
	<li>输入保证 <code>edges</code> 形成一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 删边后每个点度数不超过 $k$，使留下的边权和最大。 $n \le 10^5$，需树上 DP。
>
> 对子树返回两个值：父边不强制保留时最多选 $k$ 条指向孩子的边，以及父边已占用一度时最多再选 $k-1$ 条。
>
> 孩子边的增量 $w+b-a$ 若为正则值得保留，取最大的若干条即可。根的两个值取较大者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After deletions every degree is at most $k$, and we want the maximum remaining weight. With $n \le 10^5$ this is a tree DP.
>
> Each subtree returns two values: the best score when the parent edge is free (up to $k$ child edges) and when the parent edge already uses one slot (up to $k-1$).
>
> A child edge is worth keeping when $w+b-a>0$; we take the largest such gains. The root answer is the better of its two values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与度数上限 k"]) --> A["建无向带权邻接表并从根启动 dfs"]
    A --> B["递归求各子树不留/留父边最大和 (a, b)"]
    B --> C["累加各子树 a，收集正增量 w + b - a"]
    C --> D["将正增量数组降序排序"]
    D --> E["分别取前 k 项和与前 k-1 项和"]
    E --> Z(["返回根节点的较大转移值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3367 Maximize Sum of Weights after Edge Removals.js](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/
 */

/**
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
function maximizeSumOfWeights(edges, k) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, w] of edges){
        g[u].push([
            v,
            w
        ]);
        g[v].push([
            u,
            w
        ]);
    }
    const dfs = (u, fa)=>{
        let s = 0;
        const t = [];
        for (const [v, w] of g[u]){
            if (v === fa) continue;
            const [a, b] = dfs(v, u);
            s += a;
            const d = w + b - a;
            if (d > 0) t.push(d);
        }
        t.sort((a, b)=>b - a);
        for(let i = 0; i < Math.min(t.length, k - 1); i++){
            s += t[i];
        }
        const s2 = s;
        if (t.length >= k) {
            s += t[k - 1];
        }
        return [
            s,
            s2
        ];
    };
    const [x, y] = dfs(0, -1);
    return Math.max(x, y);
}
```

### Go

> 源码：[3367 Maximize Sum of Weights after Edge Removals.go](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/

func maximizeSumOfWeights(edges [][]int, k int) int64 {
	n := len(edges) + 1
	g := make([][][]int, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		g[u] = append(g[u], []int{v, w})
		g[v] = append(g[v], []int{u, w})
	}

	var dfs func(u, fa int) (int64, int64)
	dfs = func(u, fa int) (int64, int64) {
		var s int64
		var t []int64
		for _, e := range g[u] {
			v, w := e[0], e[1]
			if v == fa {
				continue
			}
			a, b := dfs(v, u)
			s += a
			d := int64(w) + b - a
			if d > 0 {
				t = append(t, d)
			}
		}
		sort.Slice(t, func(i, j int) bool {
			return t[i] > t[j]
		})
		for i := 0; i < min(len(t), k-1); i++ {
			s += t[i]
		}
		s2 := s
		if len(t) >= k {
			s += t[k-1]
		}
		return s, s2
	}

	x, y := dfs(0, -1)
	return max(x, y)
}
```

### Rust

> 源码：[3367 Maximize Sum of Weights after Edge Removals.rs](./3367%20Maximize%20Sum%20of%20Weights%20after%20Edge%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/

impl Solution {
    pub fn maximize_sum_of_weights(edges: Vec<Vec<i32>>, k: i32) -> i64 {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            g[u].push((v, w));
            g[v].push((u, w));
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(u) = stack.pop() {
            order.push(u);
            for &(v, _) in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stack.push(v);
                }
            }
        }

        let k = k as usize;
        let mut dp0 = vec![0i64; n];
        let mut dp1 = vec![0i64; n];
        for &u in order.iter().rev() {
            let mut s = 0i64;
            let mut t = Vec::new();
            for &(v, w) in &g[u] {
                if v == parent[u] {
                    continue;
                }
                s += dp0[v];
                let d = w + dp1[v] - dp0[v];
                if d > 0 {
                    t.push(d);
                }
            }
            t.sort_unstable_by(|a, b| b.cmp(a));
            for &d in t.iter().take(k - 1) {
                s += d;
            }
            let s2 = s;
            if t.len() >= k {
                s += t[k - 1];
            }
            dp0[u] = s;
            dp1[u] = s2;
        }

        dp0[0].max(dp1[0])
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3367](https://leetcode.cn/problems/maximize-sum-of-weights-after-edge-removals/description/) · [LeetCode #3367](https://leetcode.com/problems/maximize-sum-of-weights-after-edge-removals/description/)。
