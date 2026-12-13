# [1510. 石子游戏 IV (Stone Game IV)](https://leetcode.cn/problems/stone-game-iv/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`极小化极大`、`数学`、`动态规划`、`博弈`、`Nim 游戏`、`零和博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-game-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-game-iv/description/) | 源码：[JavaScript](./1510%20Stone%20Game%20IV.js) · [Go](./1510%20Stone%20Game%20IV.go) · [Rust](./1510%20Stone%20Game%20IV.rs)

## 题目描述

<p>Alice 和 Bob 两个人轮流玩一个游戏，Alice 先手。</p>

<p>一开始，有 <code>n</code>&nbsp;个石子堆在一起。每个人轮流操作，正在操作的玩家可以从石子堆里拿走 <strong>任意</strong>&nbsp;非零 <strong>平方数</strong>&nbsp;个石子。</p>

<p>如果石子堆里没有石子了，则无法操作的玩家输掉游戏。</p>

<p>给你正整数&nbsp;<code>n</code>&nbsp;，且已知两个人都采取最优策略。如果 Alice 会赢得比赛，那么返回&nbsp;<code>True</code>&nbsp;，否则返回&nbsp;<code>False</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
<strong>解释：</strong>Alice 拿走 1 个石子并赢得胜利，因为 Bob 无法进行任何操作。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>false
<strong>解释：</strong>Alice 只能拿走 1 个石子，然后 Bob 拿走最后一个石子并赢得胜利（2 -&gt; 1 -&gt; 0）。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>true
<strong>解释：</strong>n 已经是一个平方数，Alice 可以一次全拿掉 4 个石子并赢得胜利（4 -&gt; 0）。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>n = 7
<strong>输出：</strong>false
<strong>解释：</strong>当 Bob 采取最优策略时，Alice 无法赢得比赛。
如果 Alice 一开始拿走 4 个石子， Bob 会拿走 1 个石子，然后 Alice 只能拿走 1 个石子，Bob 拿走最后一个石子并赢得胜利（7 -&gt; 3 -&gt; 2 -&gt; 1 -&gt; 0）。
如果 Alice 一开始拿走 1 个石子， Bob 会拿走 4 个石子，然后 Alice 只能拿走 1 个石子，Bob 拿走最后一个石子并赢得胜利（7 -&gt; 6 -&gt; 2 -&gt; 1 -&gt; 0）。</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>n = 17
<strong>输出：</strong>false
<strong>解释：</strong>如果 Bob 采取最优策略，Alice 无法赢得胜利。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 双方轮流从 $n$ 个石子中拿走一个平方数，取走最后一枚者胜。 $n\le 10^5$，若对每个局面展开整棵博弈树，同一剩余量会被反复计算。
>
> 局面只由剩余石子数决定：若存在一种取法使对手面对必败态，则当前必胜。记忆化搜索 $\textit{dfs}(i)$ 表示剩 $i$ 枚时先手是否必胜，枚举 $j^2\le i$ 并查询 $\textit{dfs}(i-j^2)$ 即可，每个状态至多处理 $O(\sqrt{i})$ 次转移。

我们设计一个函数 $\textit{dfs}(i)$，表示当前石子堆中有 $i$ 个石子时，当前玩家是否能赢得比赛。如果当前玩家能赢得比赛，则返回 $\textit{true}$，否则返回 $\textit{false}$。那么答案即为 $\textit{dfs}(n)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i \leq 0$，说明当前玩家无法进行任何操作，因此当前玩家输掉比赛，返回 $\textit{false}$；
- 否则，枚举当前玩家可以拿走的石子数量 $j$，其中 $j$ 为平方数，如果当前玩家拿走 $j$ 个石子后，另一个玩家无法赢得比赛，则当前玩家赢得比赛，返回 $\textit{true}$。如果枚举完所有的 $j$，都无法满足上述条件，则当前玩家输掉比赛，返回 $\textit{false}$。

为了避免重复计算，我们可以使用记忆化搜索，即使用数组 $f$ 记录函数 $\textit{dfs}(i)$ 的计算结果。

时间复杂度 $O(n \sqrt{n})$，空间复杂度 $O(n)$。其中 $n$ 为石子堆中石子的数量。

## Solution Explanation (English)

### Solution 1: Memoization

> **Thinking**
>
> Players alternately remove a square number of stones from a pile of $n$; the one who takes the last stone wins. $n\le 10^5$, so expanding the full game tree would recompute the same remainder many times.
>
> A position depends only on the remaining count: it is winning if some move leaves the opponent in a losing position. Memoized $\textit{dfs}(i)$ answers whether the player to move wins with $i$ stones, trying every $j^2\le i$. Each state has $O(\sqrt{i})$ transitions.

We design a function $\textit{dfs}(i)$, which represents whether the current player can win the game when there are $i$ stones in the pile. If the current player can win, it returns $\textit{true}$; otherwise, it returns $\textit{false}$. The answer is $\textit{dfs}(n)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

- If $i \leq 0$, it means the current player cannot make any move, so the current player loses the game, return $\textit{false}$;
- Otherwise, enumerate the number of stones $j$ that the current player can take away, where $j$ is a square number. If the other player cannot win the game after the current player takes away $j$ stones, then the current player wins the game, return $\textit{true}$. If all $j$ enumerated cannot satisfy the above condition, then the current player loses the game, return $\textit{false}$.

To avoid repeated calculations, we can use memoization, i.e., use an array $f$ to record the calculation results of the function $\textit{dfs}(i)$.

The time complexity is $O(n \sqrt{n})$, and the space complexity is $O(n)$, where $n$ is the number of stones in the pile.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子总数 n"]) --> A["定义记忆化搜索 dfs(i) 表示剩 i 枚时先手是否必胜"]
    A --> B{"i == 0 或已缓存 f[i]?"}
    B -->|"i == 0"| C(["返回 false（无石可取必败）"])
    B -->|"已缓存"| D(["返回缓存结果"])
    B -->|"未计算"| E["枚举 j 从 1 到 sqrt(i)，判断是否存在 dfs(i - j*j) 为 false"]
    E --> F["若存在必败后继则记 f[i] = 1 返 true，否则记 0 返 false"]
    F --> Z(["返回 dfs(n)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1510 Stone Game IV.js](./1510%20Stone%20Game%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-game-iv/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function winnerSquareGame(n) {
    const f = new Array(n + 1).fill(-1);
    const dfs = (i)=>{
        if (i <= 0) {
            return false;
        }
        if (f[i] !== -1) {
            return f[i] === 1;
        }
        const k = Math.floor(Math.sqrt(i));
        for(let j = 1; j <= k; j++){
            if (!dfs(i - j * j)) {
                f[i] = 1;
                return true;
            }
        }
        f[i] = 0;
        return false;
    };
    return dfs(n);
}
```

### Go

> 源码：[1510 Stone Game IV.go](./1510%20Stone%20Game%20IV.go)

```go
// @desc see:https://leetcode.com/problems/stone-game-iv/description/

func winnerSquareGame(n int) bool {
	f := make([]int8, n+1)

	var dfs func(int) bool
	dfs = func(i int) bool {
		if i <= 0 {
			return false
		}
		if f[i] != 0 {
			return f[i] == 1
		}
		k := int(math.Sqrt(float64(i)))
		for j := 1; j <= k; j++ {
			if !dfs(i - j*j) {
				f[i] = 1
				return true
			}
		}
		f[i] = -1
		return false
	}

	return dfs(n)
}
```

### Rust

> 源码：[1510 Stone Game IV.rs](./1510%20Stone%20Game%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-game-iv/description/

impl Solution {
    pub fn winner_square_game(n: i32) -> bool {
        let mut f = vec![-1; (n + 1) as usize];

        fn dfs(i: i32, f: &mut Vec<i8>) -> bool {
            if i <= 0 {
                return false;
            }

            let idx = i as usize;
            if f[idx] != -1 {
                return f[idx] == 1;
            }

            let k = (i as f64).sqrt() as i32;
            for j in 1..=k {
                if !dfs(i - j * j, f) {
                    f[idx] = 1;
                    return true;
                }
            }

            f[idx] = 0;
            false
        }

        dfs(n, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1510](https://leetcode.cn/problems/stone-game-iv/description/) · [LeetCode #1510](https://leetcode.com/problems/stone-game-iv/description/)。
