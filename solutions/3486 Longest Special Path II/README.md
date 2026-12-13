# [3486. 最长特殊路径 II (Longest Special Path II)](https://leetcode.cn/problems/longest-special-path-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-special-path-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-special-path-ii/description/) | 源码：[JavaScript](./3486%20Longest%20Special%20Path%20II.js) · [Go](./3486%20Longest%20Special%20Path%20II.go) · [Rust](./3486%20Longest%20Special%20Path%20II.rs)

## 题目描述

<p>给你一棵无向树，根节点为 <code>0</code>，树有 <code>n</code> 个节点，节点编号从 <code>0</code> 到 <code>n - 1</code>。这个树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, length<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条长度为 <code>length<sub>i</sub></code>&nbsp;的边。同时给你一个整数数组 <code>nums</code>，其中 <code>nums[i]</code> 表示节点 <code>i</code> 的值。</p>

<p>一条&nbsp;<strong>特殊路径&nbsp;</strong>定义为一个从祖先节点到子孙节点的&nbsp;<strong>向下&nbsp;</strong>路径，路径中所有节点值都是唯一的，最多允许有一个值出现两次。</p>

<p>返回一个大小为 2 的数组 <code data-stringify-type="code">result</code>，其中 <code>result[0]</code> 是&nbsp;<strong>最长&nbsp;</strong>特殊路径的 <b data-stringify-type="bold">长度&nbsp;</b>，<code>result[1]</code> 是所有&nbsp;<strong>最长&nbsp;</strong>特殊路径中的&nbsp;<b data-stringify-type="bold">最少&nbsp;</b>节点数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1,1],[1,2,3],[1,3,1],[2,4,6],[4,7,2],[3,5,2],[3,6,5],[6,8,3]], nums = [1,1,0,3,1,2,1,1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">[9,3]</span></p>

<p><strong>解释：</strong></p>

<p>在下图中，节点的颜色代表它们在 <code>nums</code> 中的对应值。</p>

<p><img alt="" src="./images/e1.png" style="width: 190px; height: 270px;" /></p>

<p>最长的特殊路径是 <code>1 -&gt; 2 -&gt; 4</code> 和 <code>1 -&gt; 3 -&gt; 6 -&gt; 8</code>，两者的长度都是 9。所有最长特殊路径中最小的节点数是 3 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[1,0,3],[0,2,4],[0,3,5]], nums = [1,1,0,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[5,2]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/e2.png" style="width: 150px; height: 110px;" /></p>

<p>最长路径是 <code>0 -&gt; 3</code>，由 2 个节点组成，长度为 5。</p>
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
	<li>输入保证 <code>edges</code>&nbsp;是一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 类似，但路径上允许恰好一种值出现两次，其余仍唯一。 $n\le 5\times 10^4$，仍走树上滑窗。
>
> 窗口左端现在由「第二种重复值」决定：第一次重复可以留下，再出现重复必须把左端推过更早的那次。
>
> DFS 维护每种值的出现下标列表与前缀边权。用至多一个「已使用的重复」标记收缩左端，同时更新最长路径与最少结点数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Like part I, except one value may appear twice and the others must stay unique. $n\le 5\times 10^4$ still wants a sliding window on the tree.
>
> The left end is now governed by a second repeat: the first duplicate may stay, and a further repeat pushes the window past the earlier occurrence.
>
> DFS keeps last-position lists and prefix edge weights. At most one “used duplicate” flag shrinks the left end while we update the longest path and its fewest nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点值 nums"]) --> A["建图后从根 0 起 DFS，维护前缀距离与各值最近两次深度"]
    A --> B["遇值重复时至多保留一次额外重复，再冲突则推高左端"]
    B --> C["用当前深度减去左端更新最长路径与最少节点数"]
    C --> D["递归子树并在回溯时恢复状态历史"]
    D --> Z(["返回最长特殊路径长度与最少节点数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3486 Longest Special Path II.js](./3486%20Longest%20Special%20Path%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-special-path-ii/description/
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
    const stkL0 = [-1];
    const stkL1 = [-1];
    const stkDist = [0];

    while (stkU.length > 0) {
        const u = stkU.pop();
        const p = stkP.pop();
        if (u < 0) {
            lastDepth[nums[~u]] = p;
            continue;
        }
        const d = stkD.pop();
        const l0 = stkL0.pop();
        const l1 = stkL1.pop();
        const dist = stkDist.pop();

        prefix[d] = dist;
        const val = nums[u];
        const prevD = lastDepth[val];
        lastDepth[val] = d;

        let nl0 = l0;
        let nl1 = l1;
        if (prevD > nl0) {
            nl1 = nl0;
            nl0 = prevD;
        } else if (prevD > nl1) {
            nl1 = prevD;
        }

        const len = dist - prefix[nl1 + 1];
        const nodes = d - nl1;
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
            stkL0.push(nl0);
            stkL1.push(nl1);
            stkDist.push(dist + w);
        }
    }
    return [maxLen, minNodes];
};
```

### Go

> 源码：[3486 Longest Special Path II.go](./3486%20Longest%20Special%20Path%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-special-path-ii/description/

func longestSpecialPath(edges [][]int, nums []int) []int {
	n := len(nums)
	type edge struct {
		to, w int
	}
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, l := e[0], e[1], e[2]
		adj[u] = append(adj[u], edge{v, l})
		adj[v] = append(adj[v], edge{u, l})
	}

	maxVal := 0
	for _, v := range nums {
		if v > maxVal {
			maxVal = v
		}
	}
	lastDepth := make([]int, maxVal+1)
	for i := range lastDepth {
		lastDepth[i] = -1
	}
	prefix := make([]int, n)

	maxLen := -1
	minNodes := n + 1

	type frame struct {
		u, p, d, l0, l1, dist int
		exit                  bool
	}
	stk := []frame{{0, -1, 0, -1, -1, 0, false}}

	for len(stk) > 0 {
		f := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		if f.exit {
			lastDepth[nums[f.u]] = f.p
			continue
		}

		prefix[f.d] = f.dist
		val := nums[f.u]
		prevD := lastDepth[val]
		lastDepth[val] = f.d

		nl0, nl1 := f.l0, f.l1
		if prevD > nl0 {
			nl1 = nl0
			nl0 = prevD
		} else if prevD > nl1 {
			nl1 = prevD
		}

		length := f.dist - prefix[nl1+1]
		nodes := f.d - nl1
		if length > maxLen || (length == maxLen && nodes < minNodes) {
			maxLen = length
			minNodes = nodes
		}

		stk = append(stk, frame{u: f.u, p: prevD, exit: true})
		for _, e := range adj[f.u] {
			if e.to == f.p {
				continue
			}
			stk = append(stk, frame{e.to, f.u, f.d + 1, nl0, nl1, f.dist + e.w, false})
		}
	}

	return []int{maxLen, minNodes}
}
```

### Rust

> 源码：[3486 Longest Special Path II.rs](./3486%20Longest%20Special%20Path%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-special-path-ii/description/

impl Solution {
    pub fn longest_special_path(edges: Vec<Vec<i32>>, nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let max_val = *nums.iter().max().unwrap_or(&0) as usize;
        let mut last_depth = vec![-1isize; max_val + 1];
        let mut prefix = vec![0i32; n];

        let mut max_len = -1i32;
        let mut min_nodes = i32::MAX;

        enum Frame {
            Enter {
                u: usize,
                p: usize,
                d: isize,
                l0: isize,
                l1: isize,
                dist: i32,
            },
            Exit {
                val: usize,
                prev_d: isize,
            },
        }

        let mut stk = Vec::with_capacity(2 * n);
        stk.push(Frame::Enter {
            u: 0,
            p: usize::MAX,
            d: 0,
            l0: -1,
            l1: -1,
            dist: 0,
        });

        while let Some(frame) = stk.pop() {
            match frame {
                Frame::Exit { val, prev_d } => {
                    last_depth[val] = prev_d;
                }
                Frame::Enter {
                    u,
                    p,
                    d,
                    l0,
                    l1,
                    dist,
                } => {
                    prefix[d as usize] = dist;
                    let val = nums[u] as usize;
                    let prev_d = last_depth[val];
                    last_depth[val] = d;

                    let (mut nl0, mut nl1) = (l0, l1);
                    if prev_d > nl0 {
                        nl1 = nl0;
                        nl0 = prev_d;
                    } else if prev_d > nl1 {
                        nl1 = prev_d;
                    }

                    let len = dist - prefix[(nl1 + 1) as usize];
                    let nodes = (d - nl1) as i32;
                    if len > max_len || (len == max_len && nodes < min_nodes) {
                        max_len = len;
                        min_nodes = nodes;
                    }

                    stk.push(Frame::Exit { val, prev_d });
                    for &(v, w) in &adj[u] {
                        if v != p {
                            stk.push(Frame::Enter {
                                u: v,
                                p: u,
                                d: d + 1,
                                l0: nl0,
                                l1: nl1,
                                dist: dist + w,
                            });
                        }
                    }
                }
            }
        }

        vec![max_len, min_nodes]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3486](https://leetcode.cn/problems/longest-special-path-ii/description/) · [LeetCode #3486](https://leetcode.com/problems/longest-special-path-ii/description/)。
