# [465. 最优账单平衡 (Optimal Account Balancing) 🔒](https://leetcode.cn/problems/optimal-account-balancing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/optimal-account-balancing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/optimal-account-balancing/description/) | 源码：[JavaScript](./465%20Optimal%20Account%20Balancing.js) · [Go](./465%20Optimal%20Account%20Balancing.go) · [Rust](./465%20Optimal%20Account%20Balancing.rs)

## 题目描述

<p>给你一个表示交易的数组 <code>transactions</code> ，其中 <code>transactions[i] = [from<sub>i</sub>, to<sub>i</sub>, amount<sub>i</sub>]</code> 表示 <code>ID = from<sub>i</sub></code> 的人给&nbsp;<code>ID = to<sub>i</sub></code> 的人共计 <code>amount<sub>i</sub> $</code> 。</p>

<p>请你计算并返回还清所有债务的最小交易笔数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>transactions = [[0,1,10],[2,0,5]]
<strong>输出：</strong>2
<strong>解释：</strong>
#0 给 #1 $10 。
#2 给 #0 $5 。
需要进行两笔交易。一种结清债务的方式是 #1 给 #0 和 #2 各 $5 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>transactions = [[0,1,10],[1,0,1],[1,2,5],[2,0,5]]
<strong>输出：</strong>1
<strong>解释：</strong>
#0 给 #1 $10 。
#1 给 #0 $1 。
#1 给 #2 $5 。
#2 给 #0 $5 。
因此，#0 只需要给 #1 $4 ，所有的债务即可还清。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= transactions.length &lt;= 8</code></li>
	<li><code>transactions[i].length == 3</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub> &lt; 12</code></li>
	<li><code>from<sub>i</sub> != to<sub>i</sub></code></li>
	<li><code>1 &lt;= amount<sub>i</sub> &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划 + 子集枚举

> **思考**
>
> 把债务清零的最少转账次数。余额为 $0$ 的人可以忽略。对剩余 $m$ 个人枚举转账顺序， $m\le 12$ 仍偏大，但可以按子集划分。
>
> 一个和为 $0$ 的子集最少需要 $|S|-1$ 次转账。令 $f[i]$ 为集合 $i$ 清零的最少次数：仅当收支和为 $0$ 时， $f[i]$ 不超过 $|i|-1$，再与所有非空真子集之和取最小。
>
> 子集枚举是 $O(3^m)$。先把交易收成余额数组，再只对和为零的集合做转移。

我们先遍历数组 `transactions`，统计每个人的收支情况，然后将所有收支不为零的人的收支情况存入数组 $\textit{nums}$ 中。如果我们可以找到一个子集，子集中共有 $k$ 个人，且这 $k$ 个人的收支情况之和为零，那么我们最多通过 $k-1$ 次交易，就能够使得这 $k$ 个人的收支情况全部清零。这样，我们就能将原问题转化成一个子集枚举的问题。

我们定义 $f[i]$ 表示将集合 $i$ 的所有元素的收支情况全部清零，所需的最少交易次数，初始时 $f[0]=0$，其余 $f[i]=+\infty$。

考虑 $f[i]$，其中 $i \in [1,2^m)$, $m$ 是数组 $\textit{nums}$ 的长度。我们可以统计集合 $i$ 中所有元素的收支情况之和 $s$，如果 $s=0$，那么 $f[i]$ 的取值不超过 $|i|-1$，其中 $|i|$ 表示集合 $i$ 中的元素个数。然后我们可以枚举 $i$ 的所有非空子集 $j$，计算 $f[j]+f[i-j]$，其中 $f[j]$ 和 $f[i-j]$ 分别表示将集合 $j$ 和 $i-j$ 的所有元素的收支情况全部清零，所需的最少交易次数。我们可以得到状态转移方程：

$$
f[i]=
\begin{cases}
0, & i=0 \\
+\infty, & i \neq 0, s \neq 0 \\
\min(|i|-1, \min_{j \subset i, j \neq \emptyset} \{f[j]+f[i-j]\}), & i \neq 0, s = 0
\end{cases}
$$

其中 $j \subset i$ 表示 $j$ 是 $i$ 的子集，且 $j \neq \emptyset$。

最终答案即为 $f[2^m-1]$。

时间复杂度 $O(3^n)$，空间复杂度 $O(2^n)$。其中 $n$ 是人的数量，本题中 $n \leq 12$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the fewest transfers that zero every balance. People already at $0$ drop out. Searching transfer orders among the remaining $m\le 12$ people is still large; subset DP is the right grain.
>
> A subset whose balances sum to $0$ needs at most $|S|-1$ transfers. $f[i]$ is that minimum for mask $i$: only a zero-sum mask is feasible, starting from $|i|-1$ and trying $f[j]+f[i\oplus j]$ over nonempty proper subsets.
>
> Subset enumeration is $O(3^m)$. Collapse transactions into nonzero balances first, and transfer only on zero-sum masks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易数组 transactions"]) --> A["计算各人净收支并过滤为非零数组 nums"]
    A --> B["建状态数组 f 并枚举子集掩码 i"]
    B --> C["求子集 i 的余额总和 s"]
    C --> D{"s 等于 0?"}
    D -->|"否"| B
    D -->|"是"| E["初始化 f[i] = |i| - 1 并枚举真子集拆分取最小值"]
    E --> B
    B -->|"全部掩码完成"| Z(["返回全集结果 f[fullMask]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[465 Optimal Account Balancing.js](./465%20Optimal%20Account%20Balancing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/optimal-account-balancing/description/
 */

function minTransfers(transactions) {
    const g = new Array(12).fill(0);
    for (const [f, t, x] of transactions){
        g[f] -= x;
        g[t] += x;
    }
    const nums = g.filter((x)=>x !== 0);
    const m = nums.length;
    const f = new Array(1 << m).fill(1 << 29);
    f[0] = 0;
    for(let i = 1; i < 1 << m; ++i){
        let s = 0;
        for(let j = 0; j < m; ++j){
            if ((i >> j & 1) === 1) {
                s += nums[j];
            }
        }
        if (s === 0) {
            f[i] = bitCount(i) - 1;
            for(let j = i - 1 & i; j; j = j - 1 & i){
                f[i] = Math.min(f[i], f[j] + f[i ^ j]);
            }
        }
    }
    return f[(1 << m) - 1];
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[465 Optimal Account Balancing.go](./465%20Optimal%20Account%20Balancing.go)

```go
// @desc see:https://leetcode.com/problems/optimal-account-balancing/description/

func minTransfers(transactions [][]int) int {
	g := [12]int{}
	for _, t := range transactions {
		g[t[0]] -= t[2]
		g[t[1]] += t[2]
	}
	nums := []int{}
	for _, x := range g {
		if x != 0 {
			nums = append(nums, x)
		}
	}
	m := len(nums)
	f := make([]int, 1<<m)
	for i := 1; i < 1<<m; i++ {
		f[i] = 1 << 29
		s := 0
		for j, x := range nums {
			if i>>j&1 == 1 {
				s += x
			}
		}
		if s == 0 {
			f[i] = bits.OnesCount(uint(i)) - 1
			for j := (i - 1) & i; j > 0; j = (j - 1) & i {
				f[i] = min(f[i], f[j]+f[i^j])
			}
		}
	}
	return f[1<<m-1]
}
```

### Rust

> 源码：[465 Optimal Account Balancing.rs](./465%20Optimal%20Account%20Balancing.rs)

```rust
// @desc see:https://leetcode.com/problems/optimal-account-balancing/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_transfers(transactions: Vec<Vec<i32>>) -> i32 {
        let mut balance: HashMap<i32, i32> = HashMap::new();
        for t in transactions {
            *balance.entry(t[0]).or_default() -= t[2];
            *balance.entry(t[1]).or_default() += t[2];
        }
        let mut debts = vec![];
        for &v in balance.values() {
            if v != 0 {
                debts.push(v);
            }
        }
        let n = debts.len();
        let mut res = std::usize::MAX;
        Self::dfs(0, 0, &mut debts, &mut res, n);
        res as i32
    }

    fn dfs(start: usize, cur: usize, debts: &mut Vec<i32>, min: &mut usize, n: usize) {
        if start == n {
            *min = cur.min(*min);
        } else {
            if debts[start] == 0 {
                Self::dfs(start + 1, cur, debts, min, n);
            } else {
                let transaction = debts[start];
                debts[start] -= transaction;
                for i in start + 1..n {
                    if debts[i] * transaction < 0 {
                        debts[i] += transaction;
                        Self::dfs(start + 1, cur + 1, debts, min, n);
                        debts[i] -= transaction;
                    }
                }
                debts[start] += transaction;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #465](https://leetcode.cn/problems/optimal-account-balancing/description/) · [LeetCode #465](https://leetcode.com/problems/optimal-account-balancing/description/)。
