# [3562. 折扣价交易股票的最大利润 (Maximum Profit from Trading Stocks with Discounts)](https://leetcode.cn/problems/maximum-profit-from-trading-stocks-with-discounts/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profit-from-trading-stocks-with-discounts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/) | 源码：[JavaScript](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.js) · [Go](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.go) · [Rust](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，表示公司中员工的数量。每位员工都分配了一个从 1 到 <code>n</code> 的唯一 ID ，其中员工 1 是 CEO，是每一个员工的直接或间接上司。另给你两个下标从<strong>&nbsp;1 </strong>开始的整数数组 <code>present</code> 和 <code>future</code>，两个数组的长度均为 <code>n</code>，具体定义如下：</p>

<ul>
	<li><code>present[i]</code> 表示第 <code>i</code> 位员工今天可以购买股票的&nbsp;<strong>当前价格&nbsp;</strong>。</li>
	<li><code>future[i]</code> 表示第 <code>i</code> 位员工明天可以卖出股票的&nbsp;<strong>预期价格&nbsp;</strong>。</li>
</ul>

<p>公司的层级关系由二维整数数组 <code>hierarchy</code> 表示，其中 <code>hierarchy[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示员工 <code>u<sub>i</sub></code> 是员工 <code>v<sub>i</sub></code> 的直属上司。</p>

<p>此外，再给你一个整数 <code>budget</code>，表示可用于投资的总预算。</p>

<p>公司有一项折扣政策：如果某位员工的直属上司购买了公司的股票，那么该员工可以以&nbsp;<strong>半价&nbsp;</strong>购买股票（即 <code>floor(present[v] / 2)</code>）。</p>

<p>请返回在不超过给定预算的情况下可以获得的&nbsp;<strong>最大利润&nbsp;</strong>。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>每只股票最多只能购买一次。</li>
	<li>不能使用股票未来的收益来增加投资预算，购买只能依赖于 <code>budget</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, present = [1,2], future = [4,3], hierarchy = [[1,2]], budget = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1748074339-Jgupjx-screenshot-2025-04-10-at-053641.png" style="width: 200px; height: 66px;" /></p>

<ul>
	<li>员工 1 以价格 1 购买股票，获得利润 <code>4 - 1 = 3</code>。</li>
	<li>由于员工 1 是员工 2 的直属上司，员工 2 可以以折扣价 <code>floor(2 / 2) = 1</code> 购买股票。</li>
	<li>员工 2 以价格 1 购买股票，获得利润 <code>3 - 1 = 2</code>。</li>
	<li>总购买成本为 <code>1 + 1 = 2 &lt;= budget</code>，因此最大总利润为 <code>3 + 2 = 5</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, present = [3,4], future = [5,8], hierarchy = [[1,2]], budget = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1748074339-Jgupjx-screenshot-2025-04-10-at-053641.png" style="width: 200px; height: 66px;" /></p>

<ul>
	<li>员工 2 以价格 4 购买股票，获得利润 <code>8 - 4 = 4</code>。</li>
	<li>由于两位员工无法同时购买，最大利润为 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, present = [4,6,8], future = [7,9,11], hierarchy = [[1,2],[1,3]], budget = 10</span></p>

<p><strong>输出：</strong> 10</p>

<p><strong>解释：</strong></p>

<p><img src="./images/1748074339-BkQeTc-image.png" style="width: 180px; height: 153px;" /></p>

<ul>
	<li>员工 1 以价格 4 购买股票，获得利润 <code>7 - 4 = 3</code>。</li>
	<li>员工 3 可获得折扣价 <code>floor(8 / 2) = 4</code>，获得利润 <code>11 - 4 = 7</code>。</li>
	<li>员工 1 和员工 3 的总购买成本为 <code>4 + 4 = 8 &lt;= budget</code>，因此最大总利润为 <code>3 + 7 = 10</code>。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, present = [5,2,3], future = [8,5,6], hierarchy = [[1,2],[2,3]], budget = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1748074339-XmAKtD-screenshot-2025-04-10-at-054114.png" style="width: 300px; height: 77px;" /></p>

<ul>
	<li>员工 1 以价格 5 购买股票，获得利润 <code>8 - 5 = 3</code>。</li>
	<li>员工 2 可获得折扣价 <code>floor(2 / 2) = 1</code>，获得利润 <code>5 - 1 = 4</code>。</li>
	<li>员工 3 可获得折扣价 <code>floor(3 / 2) = 1</code>，获得利润 <code>6 - 1 = 5</code>。</li>
	<li>总成本为 <code>5 + 1 + 1 = 7&nbsp;&lt;= budget</code>，因此最大总利润为 <code>3 + 4 + 5 = 12</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 160</code></li>
	<li><code>present.length, future.length == n</code></li>
	<li><code>1 &lt;= present[i], future[i] &lt;= 50</code></li>
	<li><code>hierarchy.length == n - 1</code></li>
	<li><code>hierarchy[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>1 &lt;= budget &lt;= 160</code></li>
	<li>没有重复的边。</li>
	<li>员工 1 是所有员工的直接或间接上司。</li>
	<li>输入的图 <code>hierarchy</code> 保证&nbsp;<strong>无环&nbsp;</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：树形动态规划

> **思考**
>
> 公司层级是树，折扣依赖上司是否已买，预算为容量，属于树上背包。对每个结点维护 $f[j][\textit{pre}]$：子树预算不超过 $j$、上司购买状态为 $\textit{pre}$ 时的最大利润。
>
> 先把子女的背包按预算做多重合并得到 $\textit{nxt}$，再决定本结点是否购买（费用为 $\lfloor \textit{present}/(\textit{pre}+1)\rfloor$）。根的上司视为未买，答案为 $f_1[\textit{budget}][0]$。

对每个节点 $u$，我们维护一个二维数组 $f_u[j][\textit{pre}]$，表示在以 $u$ 为根的子树中，预算不超过 $j$ 且 $u$ 的上司是否购买了股票（其中 $\textit{pre}=1$ 表示购买，而 $\textit{pre}=0$ 表示未购买）的情况下，可以获得的最大利润。那么答案就是 $f_1[\textit{budget}][0]$。

对节点 $u$，函数 $\textit{dfs}(u)$ 返回一个 $(\textit{budget}+1) \times 2$ 的二维数组 $f$，表示在以 $u$ 为根的子树中，不超过预算 $j$ 且 $u$ 的上司是否购买了股票的情况下，可以获得的最大利润。

对 $u$，我们要考虑两件事：

1. 节点 $u$ 本身是否买股票（会占用一部分预算 $\textit{cost}$，其中 $\textit{cost} = \lfloor \textit{present}[u] / (\textit{pre} + 1) \rfloor$）。并增加利润 $\textit{future}[u] - \textit{cost}$。
2. 节点 $u$ 的子节点 $v$ 如何分配预算以最大化利润。我们把每个子节点的 $\textit{dfs}(v)$ 看成“物品”，用背包把子树的利润合并到当前 $u$ 的 $\textit{nxt}$ 数组中。

具体实现时，我们先初始化一个 $(\textit{budget}+1) \times 2$ 的二维数组 $\textit{nxt}$，表示当前已经合并了子节点的利润。然后对于每个子节点 $v$，我们递归调用 $\textit{dfs}(v)$ 得到子节点的利润数组 $fv$，并用背包把 $fv$ 合并到 $\textit{nxt}$ 中。

合并公式为：

$$
\textit{nxt}[j][\textit{pre}] = \max(\textit{nxt}[j][\textit{pre}], \textit{nxt}[j - j_v][\textit{pre}] + fv[j_v][\textit{pre}])
$$

其中 $j_v$ 表示分配给子节点 $v$ 的预算。

合并完所有子节点后的 $\textit{nxt}[j][\textit{pre}]$ 表示在 $u$ 本身尚未决定是否购买股票的情况下，且 $u$ 的上次购买状态为 $\textit{pre}$ 时，把预算 $j$ 全部用于子节点所能获得的最大利润。

最后，我们决定 $u$ 是否购买股票。

- 如果 $j \lt \textit{cost}$，则 $u$ 无法购买股票，此时 $f[j][\textit{pre}] = \textit{nxt}[j][0]$。
- 如果 $j \geq \textit{cost}$，则 $u$ 可以选择购买或不购买股票，此时 $f[j][\textit{pre}] = \max(\textit{nxt}[j][0], \textit{nxt}[j - \textit{cost}][1] + (\textit{future}[u] - \textit{cost}))$。

最后返回 $f$ 即可。

答案为 $\textit{dfs}(1)[\textit{budget}][0]$。

时间复杂度 $O(n \textit{budget}^2)$，空间复杂度 $O(n \textit{budget})$。

## Solution Explanation (English)

### Solution 1: Tree Dynamic Programming

> **Thinking**
>
> The hierarchy is a tree, a discount depends on whether the supervisor bought, and the budget is a knapsack capacity. At $u$ keep $f[j][\textit{pre}]$ — the best profit in $u$’s subtree with budget $j$ and supervisor-purchase flag $\textit{pre}$.
>
> Merge children’s knapsacks into $\textit{nxt}$ by budget, then decide whether $u$ buys at cost $\lfloor \textit{present}/(\textit{pre}+1)\rfloor$. The root has no supervisor, so the answer is $f_1[\textit{budget}][0]$.

For each node $u$, we maintain a 2D array $f_u[j][\textit{pre}]$, representing the maximum profit that can be obtained in the subtree rooted at $u$ with a budget not exceeding $j$ and whether $u$'s manager purchased stocks (where $\textit{pre}=1$ means purchased, and $\textit{pre}=0$ means not purchased). The answer is $f_1[\textit{budget}][0]$.

For node $u$, the function $\textit{dfs}(u)$ returns a $(\textit{budget}+1) \times 2$ 2D array $f$, representing the maximum profit that can be obtained in the subtree rooted at $u$ with a budget not exceeding $j$ and whether $u$'s manager purchased stocks.

For $u$, we need to consider two things:

1. Whether node $u$ itself buys stocks (which will consume part of the budget $\textit{cost}$, where $\textit{cost} = \lfloor \textit{present}[u] / (\textit{pre} + 1) \rfloor$), and increase the profit by $\textit{future}[u] - \textit{cost}$.
2. How to allocate the budget among node $u$'s child nodes $v$ to maximize profit. We treat each child node's $\textit{dfs}(v)$ as an "item" and use a knapsack approach to merge the subtree profits into the current $u$'s $\textit{nxt}$ array.

In the specific implementation, we first initialize a $(\textit{budget}+1) \times 2$ 2D array $\textit{nxt}$, representing the profits that have been merged from child nodes. Then for each child node $v$, we recursively call $\textit{dfs}(v)$ to get the profit array $fv$ of the child node, and use a knapsack approach to merge $fv$ into $\textit{nxt}$.

The merge formula is:

$$
\textit{nxt}[j][\textit{pre}] = \max(\textit{nxt}[j][\textit{pre}], \textit{nxt}[j - j_v][\textit{pre}] + fv[j_v][\textit{pre}])
$$

where $j_v$ represents the budget allocated to child node $v$.

After merging all child nodes, $\textit{nxt}[j][\textit{pre}]$ represents the maximum profit that can be obtained by allocating the entire budget $j$ to child nodes when $u$ itself has not yet decided whether to buy stocks, and $u$'s manager's purchase state is $\textit{pre}$.

Finally, we decide whether $u$ purchases stocks.

- If $j \lt \textit{cost}$, then $u$ cannot purchase stocks, in which case $f[j][\textit{pre}] = \textit{nxt}[j][0]$.
- If $j \geq \textit{cost}$, then $u$ can choose to purchase or not purchase stocks, in which case $f[j][\textit{pre}] = \max(\textit{nxt}[j][0], \textit{nxt}[j - \textit{cost}][1] + (\textit{future}[u] - \textit{cost}))$.

Finally, return $f$.

The answer is $\textit{dfs}(1)[\textit{budget}][0]$.

The time complexity is $O(n \textit{budget}^2)$, and the space complexity is $O(n \textit{budget})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入价格数组、上下级树与总预算"]) --> A["构建有向管理树并自底向上树形背包 DP"]
    A --> B["对节点合并各子树在不同预算下的利润背包"]
    B --> C["按上司是否购买 pre 决定半价或原价成本"]
    C --> D["比较本节点买与不买转移至 f[j][pre]"]
    D --> Z(["返回根节点 f_1[budget][0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3562 Maximum Profit from Trading Stocks with Discounts.js](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/
 */

/**
 * @param {number} n
 * @param {number[]} present
 * @param {number[]} future
 * @param {number[][]} hierarchy
 * @param {number} budget
 * @return {number}
 */
function maxProfit(n, present, future, hierarchy, budget) {
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for (const [u, v] of hierarchy){
        g[u].push(v);
    }
    const dfs = (u)=>{
        const nxt = Array.from({
            length: budget + 1
        }, ()=>[
                0,
                0
            ]);
        for (const v of g[u]){
            const fv = dfs(v);
            for(let j = budget; j >= 0; j--){
                for(let jv = 0; jv <= j; jv++){
                    for(let pre = 0; pre < 2; pre++){
                        nxt[j][pre] = Math.max(nxt[j][pre], nxt[j - jv][pre] + fv[jv][pre]);
                    }
                }
            }
        }
        const f = Array.from({
            length: budget + 1
        }, ()=>[
                0,
                0
            ]);
        const price = future[u - 1];
        for(let j = 0; j <= budget; j++){
            for(let pre = 0; pre < 2; pre++){
                const cost = Math.floor(present[u - 1] / (pre + 1));
                if (j >= cost) {
                    const profitIfBuy = nxt[j - cost][1] + (price - cost);
                    f[j][pre] = Math.max(nxt[j][0], profitIfBuy);
                } else {
                    f[j][pre] = nxt[j][0];
                }
            }
        }
        return f;
    };
    return dfs(1)[budget][0];
}
```

### Go

> 源码：[3562 Maximum Profit from Trading Stocks with Discounts.go](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/

func maxProfit(n int, present []int, future []int, hierarchy [][]int, budget int) int {
	g := make([][]int, n+1)
	for _, e := range hierarchy {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
	}

	var dfs func(u int) [][2]int
	dfs = func(u int) [][2]int {
		nxt := make([][2]int, budget+1)

		for _, v := range g[u] {
			fv := dfs(v)
			for j := budget; j >= 0; j-- {
				for jv := 0; jv <= j; jv++ {
					for pre := 0; pre < 2; pre++ {
						nxt[j][pre] = max(nxt[j][pre], nxt[j-jv][pre]+fv[jv][pre])
					}
				}
			}
		}

		f := make([][2]int, budget+1)
		price := future[u-1]

		for j := 0; j <= budget; j++ {
			for pre := 0; pre < 2; pre++ {
				cost := present[u-1] / (pre + 1)
				if j >= cost {
					buyProfit := nxt[j-cost][1] + (price - cost)
					f[j][pre] = max(nxt[j][0], buyProfit)
				} else {
					f[j][pre] = nxt[j][0]
				}
			}
		}
		return f
	}

	return dfs(1)[budget][0]
}
```

### Rust

> 源码：[3562 Maximum Profit from Trading Stocks with Discounts.rs](./3562%20Maximum%20Profit%20from%20Trading%20Stocks%20with%20Discounts.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/

impl Solution {
    pub fn max_profit(
        n: i32,
        present: Vec<i32>,
        future: Vec<i32>,
        hierarchy: Vec<Vec<i32>>,
        budget: i32,
    ) -> i32 {
        let n = n as usize;
        let budget = budget as usize;
        let mut g = vec![Vec::new(); n + 1];
        for e in &hierarchy {
            g[e[0] as usize].push(e[1] as usize);
        }

        fn dfs(
            u: usize,
            g: &[Vec<usize>],
            present: &[i32],
            future: &[i32],
            budget: usize,
        ) -> Vec<[i32; 2]> {
            let mut nxt = vec![[0i32; 2]; budget + 1];
            for &v in &g[u] {
                let fv = dfs(v, g, present, future, budget);
                for j in (0..=budget).rev() {
                    for jv in 0..=j {
                        nxt[j][0] = nxt[j][0].max(nxt[j - jv][0] + fv[jv][0]);
                        nxt[j][1] = nxt[j][1].max(nxt[j - jv][1] + fv[jv][1]);
                    }
                }
            }

            let mut f = vec![[0i32; 2]; budget + 1];
            let price = future[u - 1];
            for j in 0..=budget {
                for pre in 0..2 {
                    let cost = present[u - 1] / (pre as i32 + 1);
                    if j >= cost as usize {
                        let buy_profit = nxt[j - cost as usize][1] + (price - cost);
                        f[j][pre] = nxt[j][0].max(buy_profit);
                    } else {
                        f[j][pre] = nxt[j][0];
                    }
                }
            }
            f
        }

        dfs(1, &g, &present, &future, budget)[budget][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3562](https://leetcode.cn/problems/maximum-profit-from-trading-stocks-with-discounts/description/) · [LeetCode #3562](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/)。
