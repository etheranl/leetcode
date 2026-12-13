# [1025. 除数博弈 (Divisor Game)](https://leetcode.cn/problems/divisor-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数学`、`动态规划`、`博弈`、`无偏博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/divisor-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/divisor-game/description/) | 源码：[JavaScript](./1025%20Divisor%20Game.js) · [Go](./1025%20Divisor%20Game.go) · [Rust](./1025%20Divisor%20Game.rs)

## 题目描述

<p>爱丽丝和鲍勃一起玩游戏，他们轮流行动。爱丽丝先手开局。</p>

<p>最初，黑板上有一个数字&nbsp;<code>n</code>&nbsp;。在每个玩家的回合，玩家需要执行以下操作：</p>

<ul>
	<li>选出任一整数&nbsp;<code>x</code>，满足&nbsp;<code>0 &lt; x &lt; n</code>&nbsp;且&nbsp;<code>n % x == 0</code>&nbsp;。</li>
	<li>用 <code>n - x</code>&nbsp;替换黑板上的数字&nbsp;<code>n</code> 。</li>
</ul>

<p>如果玩家无法执行这些操作，就会输掉游戏。</p>

<p><em>只有在爱丽丝在游戏中取得胜利时才返回&nbsp;<code>true</code>&nbsp;。假设两个玩家都以最佳状态参与游戏。</em></p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>true
<strong>解释：</strong>爱丽丝选择 1，鲍勃无法进行操作。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>false
<strong>解释：</strong>爱丽丝选择 1，鲍勃也选择 1，然后爱丽丝无法进行操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学归纳法

> **思考**
>
> $n\le 1000$，可用 DP 记录每个剩余值的胜负：存在一种 $x$ 使对手面对必败态则先手胜。观察小值可知奇数先手败、偶数先手胜，随后可用归纳确认。
>
> 奇数的真因数仍为奇数，减去后留给对手偶数；偶数总能减 $1$ 留给对手奇数。因此胜负完全由 $n$ 的奇偶决定。
>
> 返回 $n$ 为偶数即可，不必再做递推。

- 当 $n=1$，先手败
- 当 $n=2$，先手拿 $1$，剩下 $1$，后手败，先手胜
- 当 $n=3$，先手拿 $1$，剩下 $2$，后手胜，先手败
- 当 $n=4$，先手拿 $1$，剩下 $3$，后手败，先手胜
- ...

猜想，当 $n$ 为奇数时，先手败；当 $n$ 为偶数时，先手胜。

证明：

1. 若 $n=1$ 或 $n=2$，结论成立；
1. 若 $n \gt 2$，假设 $n \le k$ 时，该结论成立，则 $n=k+1$ 时：
    - 若 $k+1$ 为奇数，由于 $x$ 是 $k+1$ 的因数，那么 $x$ 只可能是奇数，因此 $k+1-x$ 为偶数，后手胜，先手败；
    - 若 $k+1$ 为偶数，此时 $x$ 既可以是奇数 $1$，也可以是偶数，若 $x$ 取奇数，那么 $k+1-x$ 为奇数，后手败，先手胜。

综上，当 $n$ 为奇数时，先手败；当 $n$ 为偶数时，先手胜。结论正确。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematical Induction

> **Thinking**
>
> With $n\le 1000$ we could DP each remaining value: the starter wins if some $x$ leaves a losing position. Small cases already suggest that odd $n$ loses and even $n$ wins, which induction confirms.
>
> A proper divisor of an odd integer is odd, so the opponent receives an even number. From an even integer we can subtract $1$ and leave an odd number. The outcome depends only on the parity of $n$.
>
> It is enough to return whether $n$ is even.

- When $n=1$, the first player loses.
- When $n=2$, the first player takes $1$, leaving $1$, the second player loses, the first player wins.
- When $n=3$, the first player takes $1$, leaving $2$, the second player wins, the first player loses.
- When $n=4$, the first player takes $1$, leaving $3$, the second player loses, the first player wins.
- ...

We conjecture that when $n$ is odd, the first player loses; when $n$ is even, the first player wins.

Proof:

1. If $n=1$ or $n=2$, the conclusion holds.
1. If $n \gt 2$, assume that the conclusion holds when $n \le k$, then when $n=k+1$:
    - If $k+1$ is odd, since $x$ is a divisor of $k+1$, then $x$ can only be odd, so $k+1-x$ is even, the second player wins, the first player loses.
    - If $k+1$ is even, now $x$ can be either odd $1$ or even. If $x$ is odd, then $k+1-x$ is odd, the second player loses, the first player wins.

In conclusion, when $n$ is odd, the first player loses; when $n$ is even, the first player wins. The conclusion is correct.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["分析奇偶性必胜态: n=1 必败, 奇数减奇因数必变偶数"]
    A --> B["偶数总可减 1 留给对手奇数必败态"]
    B --> C{"n % 2 等于 0?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1025 Divisor Game.js](./1025%20Divisor%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/divisor-game/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var divisorGame = function (n) {
    return n % 2 === 0;
};
```

### Go

> 源码：[1025 Divisor Game.go](./1025%20Divisor%20Game.go)

```go
// @desc see:https://leetcode.com/problems/divisor-game/description/

func divisorGame(n int) bool {
	return n%2 == 0
}
```

### Rust

> 源码：[1025 Divisor Game.rs](./1025%20Divisor%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/divisor-game/description/

impl Solution {
    pub fn divisor_game(n: i32) -> bool {
        n % 2 == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1025](https://leetcode.cn/problems/divisor-game/description/) · [LeetCode #1025](https://leetcode.com/problems/divisor-game/description/)。
