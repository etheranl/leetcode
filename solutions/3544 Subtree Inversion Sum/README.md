# [3544. 子树反转和 (Subtree Inversion Sum)](https://leetcode.cn/problems/subtree-inversion-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/subtree-inversion-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subtree-inversion-sum/description/) | 源码：[JavaScript](./3544%20Subtree%20Inversion%20Sum.js) · [Go](./3544%20Subtree%20Inversion%20Sum.go) · [Rust](./3544%20Subtree%20Inversion%20Sum.rs)

## 题目描述

<p data-end="551" data-start="302">给你一棵以节点 <code>0</code> 为根节点包含 <code>n</code>&nbsp;个节点的无向树，节点编号从 0 到 <code>n - 1</code>。该树由长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条边。</p>

<p data-end="670" data-start="553">同时给你一个整数 <code>k</code>&nbsp;和长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums[i]</code> 表示节点 <code>i</code> 的值。</p>

<p data-end="763" data-start="672">你可以对部分节点执行&nbsp;<strong>反转操作&nbsp;</strong>，该操作需满足以下条件：</p>

<ul data-end="1247" data-start="765">
	<li data-end="890" data-start="765">
	<p data-end="799" data-start="767"><strong data-end="799" data-start="767">子树反转操作：</strong></p>
	<ul data-end="890" data-start="802">
		<li data-end="887" data-start="802">
		<p data-end="887" data-start="804">当你反转一个节点时，以该节点为根的 <span data-keyword="subtree-of-node">子树</span> 中所有节点的值都乘以 -1。</p>
		</li>
	</ul>
	</li>
	<li data-end="1247" data-start="891">
	<p data-end="931" data-start="893"><strong data-end="931" data-start="893">反转之间的距离限制：</strong></p>
	<ul data-end="1247" data-start="934">
		<li data-end="1020" data-start="934">
		<p data-end="1020" data-start="936">你只能在一个节点与其他已反转节点“足够远”的情况下反转它。</p>
		</li>
		<li data-end="1247" data-start="1023">
		<p data-end="1247" data-start="1025">具体而言，如果你反转两个节点 <code>a</code> 和 <code>b</code>，并且其中一个是另一个的祖先（即 <code>LCA(a, b) = a</code> 或 <code>LCA(a, b) = b</code>），那么它们之间的距离（它们之间路径上的边数）必须至少为 <code>k</code>。</p>
		</li>
	</ul>
	</li>
</ul>

<p data-end="1358" data-start="1249">返回应用&nbsp;<strong>反转操作&nbsp;</strong>后树上节点值的&nbsp;<strong>最大&nbsp;</strong>可能&nbsp;<strong>总和&nbsp;</strong>。</p>
在一棵有根树中，某个节点 <code>v</code> 的子树是指所有路径到根节点包含 <code>v</code> 的节点集合。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]], nums = [4,-8,-6,3,7,-2,5], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">27</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/1746839116-jjqxSJ-tree1-3.jpg" style="width: 311px; height: 202px;" /></p>

<ul>
	<li>对节点 0、3、4 和 6 执行反转操作。</li>
	<li>最终的 <code data-end="1726" data-start="1720">nums</code> 数组为 <code data-end="1760" data-start="1736">[-4, 8, 6, 3, 7, 2, 5]</code>，总和为 27。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">edges = [[0,1],[1,2],[2,3],[3,4]], nums = [-1,3,-2,4,-5], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">9</span></p>

<p><strong>解释:</strong></p>

<p><img alt="" src="./images/1746839116-ClbwfM-tree2-1.jpg" style="width: 371px; height: 71px;" /></p>

<ul>
	<li>对节点 4 执行反转操作。</li>
	<li>最终的 <code data-end="2569" data-start="2563">nums</code> 数组变为 <code data-end="2603" data-start="2584">[-1, 3, -2, 4, 5]</code>，总和为 9。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">edges = [[0,1],[0,2]], nums = [0,-1,-2], k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>对节点 1 和 2 执行反转操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>nums.length == n</code></li>
	<li><code>-5 * 10<sup>4</sup> &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
	<li>输入保证 <code>edges</code> 表示的是一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 反转子树即将其中所有值乘 $-1$，且若两个反转点有祖先后代关系，则距离至少为 $k$。 $n \le 5 \cdot 10^4$、 $k \le 50$，应对距离维做树形 DP。
>
> 在每个结点记录：当前符号下、距离最近一次祖先反转还有若干步时的最大子树和。转移枚举是否在本结点反转（受距离限制），并将子结点结果相加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inverting a subtree multiplies every value by $-1$, and two inversions on an ancestor–descendant pair must be at least $k$ apart. $n \le 5 \cdot 10^4$ and $k \le 50$ suggest a tree DP that keeps the distance dimension.
>
> At each node store the best subtree sum under the current sign and the remaining distance since the last ancestor inversion. The transition decides whether to invert here (if the distance allows) and sums the children.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges、点权 nums 与距离 k"]) --> A["构建无向树并选定节点 0 为根"]
    A --> B["树形 DP 记录子树、符号与距上次反转步数"]
    B --> C["DFS 收集子节点在对应步数下的最优和"]
    C --> D{"当前距上次反转步数 ≥ k?"}
    D -->|"是"| E["比较反转当前子树与不反转的收益取较大"]
    D -->|"否"| F["仅允许不反转当前子树并向上传递"]
    E --> Z(["返回根节点最大子树反转和"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3544 Subtree Inversion Sum.js](./3544%20Subtree%20Inversion%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subtree-inversion-sum/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subtreeInversionSum = function(edges, nums, k) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const total = new Float64Array(n);
  const pos = new Float64Array(n);
  const neg = new Float64Array(n);
  const dp0 = [];
  const dp1 = [];

  const stk = [0];
  while (stk.length) {
    const u = stk.pop();
    if (u >= 0) {
      dp0.push(0);
      dp1.push(0);
      total[u] = nums[u];
      stk.push(~u);
      const list = adj[u];
      for (let i = 0; i < list.length; i++) {
        const v = list[i];
        if (v === parent[u]) continue;
        parent[v] = u;
        stk.push(v);
      }
    } else {
      const node = ~u;
      const d0 = dp0.pop();
      const d1 = dp1.pop();
      const curTotal = total[node];
      const curPos = Math.max(pos[node], d1 - 2 * curTotal);
      const curNeg = Math.max(neg[node], d0 + 2 * curTotal);
      pos[node] = curPos;
      neg[node] = curNeg;
      if (dp0.length >= k) {
        dp0[dp0.length - k] += curPos;
        dp1[dp1.length - k] += curNeg;
      }
      const p = parent[node];
      if (p !== -1) {
        total[p] += curTotal;
        pos[p] += curPos;
        neg[p] += curNeg;
      }
    }
  }
  return total[0] + pos[0];
};
```

### Go

> 源码：[3544 Subtree Inversion Sum.go](./3544%20Subtree%20Inversion%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/subtree-inversion-sum/description/

import "math"
func subtreeInversionSum1(edges [][]int, nums []int, k int) int64 {
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}

	memo := make([][][2]int, n)
	for i := range memo {
		memo[i] = make([][2]int, k)
		for j := range memo[i] {
			for p := range memo[i][j] {
				memo[i][j][p] = math.MinInt
			}
		}
	}
	var dfs func(int, int, int, int) int
	dfs = func(x, fa, cd, parity int) int {
		p := &memo[x][cd][parity]
		if *p != math.MinInt {
			return *p
		}

		// 不反转
		res := nums[x] * (1 - parity*2)
		for _, y := range g[x] {
			if y != fa {
				res += dfs(y, x, max(cd-1, 0), parity)
			}
		}

		// 反转
		if cd == 0 {
			s := nums[x] * (parity*2 - 1)
			for _, y := range g[x] {
				if y != fa {
					s += dfs(y, x, k-1, parity^1) // 重置 CD
				}
			}
			res = max(res, s)
		}

		*p = res
		return res
	}
	return int64(dfs(0, -1, 0, 0))
}

func subtreeInversionSum2(edges [][]int, nums []int, k int) int64 {
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}

	var dfs func(int, int) [][2]int
	dfs = func(x, fa int) [][2]int {
		v := nums[x]
		res := make([][2]int, k)
		for cd := range res {
			res[cd] = [2]int{v, -v}
		}

		s0, s1 := -v, v
		for _, y := range g[x] {
			if y == fa {
				continue
			}
			fy := dfs(y, x)
			// 不反转
			for cd := range res {
				res[cd][0] += fy[max(cd-1, 0)][0]
				res[cd][1] += fy[max(cd-1, 0)][1]
			}
			// 反转
			s0 += fy[k-1][1]
			s1 += fy[k-1][0]
		}
		// 反转
		res[0][0] = max(res[0][0], s0)
		res[0][1] = max(res[0][1], s1)

		return res
	}

	return int64(dfs(0, -1)[0][0])
}

func subtreeInversionSum(edges [][]int, nums []int, k int) int64 {
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], y)
		g[y] = append(g[y], x)
	}

	f := [][2]int{}
	var dfs func(int, int) (int, int, int)
	dfs = func(x, fa int) (int, int, int) {
		f = append(f, [2]int{}) // 用于刷表

		s := nums[x]             // 子树和
		notInv0, notInv1 := 0, 0 // 不反转 x 时的额外增量（0 表示上面反转了偶数次，1 表示上面反转了奇数次）
		for _, y := range g[x] {
			if y == fa {
				continue
			}
			sy, y0, y1 := dfs(y, x)
			s += sy
			// 不反转 x，反转次数的奇偶性不变
			notInv0 += y0
			notInv1 += y1
		}

		subRes := f[len(f)-1] // 被刷表后的结果
		f = f[:len(f)-1]

		// 反转 x
		// x 上面反转了偶数次，反转 x 会带来 -2 倍子树和的增量，且对于 x 的 k 级后代来说，上面反转了奇数次（所以是 subRes1）
		inv0 := subRes[1] - s*2
		// x 上面反转了奇数次，反转 x 会带来 2 倍子树和的增量，且对于 x 的 k 级后代来说，上面反转了偶数次（所以是 subRes0）
		inv1 := subRes[0] + s*2

		res0 := max(notInv0, inv0)
		res1 := max(notInv1, inv1)

		// 刷表法：更新 x 的 k 级祖先的状态
		if len(f) >= k {
			f[len(f)-k][0] += res0
			f[len(f)-k][1] += res1
		}

		return s, res0, res1
	}

	s, res0, _ := dfs(0, -1)
	return int64(s + res0) // 对于根节点来说，上面一定反转了偶数次（0 次）
}
```

### Rust

> 源码：[3544 Subtree Inversion Sum.rs](./3544%20Subtree%20Inversion%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/subtree-inversion-sum/description/

impl Solution {
    pub fn subtree_inversion_sum(edges: Vec<Vec<i32>>, nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k = k as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stk = vec![0usize];
        while let Some(u) = stk.pop() {
            order.push(u);
            for &v in &adj[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stk.push(v);
                }
            }
        }

        let mut dp = vec![Vec::<[i64; 2]>::new(); n];
        for u in order.into_iter().rev() {
            let v = nums[u] as i64;
            let mut res = vec![[v, -v]; k];
            let (mut s0, mut s1) = (-v, v);
            for &y in &adj[u] {
                if y == parent[u] {
                    continue;
                }
                let fy = std::mem::take(&mut dp[y]);
                for cd in 0..k {
                    let prev_cd = cd.saturating_sub(1);
                    res[cd][0] += fy[prev_cd][0];
                    res[cd][1] += fy[prev_cd][1];
                }
                s0 += fy[k - 1][1];
                s1 += fy[k - 1][0];
            }
            res[0][0] = res[0][0].max(s0);
            res[0][1] = res[0][1].max(s1);
            dp[u] = res;
        }

        dp[0][0][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3544](https://leetcode.cn/problems/subtree-inversion-sum/description/) · [LeetCode #3544](https://leetcode.com/problems/subtree-inversion-sum/description/)。
