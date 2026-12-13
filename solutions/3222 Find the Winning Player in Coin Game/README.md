# [3222. 求出硬币游戏的赢家 (Find the Winning Player in Coin Game)](https://leetcode.cn/problems/find-the-winning-player-in-coin-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`博弈`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-winning-player-in-coin-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/) | 源码：[JavaScript](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.js) · [Go](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.go) · [Rust](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.rs)

## 题目描述

<p>给你两个 <strong>正</strong>&nbsp;整数&nbsp;<code>x</code>&nbsp;和&nbsp;<code>y</code>&nbsp;，分别表示价值为 75 和 10 的硬币的数目。</p>

<p>Alice 和 Bob 正在玩一个游戏。每一轮中，Alice&nbsp;先进行操作，Bob 后操作。每次操作中，玩家需要拿走价值 <b>总和</b>&nbsp;为 115 的硬币。如果一名玩家无法执行此操作，那么这名玩家 <strong>输掉</strong>&nbsp;游戏。</p>

<p>两名玩家都采取 <strong>最优</strong>&nbsp;策略，请你返回游戏的赢家。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>x = 2, y = 7</span></p>

<p><span class="example-io"><b>输出：</b>"Alice"</span></p>

<p><strong>解释：</strong></p>

<p>游戏一次操作后结束：</p>

<ul>
	<li>Alice 拿走 1 枚价值为 75 的硬币和 4 枚价值为 10 的硬币。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>x = 4, y = 11</span></p>

<p><span class="example-io"><b>输出：</b>"Bob"</span></p>

<p><strong>解释：</strong></p>

<p>游戏 2 次操作后结束：</p>

<ul>
	<li>Alice 拿走&nbsp;1 枚价值为 75 的硬币和 4 枚价值为 10 的硬币。</li>
	<li>Bob 拿走&nbsp;1 枚价值为 75 的硬币和 4 枚价值为 10 的硬币。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x, y &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 每轮固定消耗 $2$ 枚 $75$ 与 $8$ 枚 $10$。 $x,y\le 100$，模拟每一轮也可，但轮数由两者整除次数的较小值直接给出。
>
> 令 $k=\min(\lfloor x/2\rfloor,\lfloor y/8\rfloor)$，扣减后再看是否还能再走半轮（仍有一枚 $75$ 且至少 $4$ 枚 $10$）。能则多走的是 Alice，否则 Bob。判断为 $O(1)$。

由于每一轮的操作，会消耗 $2$ 枚价值为 $75$ 的硬币和 $8$ 枚价值为 $10$ 的硬币，因此，我们可以计算得到操作的轮数 $k = \min(x / 2, y / 8)$，然后更新 $x$ 和 $y$ 的值，此时 $x$ 和 $y$ 就是经过 $k$ 轮操作后剩余的硬币数目。

如果 $x > 0$ 且 $y \geq 4$，那么 Alice 还可以继续操作，此时 Bob 就输了，返回 "Alice"；否则，返回 "Bob"。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Each turn spends $2$ coins of $75$ and $8$ of $10$. $x,y\le 100$ would allow simulating turns, but the number of full turns is just the min of the two quotients.
>
> Set $k=\min(\lfloor x/2\rfloor,\lfloor y/8\rfloor)$, subtract, then test whether one more half-turn remains (a $75$ and at least four $10$s). If so Alice takes it; otherwise Bob wins. The test is $O(1)$.

Since each round of operation consumes $2$ coins valued at $75$ and $8$ coins valued at $10$, we can calculate the number of rounds $k = \min(x / 2, y / 8)$, and then update the values of $x$ and $y$, where $x$ and $y$ are the remaining number of coins after $k$ rounds of operations.

If $x > 0$ and $y \geq 4$, then Alice can continue the operation, and Bob loses, return "Alice"; otherwise, return "Bob".

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 75 元个数 x 与 10 元个数 y"]) --> A["计算完整轮数 k = min(x/2, y/8)"]
    A --> B["扣减硬币 x -= 2k，y -= 8k"]
    B --> C{"剩余 x ≥ 1 且 y ≥ 4?"}
    C -->|"是"| D(["Alice 可再走半轮，返回 Alice"])
    C -->|"否"| Z(["Alice 无法操作，返回 Bob"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3222 Find the Winning Player in Coin Game.js](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @return {string}
 */
function winningPlayer(x, y) {
    const k = Math.min(x / 2 | 0, y / 8 | 0);
    x -= k * 2;
    y -= k * 8;
    return x && y >= 4 ? 'Alice' : 'Bob';
}
```

### Go

> 源码：[3222 Find the Winning Player in Coin Game.go](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.go)

```go
// @desc see:https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/

func losingPlayer(x int, y int) string {
	k := min(x/2, y/8)
	x -= 2 * k
	y -= 8 * k
	if x > 0 && y >= 4 {
		return "Alice"
	}
	return "Bob"
}
```

### Rust

> 源码：[3222 Find the Winning Player in Coin Game.rs](./3222%20Find%20the%20Winning%20Player%20in%20Coin%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/

impl Solution {
    pub fn winning_player(x: i32, y: i32) -> String {
        let x = x.cast_unsigned();
        let y = y.cast_unsigned();

        String::from(if x.min(y / 4).is_multiple_of(2) { "Bob" } else { "Alice" })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3222](https://leetcode.cn/problems/find-the-winning-player-in-coin-game/description/) · [LeetCode #3222](https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/)。
