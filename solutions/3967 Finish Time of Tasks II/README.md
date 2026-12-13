# [3967. 任务完成时间 II (Finish Time of Tasks II) 🔒](https://leetcode.cn/problems/finish-time-of-tasks-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/finish-time-of-tasks-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finish-time-of-tasks-ii/description/) | 源码：[JavaScript](./3967%20Finish%20Time%20of%20Tasks%20II.js) · [Go](./3967%20Finish%20Time%20of%20Tasks%20II.go) · [Rust](./3967%20Finish%20Time%20of%20Tasks%20II.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示项目中的任务数量，编号从 0 到 <code>n - 1</code>。这些任务以无向&nbsp;<strong>树&nbsp;</strong>的形式连接。这由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示任务 <code>u<sub>i</sub></code> 是任务 <code>v<sub>i</sub></code> 的父节点。</p>

<p>同时给你一个长度为 <code>n</code> 的数组 <code>baseTime</code>，其中 <code>baseTime[i]</code> 表示完成任务 <code>i</code> 所需的时间。</p>

<p>每个任务的 <strong>完成时间</strong> 计算如下：</p>

<ul>
	<li>叶子任务：完成时间为 <code>baseTime[i]</code>。</li>
	<li>非叶子任务：
	<ul>
		<li>令&nbsp;<code>earliest</code> 为其子节点中的 <strong>最小</strong> 完成时间，<code>latest</code> 为其子节点中的 <strong>最大</strong> 完成时间。</li>
		<li>令&nbsp;<code>ownDuration</code> 为 <code>(latest - earliest) + baseTime[i]</code>。</li>
		<li>任务 <code>i</code> 的完成时间为 <code>latest + ownDuration</code>。</li>
	</ul>
	</li>
</ul>

<p>选择 <strong>任意</strong> 一个任务作为根节点，并根据上述规则计算该根节点的完成时间。</p>

<p>返回所有根选择中的 <strong>最小</strong> 可能完成时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1],[1,2]], baseTime = [9,1,5]</span></p>

<p><span class="example-io"><b>输出：</b>14</span></p>

<p><strong>解释：</strong></p>
<svg height="110" viewbox="50 30 400 124" width="350" xmlns="http://www.w3.org/2000/svg"> <rect fill="white" height="124" width="400" x="50" y="30"></rect> <line stroke="black" stroke-width="2" x1="100" x2="250" y1="80" y2="80"></line> <line stroke="black" stroke-width="2" x1="250" x2="400" y1="80" y2="80"></line> <circle cx="100" cy="80" fill="white" r="30" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="100" y="87">0</text> <text fill="black" font-size="16" text-anchor="middle" x="100" y="131">9</text> <circle cx="250" cy="80" fill="white" r="30" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="250" y="87">1</text> <text fill="black" font-size="16" text-anchor="middle" x="250" y="131">1</text> <circle cx="400" cy="80" fill="white" r="30" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="400" y="87">2</text> <text fill="black" font-size="16" text-anchor="middle" x="400" y="131">5</text> </svg>

<p>最优选择是将任务 1 作为根。</p>

<ul>
	<li>任务 0 是一个叶子任务，所以它的结束时间是&nbsp;<code>baseTime[0] = 9</code>。</li>
	<li>任务 2&nbsp;是一个叶子任务，所以它的结束时间是 <code>baseTime[2] = 5</code>.</li>
	<li>任务 1 有两个结束时间为 9 和 5 的子节点：
	<ul>
		<li><code>earliest = 5</code>，<code>latest = 9</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[1] = (9 - 5) + 1 = 5</code></li>
		<li>任务 1 的结束时间是&nbsp;<code>latest + ownDuration = 9 + 5 = 14</code></li>
	</ul>
	</li>
</ul>

<p>因此，所有根的选择中可能的最短完成时间是 14。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, edges = [[0,1],[0,2]], baseTime = [4,7,6]</span></p>

<p><span class="example-io"><b>输出：</b>12</span></p>

<p><strong>解释：</strong></p>
<svg height="215" viewbox="48 14 324 232" width="300" xmlns="http://www.w3.org/2000/svg"> <rect fill="white" height="232" width="324" x="48" y="14"></rect> <line stroke="black" stroke-width="2" x1="210" x2="110" y1="60" y2="180"></line> <line stroke="black" stroke-width="2" x1="210" x2="310" y1="60" y2="180"></line> <circle cx="210" cy="60" fill="white" r="32" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="210" y="66">0</text> <text fill="black" font-size="16" text-anchor="middle" x="210" y="110">4</text> <circle cx="110" cy="180" fill="white" r="32" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="110" y="186">1</text> <text fill="black" font-size="16" text-anchor="middle" x="110" y="230">7</text> <circle cx="310" cy="180" fill="white" r="32" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="310" y="186">2</text> <text fill="black" font-size="16" text-anchor="middle" x="310" y="230">6</text> </svg>

<p>最优选择是将任务 0 作为根。</p>

<ul>
	<li>任务 1 是一个叶子任务，所以它的结束时间是&nbsp;<code>baseTime[1] = 7</code>。</li>
	<li>任务 2&nbsp;是一个叶子任务，所以它的结束时间是&nbsp;<code>baseTime[2] = 6</code>。</li>
	<li>任务&nbsp;0 有两个结束时间为 7 和 6 的子节点：
	<ul>
		<li><code>earliest = 6</code>，<code>latest = 7</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[0] = (7 - 6) + 4 = 5</code></li>
		<li>任务 0 的结束时间是&nbsp;<code>latest + ownDuration = 7 + 5 = 12</code></li>
	</ul>
	</li>
</ul>

<p>因此，所有根的选择中可能的最短完成时间是 12。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, edges = [[0,1],[0,2],[2,3]], baseTime = [5,8,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>16</span></p>

<p><strong>解释：</strong></p>
<svg height="368" viewbox="46 26 380 466" width="300" xmlns="http://www.w3.org/2000/svg"> <rect fill="white" height="466" width="380" x="46" y="26"></rect> <line stroke="black" stroke-width="2" x1="230" x2="110" y1="80" y2="260"></line> <line stroke="black" stroke-width="2" x1="230" x2="350" y1="80" y2="260"></line> <line stroke="black" stroke-width="2" x1="350" x2="350" y1="260" y2="420"></line> <circle cx="230" cy="80" fill="white" r="34" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="230" y="88">0</text> <text fill="black" font-size="16" text-anchor="middle" x="230" y="132">5</text> <circle cx="110" cy="260" fill="white" r="34" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="110" y="268">1</text> <text fill="black" font-size="16" text-anchor="middle" x="110" y="312">8</text> <circle cx="350" cy="260" fill="white" r="34" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="350" y="268">2</text> <text fill="black" font-size="16" text-anchor="middle" x="398" y="266">2</text> <circle cx="350" cy="420" fill="white" r="34" stroke="black" stroke-width="2"></circle> <text fill="black" font-size="18" text-anchor="middle" x="350" y="428">3</text> <text fill="black" font-size="16" text-anchor="middle" x="350" y="472">1</text> </svg>

<p>最优选择是将任务 1 作为根。</p>

<ul>
	<li>任务 3&nbsp;是一个叶子任务，所以它的结束时间是 <code>baseTime[3] = 1</code>。</li>
	<li>任务 2 有一个子节点，任务 3：
	<ul>
		<li><code>earliest = latest = 1</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[2] = 0 + 2 = 2</code></li>
		<li>任务 2&nbsp;的结束时间是 <code>latest + ownDuration = 1 + 2 = 3</code></li>
	</ul>
	</li>
	<li>任务 0&nbsp;有一个子节点，任务 2：
	<ul>
		<li><code>earliest = latest = 3</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[0] = 0 + 5 = 5</code></li>
		<li>任务 0&nbsp;的结束时间是 <code>latest + ownDuration = 3 + 5 = 8</code></li>
	</ul>
	</li>
	<li>任务 1 有一个子节点，任务 0：
	<ul>
		<li><code>earliest = latest = 8</code></li>
		<li><code>ownDuration = (latest - earliest) + baseTime[1] = 0 + 8 = 8</code></li>
		<li>任务 1 的结束时间是&nbsp;<code>latest + ownDuration = 8 + 8 = 16</code></li>
	</ul>
	</li>
</ul>

<p>因此，所有根的选择中可能的最短完成时间是 16。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length = n - 1</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i </sub>!= v<sub>i</sub></code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的无向树。</li>
	<li><code>baseTime.length == n</code></li>
	<li><code>1 &lt;= baseTime[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 完成时间公式与 I 相同，但根可以任选，需在所有根化中取最小。 $n$ 较大时不能对每个根重做 DFS。
>
> 换根 DP：先以 $0$ 为根算出每棵子树的完成时间相关量，再二次 DFS 把「来自父方向的完成时间」合并进当前结点，得到以该结点为根时的答案。
>
> 仓库中该题尚无实现代码，思考止于「换根后复用 I 的公式」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The finish-time formula matches part I, but any node may be the root and we want the minimum. Re-running DFS from every root is too slow.
>
> Reroot: first compute subtree quantities from root $0$, then a second DFS folds the parent-side finish time into the current node, yielding the answer as if that node were the root.
>
> This directory has no implemented solution yet; the walkthrough stops at rerooting part I’s formula.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无向任务树 edges 与 baseTime"]) --> A["第一遍以 0 为根后序统计子树完成最值及次值"]
    A --> B["第二遍换根 DFS 自顶向下传递父方向贡献"]
    B --> C["合并父侧路径时间与当前节点其余子树时间"]
    C --> D["代入完成时间公式计算以当前节点为根总耗时"]
    D --> E["更新全局最小完成时间"]
    E --> B
    B -->|"遍历全树"| Z(["返回最小任务完成时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3967 Finish Time of Tasks II.js](./3967%20Finish%20Time%20of%20Tasks%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/
 */

var finishTime = function(n, edges, baseTime) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 0;
  order[tail++] = 0;
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const neighbors = adj[u];
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === parent[u]) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }

  const dp = new Array(n).fill(0n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const p = parent[u];
    const neighbors = adj[u];
    let mx = null, mn = null;
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === p) continue;
      const val = dp[v];
      if (mx === null || val > mx) mx = val;
      if (mn === null || val < mn) mn = val;
    }
    dp[u] = (mx !== null ? 2n * mx - mn : 0n) + BigInt(baseTime[u]);
  }

  let result = null;
  const up = new Array(n).fill(0n);
  for (let idx = 0; idx < n; idx++) {
    const u = order[idx];
    const p = parent[u];
    const neighbors = adj[u];
    let mx1 = null, mx2 = null, mn1 = null, mn2 = null;
    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      const x = v !== p ? dp[v] : up[u];
      if (mx1 === null || x > mx1) { mx2 = mx1; mx1 = x; }
      else if (mx2 === null || x > mx2) { mx2 = x; }
      if (mn1 === null || x < mn1) { mn2 = mn1; mn1 = x; }
      else if (mn2 === null || x < mn2) { mn2 = x; }
    }
    const base = BigInt(baseTime[u]);
    const total = (mx1 !== null ? 2n * mx1 - mn1 : 0n) + base;
    if (result === null || total < result) result = total;

    for (let i = 0; i < neighbors.length; i++) {
      const v = neighbors[i];
      if (v === p) continue;
      const dv = dp[v];
      const mx = dv !== mx1 ? mx1 : mx2;
      const mn = dv !== mn1 ? mn1 : mn2;
      up[v] = (mx !== null ? 2n * mx - mn : 0n) + base;
    }
  }
  return Number(result);
};
```

### Go

> 源码：[3967 Finish Time of Tasks II.go](./3967%20Finish%20Time%20of%20Tasks%20II.go)

```go
// @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/

import "math/big"

func finishTime(n int, edges [][]int, baseTime []int) int64 {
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
	order := make([]int, n)
	tail := 0
	order[tail] = 0
	tail++
	for head := 0; head < tail; head++ {
		u := order[head]
		p := parent[u]
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			parent[v] = u
			order[tail] = v
			tail++
		}
	}

	calcNode := func(mx, mn *big.Int, base int) *big.Int {
		res := big.NewInt(int64(base))
		if mx != nil {
			tmp := new(big.Int).Lsh(mx, 1)
			tmp.Sub(tmp, mn)
			res.Add(res, tmp)
		}
		return res
	}

	dp := make([]*big.Int, n)
	for idx := n - 1; idx >= 0; idx-- {
		u := order[idx]
		p := parent[u]
		var mx, mn *big.Int
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			val := dp[v]
			if mx == nil || val.Cmp(mx) > 0 {
				mx = val
			}
			if mn == nil || val.Cmp(mn) < 0 {
				mn = val
			}
		}
		dp[u] = calcNode(mx, mn, baseTime[u])
	}

	var result *big.Int
	up := make([]*big.Int, n)
	for idx := 0; idx < n; idx++ {
		u := order[idx]
		p := parent[u]
		var mx1, mx2, mn1, mn2 *big.Int
		for _, v := range adj[u] {
			x := dp[v]
			if v == p {
				x = up[u]
			}
			if mx1 == nil || x.Cmp(mx1) > 0 {
				mx2 = mx1
				mx1 = x
			} else if mx2 == nil || x.Cmp(mx2) > 0 {
				mx2 = x
			}
			if mn1 == nil || x.Cmp(mn1) < 0 {
				mn2 = mn1
				mn1 = x
			} else if mn2 == nil || x.Cmp(mn2) < 0 {
				mn2 = x
			}
		}
		total := calcNode(mx1, mn1, baseTime[u])
		if result == nil || total.Cmp(result) < 0 {
			result = total
		}
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			dv := dp[v]
			mx := mx1
			if dv == mx1 {
				mx = mx2
			}
			mn := mn1
			if dv == mn1 {
				mn = mn2
			}
			up[v] = calcNode(mx, mn, baseTime[u])
		}
	}
	return result.Int64()
}
```

### Rust

> 源码：[3967 Finish Time of Tasks II.rs](./3967%20Finish%20Time%20of%20Tasks%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/finish-time-of-tasks-ii/description/

impl Solution {
    pub fn finish_time(n: i32, edges: Vec<Vec<i32>>, base_time: Vec<i32>) -> i64 {
        let n_us = n as usize;
        let mut adj = vec![Vec::new(); n_us];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }

        let mut parent = vec![usize::MAX; n_us];
        let mut order = Vec::with_capacity(n_us);
        order.push(0);
        let mut head = 0;
        while head < order.len() {
            let u = order[head];
            head += 1;
            for &v in &adj[u] {
                if v == parent[u] {
                    continue;
                }
                parent[v] = u;
                order.push(v);
            }
        }

        let mut dp = vec![0i64; n_us];
        for &u in order.iter().rev() {
            let p = parent[u];
            let mut mx: Option<i64> = None;
            let mut mn: Option<i64> = None;
            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                let val = dp[v];
                mx = Some(mx.map_or(val, |m| m.max(val)));
                mn = Some(mn.map_or(val, |m| m.min(val)));
            }
            dp[u] = mx.map_or(0, |m| 2 * m - mn.unwrap()) + base_time[u] as i64;
        }

        let mut result: Option<i64> = None;
        let mut up = vec![0i64; n_us];
        for &u in &order {
            let p = parent[u];
            let mut mx1: Option<i64> = None;
            let mut mx2: Option<i64> = None;
            let mut mn1: Option<i64> = None;
            let mut mn2: Option<i64> = None;
            for &v in &adj[u] {
                let x = if v != p { dp[v] } else { up[u] };
                if mx1.is_none_or(|m| x > m) {
                    mx2 = mx1;
                    mx1 = Some(x);
                } else if mx2.is_none_or(|m| x > m) {
                    mx2 = Some(x);
                }
                if mn1.is_none_or(|m| x < m) {
                    mn2 = mn1;
                    mn1 = Some(x);
                } else if mn2.is_none_or(|m| x < m) {
                    mn2 = Some(x);
                }
            }
            let base = base_time[u] as i64;
            let total = mx1.map_or(0, |m| 2 * m - mn1.unwrap()) + base;
            result = Some(result.map_or(total, |r| r.min(total)));

            for &v in &adj[u] {
                if v == p {
                    continue;
                }
                let dv = dp[v];
                let mx = if mx1 != Some(dv) { mx1 } else { mx2 };
                let mn = if mn1 != Some(dv) { mn1 } else { mn2 };
                up[v] = mx.map_or(0, |m| 2 * m - mn.unwrap()) + base;
            }
        }

        result.unwrap_or(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3967](https://leetcode.cn/problems/finish-time-of-tasks-ii/description/) · [LeetCode #3967](https://leetcode.com/problems/finish-time-of-tasks-ii/description/)。
