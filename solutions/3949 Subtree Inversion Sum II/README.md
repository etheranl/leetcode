# [3949. 子树反转和 II (Subtree Inversion Sum II) 🔒](https://leetcode.cn/problems/subtree-inversion-sum-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/subtree-inversion-sum-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subtree-inversion-sum-ii/description/) | 源码：[JavaScript](./3949%20Subtree%20Inversion%20Sum%20II.js) · [Go](./3949%20Subtree%20Inversion%20Sum%20II.go) · [Rust](./3949%20Subtree%20Inversion%20Sum%20II.rs)

## 题目描述

<p data-end="551" data-start="302">给你一棵以节点 <code>0</code> 为根节点包含 <code>n</code>&nbsp;个节点的无向树，节点编号从 0 到 <code>n - 1</code>。该树由长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间有一条边。</p>

<p data-end="670" data-start="553">同时给你一个整数 <code>k</code>&nbsp;和长度为 <code>n</code> 的整数数组 <code>nums</code>，其中 <code>nums[i]</code> 表示节点 <code>i</code> 的值。</p>

<p data-end="763" data-start="672">你可以对节点的 <span data-keyword="subset">子集</span> 执行&nbsp;<strong>反转操作&nbsp;</strong>，该操作需满足以下条件：</p>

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
		<p data-end="1247" data-start="1025">如果你反转两个节点 <code>a</code> 和 <code>b</code>，它们之间的距离（它们之间唯一路径上的边数）必须至少为 <code>k</code>。</p>
		</li>
	</ul>
	</li>
</ul>

<p data-end="1358" data-start="1249">返回应用&nbsp;<strong>反转操作&nbsp;</strong>后树上节点值的&nbsp;<strong>最大&nbsp;</strong>可能&nbsp;<strong>总和&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[0,2],[0,3],[1,4],[1,5]], nums = [1,0,-10,3,4,5], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>23</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/4183example1drawio.png" style="width: 602px; height: 221px;" /></p>

<p>在将节点 2 为根的子树反转后，最大和变为 <code>1 + 0 + 10 + 3 + 4 + 5 = 23</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[1,2]], nums = [5,-10,-10], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>25</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/4183example2drawio.png" style="width: 531px; height: 63px;" /></strong></p>

<p>在反转以节点 1 为根的子树后，最大和变为 <code>5 + 10 + 10 = 25</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[0,2]], nums = [1,-5,-6], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/4183example3drawio.png" style="width: 461px; height: 141px;" /></p>

<ul>
	<li>在反转以节点 1 和 2 为根的子树后，<code>nums = [1, 5, 6]</code>。</li>
	<li>这是有效的，因为节点 1 和 2 相隔两条边（<code>1 → 0</code> 和&nbsp;<code>0 → 2</code>），距离至少为&nbsp;<code>k</code>。</li>
	<li>最大和是&nbsp;<code>1 + 5 + 6 = 12</code>。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[0,2]], nums = [1,-5,-6], k = 3</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/4183example4drawio.png" style="width: 461px; height: 142px;" /></p>

<ul>
	<li>在节点 0 的子树反转后，<code>nums = [-1, 5, 6]</code>。</li>
	<li>最大和是&nbsp;<code>(-1) + 5 + 6 = 10</code>。</li>
	<li>请注意，我们无法反转节点 1 和 2，因为它们的距离是 <code>2 &lt; k = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>2 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= edges[i][0], edges[i][1] &lt; n</code></li>
	<li><code>-4 * 10<sup>4</sup> &lt;= nums[i] &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
	<li>保证 <code>edges</code>&nbsp;能够形成一棵树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 5\times 10^4$、 $k\le 50$，枚举反转子集不可行。一次反转把整棵子树乘 $-1$，两次反转在重叠处抵消；距离至少为 $k$ 限制了链上相邻两次反转的间隔。
>
> 树上 DP：对每个结点记录「距离上次反转还有 $t$ 步」时，选或不选反转的最大子树和。转移沿父边把剩余冷却距离减一，冷却未结束则不能再反转。
>
> 仓库中该题尚无实现代码，思考止于「带冷却距离的树上反转 DP」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 5\times 10^4$ and $k\le 50$, so listing inversion subsets is impossible. An inversion multiplies a whole subtree by $-1$; overlapping inversions cancel, and distance $\ge k$ forbids two inversions too close on a path.
>
> A tree DP at each node stores the best suffix sum given that $t$ steps remain until another inversion is allowed. The parent edge decrements that cooldown; a new inversion is illegal while it is positive.
>
> This directory has no implemented solution yet; the walkthrough stops at that cooldown DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges、权值 nums 与冷却 k"]) --> A["建立邻接表并执行后序树形 DP"]
    A --> B["dp[u][t] 记录距上次反转剩余冷却 t 步最大子树和"]
    B --> C{"当前剩余冷却 t 是否等于 0?"}
    C -->|"是"| D["可选择反转子树符号取反并重置冷却为 k-1"]
    C -->|"否"| E["不可反转且子节点继承冷却 t-1"]
    D --> F["与不反转分支比较取较大子树和"]
    E --> F
    F --> Z(["返回根节点最大子树和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3949 Subtree Inversion Sum II.js](./3949%20Subtree%20Inversion%20Sum%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/
 */

var subtreeInversionSum = function(edges, nums, k) {
  const n = nums.length;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const half = k >> 1;
  const makeDp = (val) => new Float64Array(k).fill(val);
  const stk = [[0, -1, 0, makeDp(nums[0]), makeDp(nums[0])]];

  while (stk.length > 0) {
    const top = stk[stk.length - 1];
    const u = top[0], p = top[1];
    const neighbors = adj[u];
    while (top[2] < neighbors.length && neighbors[top[2]] === p) top[2]++;

    if (top[2] < neighbors.length) {
      const v = neighbors[top[2]++];
      stk.push([v, u, 0, makeDp(nums[v]), makeDp(nums[v])]);
    } else {
      stk.pop();
      const dp1 = top[3], dp2 = top[4];
      const mx = Math.max(dp1[0], -dp2[k - 1]);
      const mn = Math.min(dp2[0], -dp1[k - 1]);
      for (let i = k - 1; i > 0; i--) {
        dp1[i] = dp1[i - 1];
        dp2[i] = dp2[i - 1];
      }
      dp1[0] = mx;
      dp2[0] = mn;

      if (stk.length === 0) return dp1[0];
      const parentTop = stk[stk.length - 1];
      const pDp1 = parentTop[3], pDp2 = parentTop[4];
      for (let i = 0; i < half; i++) {
        const j = k - 2 - i;
        pDp1[i] = Math.max(pDp1[i] + dp1[j], pDp1[j] + dp1[i]);
        pDp2[i] = Math.min(pDp2[i] + dp2[j], pDp2[j] + dp2[i]);
      }
      for (let i = half; i < k; i++) {
        pDp1[i] += dp1[i];
        pDp2[i] += dp2[i];
      }
      for (let i = k - 2; i >= 0; i--) {
        if (pDp1[i + 1] > pDp1[i]) pDp1[i] = pDp1[i + 1];
        if (pDp2[i + 1] < pDp2[i]) pDp2[i] = pDp2[i + 1];
      }
    }
  }
  return 0;
};
```

### Go

> 源码：[3949 Subtree Inversion Sum II.go](./3949%20Subtree%20Inversion%20Sum%20II.go)

```go
// @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/

func subtreeInversionSum(edges [][]int, nums []int, k int) int64 {
	n := len(nums)
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	half := k >> 1
	makeDp := func(val int64) []int64 {
		dp := make([]int64, k)
		for i := range dp {
			dp[i] = val
		}
		return dp
	}

	type frame struct {
		u, p, idx int
		dp1, dp2  []int64
	}
	stk := []frame{{u: 0, p: -1, idx: 0, dp1: makeDp(int64(nums[0])), dp2: makeDp(int64(nums[0]))}}

	for len(stk) > 0 {
		top := &stk[len(stk)-1]
		u, p := top.u, top.p
		neighbors := adj[u]
		for top.idx < len(neighbors) && neighbors[top.idx] == p {
			top.idx++
		}
		if top.idx < len(neighbors) {
			v := neighbors[top.idx]
			top.idx++
			stk = append(stk, frame{u: v, p: u, idx: 0, dp1: makeDp(int64(nums[v])), dp2: makeDp(int64(nums[v]))})
		} else {
			dp1, dp2 := top.dp1, top.dp2
			stk = stk[:len(stk)-1]
			mx := dp1[0]
			if -dp2[k-1] > mx {
				mx = -dp2[k-1]
			}
			mn := dp2[0]
			if -dp1[k-1] < mn {
				mn = -dp1[k-1]
			}
			for i := k - 1; i > 0; i-- {
				dp1[i] = dp1[i-1]
				dp2[i] = dp2[i-1]
			}
			dp1[0] = mx
			dp2[0] = mn

			if len(stk) == 0 {
				return dp1[0]
			}
			parentTop := &stk[len(stk)-1]
			pDp1, pDp2 := parentTop.dp1, parentTop.dp2
			for i := 0; i < half; i++ {
				j := k - 2 - i
				a1, b1 := pDp1[i]+dp1[j], pDp1[j]+dp1[i]
				if b1 > a1 {
					a1 = b1
				}
				pDp1[i] = a1

				a2, b2 := pDp2[i]+dp2[j], pDp2[j]+dp2[i]
				if b2 < a2 {
					a2 = b2
				}
				pDp2[i] = a2
			}
			for i := half; i < k; i++ {
				pDp1[i] += dp1[i]
				pDp2[i] += dp2[i]
			}
			for i := k - 2; i >= 0; i-- {
				if pDp1[i+1] > pDp1[i] {
					pDp1[i] = pDp1[i+1]
				}
				if pDp2[i+1] < pDp2[i] {
					pDp2[i] = pDp2[i+1]
				}
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[3949 Subtree Inversion Sum II.rs](./3949%20Subtree%20Inversion%20Sum%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/subtree-inversion-sum-ii/description/

impl Solution {
    pub fn subtree_inversion_sum(edges: Vec<Vec<i32>>, nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let k_us = k as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let half = k_us >> 1;
        let mut stk = vec![(
            0usize,
            usize::MAX,
            0usize,
            vec![nums[0] as i64; k_us],
            vec![nums[0] as i64; k_us],
        )];

        while let Some(top) = stk.last_mut() {
            let u = top.0;
            let p = top.1;
            while top.2 < adj[u].len() && adj[u][top.2] == p {
                top.2 += 1;
            }
            if top.2 < adj[u].len() {
                let v = adj[u][top.2];
                top.2 += 1;
                stk.push((
                    v,
                    u,
                    0,
                    vec![nums[v] as i64; k_us],
                    vec![nums[v] as i64; k_us],
                ));
            } else {
                let (_, _, _, mut dp1, mut dp2) = stk.pop().unwrap();
                let mx = dp1[0].max(-dp2[k_us - 1]);
                let mn = dp2[0].min(-dp1[k_us - 1]);
                for i in (1..k_us).rev() {
                    dp1[i] = dp1[i - 1];
                    dp2[i] = dp2[i - 1];
                }
                dp1[0] = mx;
                dp2[0] = mn;

                if let Some(parent_top) = stk.last_mut() {
                    let p_dp1 = &mut parent_top.3;
                    let p_dp2 = &mut parent_top.4;
                    for i in 0..half {
                        let j = k_us - 2 - i;
                        p_dp1[i] = (p_dp1[i] + dp1[j]).max(p_dp1[j] + dp1[i]);
                        p_dp2[i] = (p_dp2[i] + dp2[j]).min(p_dp2[j] + dp2[i]);
                    }
                    for i in half..k_us {
                        p_dp1[i] += dp1[i];
                        p_dp2[i] += dp2[i];
                    }
                    for i in (0..k_us - 1).rev() {
                        p_dp1[i] = p_dp1[i].max(p_dp1[i + 1]);
                        p_dp2[i] = p_dp2[i].min(p_dp2[i + 1]);
                    }
                } else {
                    return dp1[0];
                }
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3949](https://leetcode.cn/problems/subtree-inversion-sum-ii/description/) · [LeetCode #3949](https://leetcode.com/problems/subtree-inversion-sum-ii/description/)。
