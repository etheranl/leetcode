# [877. 石子游戏 (Stone Game)](https://leetcode.cn/problems/stone-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数组`、`数学`、`动态规划`、`博弈`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game/description/) | 源码：[JavaScript](./877%20Stone%20Game.js) · [Go](./877%20Stone%20Game.go) · [Rust](./877%20Stone%20Game.rs)

## 题目描述

<p>Alice 和 Bob 用几堆石子在做游戏。一共有偶数堆石子，<strong>排成一行</strong>；每堆都有 <strong>正</strong> 整数颗石子，数目为 <code>piles[i]</code>&nbsp;。</p>

<p>游戏以谁手中的石子最多来决出胜负。石子的 <strong>总数</strong> 是 <strong>奇数</strong> ，所以没有平局。</p>

<p>Alice 和 Bob 轮流进行，<strong>Alice 先开始</strong> 。 每回合，玩家从行的 <strong>开始</strong> 或 <strong>结束</strong> 处取走整堆石头。 这种情况一直持续到没有更多的石子堆为止，此时手中 <strong>石子最多</strong> 的玩家 <strong>获胜</strong> 。</p>

<p>假设 Alice 和 Bob 都发挥出最佳水平，当 Alice 赢得比赛时返回&nbsp;<code>true</code>&nbsp;，当 Bob 赢得比赛时返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>piles = [5,3,4,5]
<strong>输出：</strong>true
<strong>解释：</strong>
Alice 先开始，只能拿前 5 颗或后 5 颗石子 。
假设他取了前 5 颗，这一行就变成了 [3,4,5] 。
如果 Bob 拿走前 3 颗，那么剩下的是 [4,5]，Alice 拿走后 5 颗赢得 10 分。
如果 Bob 拿走后 5 颗，那么剩下的是 [3,4]，Alice 拿走后 4 颗赢得 9 分。
这表明，取前 5 颗石子对 Alice 来说是一个胜利的举动，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>piles = [3,7,2,3]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= piles.length &lt;= 500</code></li>
	<li><code>piles.length</code> 是 <strong>偶数</strong></li>
	<li><code>1 &lt;= piles[i] &lt;= 500</code></li>
	<li><code>sum(piles[i])</code>&nbsp;是 <strong>奇数</strong></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 两端取石子的零和博弈，求先手是否得分更高。堆数 $\le 500$，状态可用区间 $[i,j]$ 上「当前手相对对手的净收益」表示。
>
> $\textit{dfs}(i,j)$ 取 $\textit{piles}[i]-\textit{dfs}(i+1,j)$ 与 $\textit{piles}[j]-\textit{dfs}(i,j-1)$ 的较大者。先手净收益为正即获胜。题目条件下先手必胜，但代码仍按区间 DP 写出。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从第 $i$ 堆石子到第 $j$ 堆石子，当前玩家与另一个玩家的石子数量之差的最大值。那么答案就是 $\textit{dfs}(0, n - 1) \gt 0$。

函数 $\textit{dfs}(i, j)$ 的计算方法如下：

- 如果 $i \gt j$，说明当前没有石子了，所以当前玩家没有石子可以拿，差值为 $0$，即 $\textit{dfs}(i, j) = 0$。
- 否则，当前玩家有两种选择，如果选择第 $i$ 堆石子，那么当前玩家与另一个玩家的石子数量之差为 $\textit{piles}[i] - \textit{dfs}(i + 1, j)$；如果选择第 $j$ 堆石子，那么当前玩家与另一个玩家的石子数量之差为 $\textit{piles}[j] - \textit{dfs}(i, j - 1)$。当前玩家会选择两种情况中差值较大的情况，也就是说 $\textit{dfs}(i, j) = \max(\textit{piles}[i] - \textit{dfs}(i + 1, j), \textit{piles}[j] - \textit{dfs}(i, j - 1))$。

最后，我们只需要判断 $\textit{dfs}(0, n - 1) \gt 0$ 即可。

为了避免重复计算，我们可以使用记忆化搜索的方法，用一个数组 $f$ 记录所有的 $\textit{dfs}(i, j)$ 的值，当函数再次被调用到时，我们可以直接从 $f$ 中取出答案而不需要重新计算。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是石子的堆数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Players take from either end of a zero-sum pile array; we ask whether Alice scores more. With $\le 500$ piles, the state is the net score on interval $[i,j]$.
>
> $\textit{dfs}(i,j)$ is the max of $\textit{piles}[i]-\textit{dfs}(i+1,j)$ and $\textit{piles}[j]-\textit{dfs}(i,j-1)$. A positive net score wins. Alice always wins under the constraints, but the code still computes the interval DP.

We design a function $\textit{dfs}(i, j)$ that represents the maximum difference in the number of stones between the current player and the other player when considering piles from the $i$-th to the $j$-th. The answer is then $\textit{dfs}(0, n - 1) \gt 0$.

The function $\textit{dfs}(i, j)$ is computed as follows:

- If $i \gt j$, there are no stones left, so the current player cannot take any stones and the difference is $0$, i.e., $\textit{dfs}(i, j) = 0$.
- Otherwise, the current player has two choices: if they take the $i$-th pile, the difference between the current player and the other player is $\textit{piles}[i] - \textit{dfs}(i + 1, j)$; if they take the $j$-th pile, the difference is $\textit{piles}[j] - \textit{dfs}(i, j - 1)$. The current player will choose the option with the larger difference, so $\textit{dfs}(i, j) = \max(\textit{piles}[i] - \textit{dfs}(i + 1, j), \textit{piles}[j] - \textit{dfs}(i, j - 1))$.

Finally, we only need to check whether $\textit{dfs}(0, n - 1) \gt 0$.

To avoid redundant computation, we can use memoization: we use an array $f$ to record all values of $\textit{dfs}(i, j)$, so that when the function is called again, we can directly retrieve the answer from $f$ without recomputing.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of stone piles.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子堆数组 piles"]) --> A["定义记忆化搜索 dfs(i, j) 表示区间净胜分"]
    A --> B{"i 大于 j 或 f[i][j] 已记忆?"}
    B -->|"是"| C["直接返回 0 或缓存值 f[i][j]"]
    B -->|"否"| D["取左端 piles[i] - dfs(i+1, j) 与右端之较大值"]
    D --> E["存入 f[i][j] 并返回"]
    E --> Z(["判断 dfs(0, n-1) 大于 0 则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[877 Stone Game.js](./877%20Stone%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game/description/
 */

/**
 * @param {number[]} piles
 * @return {boolean}
 */
function stoneGame(piles) {
    const n = piles.length;
    const f = new Array(n).fill(0).map(()=>new Array(n).fill(0));
    const dfs = (i, j)=>{
        if (i > j) {
            return 0;
        }
        if (f[i][j] === 0) {
            f[i][j] = Math.max(piles[i] - dfs(i + 1, j), piles[j] - dfs(i, j - 1));
        }
        return f[i][j];
    };
    return dfs(0, n - 1) > 0;
}
```

### Go

> 源码：[877 Stone Game.go](./877%20Stone%20Game.go)

```go
// @desc see:https://leetcode.com/problems/stone-game/description/

func stoneGame(piles []int) bool {
	n := len(piles)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i > j {
			return 0
		}
		if f[i][j] == 0 {
			f[i][j] = max(piles[i]-dfs(i+1, j), piles[j]-dfs(i, j-1))
		}
		return f[i][j]
	}
	return dfs(0, n-1) > 0
}
```

### Rust

> 源码：[877 Stone Game.rs](./877%20Stone%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game/description/

impl Solution {
    pub fn stone_game(piles: Vec<i32>) -> bool {
        let n = piles.len();
        let mut f = vec![vec![0; n]; n];

        fn dfs(i: usize, j: usize, piles: &Vec<i32>, f: &mut Vec<Vec<i32>>) -> i32 {
            if i == j {
                return piles[i];
            }
            if f[i][j] != 0 {
                return f[i][j];
            }

            let res = (piles[i] - dfs(i + 1, j, piles, f)).max(piles[j] - dfs(i, j - 1, piles, f));

            f[i][j] = res;
            res
        }

        dfs(0, n - 1, &piles, &mut f) > 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #877](https://leetcode.cn/problems/stone-game/description/) · [LeetCode #877](https://leetcode.com/problems/stone-game/description/)。
