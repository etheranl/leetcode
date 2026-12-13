# [656. 成本最小路径 (Coin Path) 🔒](https://leetcode.cn/problems/coin-path/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/coin-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/coin-path/description/) | 源码：[JavaScript](./656%20Coin%20Path.js) · [Go](./656%20Coin%20Path.go) · [Rust](./656%20Coin%20Path.rs)

## 题目描述

<p>给你一个整数数组 <code>coins</code>（下标从 <strong>1</strong> 开始）长度为 <code>n</code>，以及一个整数 <code>maxJump</code>。你可以跳到数组 <code>coins</code> 的任意下标 <code>i</code>（满足 <code>coins[i] != -1</code>），访问下标 <code>i</code> 时需要支付 <code>coins[i]</code>。此外，如果你当前位于下标 <code>i</code>，你只能跳到下标 <code>i + k</code>（满足 <code>i + k &lt;= n</code>），其中 <code>k</code> 是范围 <code>[1, maxJump]</code> 内的一个值。</p>

<p>初始时你位于下标 <code>1</code>（<code>coins[1]</code> 不是 <code>-1</code>）。你的目标是找到一条到达下标 <code>n</code> 的成本最小路径。</p>

<p>返回一个整数数组，包含你访问的下标顺序，以便你以最小成本达到下标 <code>n</code> 。如果存在多条成本相同的路径，返回<strong> 字典序最小 </strong>的路径。如果无法达到下标 <code>n</code> ，返回一个空数组。</p>

<p>路径 <code>p1 = [Pa<sub>1</sub>, Pa<sub>2</sub>, ..., Pa<sub>x</sub>]</code> 的长度为 <code>x</code>，路径 <code>p2 = [Pb<sub>1</sub>, Pb<sub>2</sub>, ..., Pb<sub>x</sub>]</code> 的长度为 <code>y</code> ，如果在两条路径的第一个不同的下标 <code>j</code> 处，<code>Pa<sub>j</sub></code> 小于 <code>Pb<sub>j</sub></code>，则 <code>p1</code> 在字典序上小于 <code>p2</code>；如果不存在这样的 <code>j</code>，则较短的路径字典序较小。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>coins = [1,2,4,-1,2], maxJump = 2
<strong>输出：</strong>[1,3,5]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>coins = [1,2,4,-1,2], maxJump = 1
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= coins.length &lt;= 1000</code></li>
	<li><code>-1 &lt;= coins[i] &lt;= 100</code></li>
	<li><code>coins[1] != -1</code></li>
	<li><code>1 &lt;= maxJump &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（逆向）

> **思考**
>
> 从下标 $0$ 跳到末尾，步长不超过 $\textit{maxJump}$，避开 $-1$，要最小花费且字典序最小的下标序列。正向记录路径时，花费相同要比较整段前缀。
>
> 倒着定义 $f[i]$ 为从 $i$ 到终点的最小花费，转移看后面至多 $\textit{maxJump}$ 格。还原时从左往右取满足 $f[i]$ 等于剩余预算的最左下标，自然得到字典序最小路径。

题目需要我们找到从下标 1 到下标 n 的最小花费路径，且字典序最小，我们可以使用动态规划求解。

我们定义 $f[i]$ 表示从下标 $i$ 到下标 $n-1$ 的最小花费。如果 $\textit{coins}[n - 1] = -1$，则不存在从下标 $n-1$ 到下标 $n-1$ 的路径，直接返回空数组即可。否则 $f[n - 1] = \textit{coins}[n - 1]$。

接下来，我们从下标 $n-2$ 开始，逆向遍历数组，对于下标 $i$，如果 $\textit{coins}[i] = -1$，则 $f[i] = \infty$，否则 $f[i] = \min_{j = i + 1}^{\min(n - 1, i + \textit{maxJump})} f[j] + \textit{coins}[i]$。

然后我们判断 $f[0]$ 是否为 $\infty$，如果是，则不存在一条满足条件的路径，返回空数组即可。否则，我们的总花费为 $s = f[0]$，我们从下标 0 开始，向后遍历数组，如果 $f[i] = s$，则说明从下标 $i$ 到下标 $n-1$ 的花费为 $s$，我们将 $s$ 减去 $\textit{coins}[i]$，并将下标 $i+1$ 加入到结果数组中，直到遍历到下标 $n-1$，返回结果数组即可。

时间复杂度 $O(nm)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为数组的长度和最大跳跃长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Jump to the end with steps $\le \textit{maxJump}$, skip $-1$, minimize cost and then the index sequence. Forward parent pointers need a lexicographic tie-break.
>
> Let $f[i]$ be the cheapest cost from $i$ to the end. Reconstruct left-to-right by always taking the leftmost $i$ whose $f[i]$ equals the remaining budget, which is the lexicographically smallest path.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入费用数组 coins 与最大步长 maxJump"]) --> A{"终点 coins[n-1] == -1?"}
    A -->|"是"| F(["返回空路径 []"])
    A -->|"否"| B["设 f[n-1] = coins[n-1]，从 n-2 倒序遍历 i"]
    B --> C["若 coins[i] ≠ -1，转移 f[i] = coins[i] + min(f[i+1..i+maxJump])"]
    C --> D{"起点 f[0] 可达?"}
    D -->|"否"| F
    D -->|"是"| E["从左到右按 f[i] == curSum 贪心选取最小下标还原路径"]
    E --> Z(["返回最小花费且字典序最小的路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[656 Coin Path.js](./656%20Coin%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/coin-path/description/
 */

function cheapestJump(coins, maxJump) {
    const n = coins.length;
    const ans = [];
    if (coins[n - 1] == -1) {
        return ans;
    }
    const inf = 1 << 30;
    const f = new Array(n).fill(inf);
    f[n - 1] = coins[n - 1];
    for(let i = n - 2; i >= 0; --i){
        if (coins[i] !== -1) {
            for(let j = i + 1; j < Math.min(n, i + maxJump + 1); ++j){
                f[i] = Math.min(f[i], f[j] + coins[i]);
            }
        }
    }
    if (f[0] === inf) {
        return ans;
    }
    for(let i = 0, s = f[0]; i < n; ++i){
        if (f[i] == s) {
            s -= coins[i];
            ans.push(i + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[656 Coin Path.go](./656%20Coin%20Path.go)

```go
// @desc see:https://leetcode.com/problems/coin-path/description/

func cheapestJump(coins []int, maxJump int) (ans []int) {
	n := len(coins)
	if coins[n-1] == -1 {
		return
	}
	f := make([]int, n)
	f[n-1] = coins[n-1]
	const inf = 1 << 30
	for i := n - 2; i >= 0; i-- {
		f[i] = inf
		if coins[i] != -1 {
			for j := i + 1; j < n && j < i+maxJump+1; j++ {
				if f[i] > f[j]+coins[i] {
					f[i] = f[j] + coins[i]
				}
			}
		}
	}
	if f[0] == inf {
		return
	}
	for i, s := 0, f[0]; i < n; i++ {
		if f[i] == s {
			s -= coins[i]
			ans = append(ans, i+1)
		}
	}
	return
}
```

### Rust

> 源码：[656 Coin Path.rs](./656%20Coin%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/coin-path/description/

impl Solution {
    pub fn cheapest_jump(coins: Vec<i32>, max_jump: i32) -> Vec<i32> {
        let n = coins.len();
        if n == 0 || coins[n - 1] == -1 {
            return Vec::new();
        }
        const INF: i64 = 1 << 60;
        let mut f = vec![INF; n];
        f[n - 1] = coins[n - 1] as i64;
        let mj = max_jump as usize;
        for i in (0..n - 1).rev() {
            if coins[i] != -1 {
                let end = n.min(i + mj + 1);
                for j in (i + 1)..end {
                    f[i] = f[i].min(f[j] + coins[i] as i64);
                }
            }
        }
        if f[0] >= INF {
            return Vec::new();
        }
        let mut ans = Vec::new();
        let mut s = f[0];
        for i in 0..n {
            if f[i] == s {
                s -= coins[i] as i64;
                ans.push((i + 1) as i32);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #656](https://leetcode.cn/problems/coin-path/description/) · [LeetCode #656](https://leetcode.com/problems/coin-path/description/)。
