# [3593. 使叶子路径成本相等的最小增量 (Minimum Increments to Equalize Leaf Paths)](https://leetcode.cn/problems/minimum-increments-to-equalize-leaf-paths/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-increments-to-equalize-leaf-paths/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/) | 源码：[JavaScript](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.js) · [Go](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.go) · [Rust](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，以及一个无向树，该树以节点 0 为根节点，包含 <code>n</code> 个节点，节点编号从 0 到 <code>n - 1</code>。这棵树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间存在一条边。</p>

<p>每个节点 <code>i</code> 都有一个关联的成本&nbsp;<code>cost[i]</code>，表示经过该节点的成本。</p>

<p><strong>路径得分&nbsp;</strong>定义为路径上所有节点成本的总和。</p>

<p>你的目标是通过给任意数量的节点&nbsp;<strong>增加&nbsp;</strong>成本（可以增加任意非负值），使得所有从根节点到叶子节点的路径得分&nbsp;<strong>相等&nbsp;</strong>。</p>

<p>返回需要增加成本的节点数的&nbsp;<strong>最小值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], cost = [2,1,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1750474560-QqQFdh-screenshot-2025-05-28-at-134018.png" style="width: 180px; height: 145px;" /></p>

<p>树中有两条从根到叶子的路径：</p>

<ul>
	<li>路径 <code>0 → 1</code> 的得分为 <code>2 + 1 = 3</code>。</li>
	<li>路径 <code>0 → 2</code> 的得分为 <code>2 + 3 = 5</code>。</li>
</ul>

<p>为了使所有路径的得分都等于 5，可以将节点 1 的成本增加 2。<br />
仅需增加一个节点的成本，因此输出为 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], cost = [5,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1750474560-MhjFRU-screenshot-2025-05-28-at-134249.png" style="width: 230px; height: 72px;" /></p>

<p>树中只有一条从根到叶子的路径：</p>

<ul>
	<li>路径 <code>0 → 1 → 2</code> 的得分为 <code>5 + 1 + 4 = 10</code>。</li>
</ul>

<p>由于只有一条路径，所有路径的得分天然相等，因此输出为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, edges = [[0,4],[0,1],[1,2],[1,3]], cost = [3,4,1,1,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1750474560-iuUALZ-screenshot-2025-05-28-at-135704.png" style="width: 267px; height: 250px;" /></p>

<p>树中有三条从根到叶子的路径：</p>

<ul>
	<li>路径 <code>0 → 4</code> 的得分为 <code>3 + 7 = 10</code>。</li>
	<li>路径 <code>0 → 1 → 2</code> 的得分为 <code>3 + 4 + 1 = 8</code>。</li>
	<li>路径 <code>0 → 1 → 3</code> 的得分为 <code>3 + 4 + 1 = 8</code>。</li>
</ul>

<p>为了使所有路径的得分都等于 10，可以将节点 1 的成本增加 2。 因此输出为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>cost.length == n</code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>9</sup></code></li>
	<li>输入保证 <code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只能把某些结点的代价调高，使所有根到叶路径和相等，并尽量少改结点。最终共同和至少是当前最长根—叶路径，改祖先会影响整棵子树。
>
> 自底向上求出每个子树到叶的最大路径和。若某结点的若干子女路径和低于该最大和，则在这些子女处各加一次即可补齐，而不必改更低的叶子。统计需要抬升的子女个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may only increase node costs so that every root-to-leaf path sums to the same value, using as few increased nodes as possible. The common sum is at least the current longest path, and raising an ancestor affects a whole subtree.
>
> Compute bottom-up the maximum root-to-leaf sum in each subtree. Children whose path sum is below that maximum can each be raised once at that child, rather than at many leaves. Count those children.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与点权 cost"]) --> A["构建邻接表并从根 0 启动自底向上 DFS"]
    A --> B["递归收集各子节点到叶子的最大路径和"]
    B --> C["求出当前节点所有子节点路径和的最大值 mx"]
    C --> D["统计路径和严格小于 mx 的子节点数并累加到 ans"]
    D --> E["向上返回 cost[u] + mx"]
    E --> Z(["遍历结束返回最小增量次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3593 Minimum Increments to Equalize Leaf Paths.js](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number}
 */
var minIncrease = function(n, edges, cost) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;

  while (head < tail) {
    const u = order[head++];
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }

  const mx = new Float64Array(n);
  let ans = n - 1;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const p = parent[u];
    let best = -1;
    let cnt = 0;
    const list = adj[u];
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      if (v === p) continue;
      if (mx[v] > best) {
        best = mx[v];
        cnt = 1;
      } else if (mx[v] === best) {
        cnt++;
      }
    }
    if (best !== -1) {
      ans -= cnt;
      mx[u] = best + cost[u];
    } else {
      mx[u] = cost[u];
    }
  }
  return ans;
};
```

### Go

> 源码：[3593 Minimum Increments to Equalize Leaf Paths.go](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.go)

```go
// @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/

func minIncrease(n int, edges [][]int, cost []int) int {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	order := make([]int, 0, n)
	order = append(order, 0)
	for head := 0; head < len(order); head++ {
		u := order[head]
		for _, v := range adj[u] {
			if v == parent[u] {
				continue
			}
			parent[v] = u
			order = append(order, v)
		}
	}

	mx := make([]int64, n)
	ans := n - 1
	for idx := n - 1; idx >= 0; idx-- {
		u := order[idx]
		p := parent[u]
		var best int64 = -1
		cnt := 0
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			if mx[v] > best {
				best = mx[v]
				cnt = 1
			} else if mx[v] == best {
				cnt++
			}
		}
		if best != -1 {
			ans -= cnt
			mx[u] = best + int64(cost[u])
		} else {
			mx[u] = int64(cost[u])
		}
	}
	return ans
}
```

### Rust

> 源码：[3593 Minimum Increments to Equalize Leaf Paths.rs](./3593%20Minimum%20Increments%20to%20Equalize%20Leaf%20Paths.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/

impl Solution {
    pub fn min_increase(n: i32, edges: Vec<Vec<i32>>, cost: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        order.push(0usize);
        let mut head = 0usize;
        while head < order.len() {
            let u = order[head];
            head += 1;
            for &v in &adj[u] {
                if v != parent[u] {
                    parent[v] = u;
                    order.push(v);
                }
            }
        }

        let mut mx = vec![0i64; n];
        let mut ans = (n - 1) as i32;
        for &u in order.iter().rev() {
            let p = parent[u];
            let mut best = -1i64;
            let mut cnt = 0i32;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                if mx[v] > best {
                    best = mx[v];
                    cnt = 1;
                } else if mx[v] == best {
                    cnt += 1;
                }
            }
            if best != -1 {
                ans -= cnt;
                mx[u] = best + cost[u] as i64;
            } else {
                mx[u] = cost[u] as i64;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3593](https://leetcode.cn/problems/minimum-increments-to-equalize-leaf-paths/description/) · [LeetCode #3593](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/)。
