# [3360. 移除石头游戏 (Stone Removal Game)](https://leetcode.cn/problems/stone-removal-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/stone-removal-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/stone-removal-game/description/) | 源码：[JavaScript](./3360%20Stone%20Removal%20Game.js) · [Go](./3360%20Stone%20Removal%20Game.go) · [Rust](./3360%20Stone%20Removal%20Game.rs)

## 题目描述

<p>Alice 和 Bob 在玩一个游戏，他们俩轮流从一堆石头中移除石头，Alice 先进行操作。</p>

<ul>
	<li>Alice 在第一次操作中移除 <strong>恰好</strong>&nbsp;10 个石头。</li>
	<li>接下来的每次操作中，每位玩家移除的石头数 <strong>恰好</strong>&nbsp;为另一位玩家上一次操作的石头数减 1 。</li>
</ul>

<p>第一位没法进行操作的玩家输掉这个游戏。</p>

<p>给你一个正整数&nbsp;<code>n</code>&nbsp;表示一开始石头的数目，如果 Alice 赢下这个游戏，请你返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 12</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>Alice 第一次操作中移除 10 个石头，剩下 2 个石头给 Bob 。</li>
	<li>Bob 无法移除 9 个石头，所以 Alice 赢下游戏。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 1</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><b>解释：</b></p>

<ul>
	<li>Alice 无法移除 10 个石头，所以 Alice 输掉游戏。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 双方轮流取石，第 $i$ 次必须取 $10-i+1$ 个， $n \le 50$，直接模拟直到不能再取。
>
> 操作次数 $k$ 为奇数则 Alice 走了最后一次合法操作，即 Alice 胜。
>
> 每步 $x$ 减一，循环次数为 $O(\sqrt{n})$，不必博弈 DP。

我们根据题意模拟游戏的过程，直到无法继续游戏为止。

具体地，我们维护两个变量 $x$ 和 $k$，分别表示当前可以移除的石头数和已经进行的操作次数。初始时 $x = 10$, $k = 0$。

在每一轮操作中，如果当前可以移除的石头数 $x$ 不超过剩余的石头数 $n$，那么我们移除 $x$ 个石头，并将 $x$ 减小 $1$，然后将 $k$ 增加 $1$。否则，我们无法进行操作，游戏结束。

最后，我们判断 $k$ 的奇偶性，如果 $k$ 是奇数，那么 Alice 赢得了游戏，否则 Bob 赢得了游戏。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 是石头的数目。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Players remove $10,9,\ldots$ stones in turn. With $n \le 50$ we simulate until a move is impossible.
>
> If the number of successful moves $k$ is odd, Alice made the last legal move and wins.
>
> Each step decreases $x$ by one, so the loop is $O(\sqrt{n})$ and no game DP is needed.

We simulate the game process according to the problem description until the game can no longer continue.

Specifically, we maintain two variables $x$ and $k$, representing the current number of stones that can be removed and the number of operations performed, respectively. Initially, $x = 10$ and $k = 0$.

In each round of operations, if the current number of stones that can be removed $x$ does not exceed the remaining number of stones $n$, we remove $x$ stones, decrease $x$ by $1$, and increase $k$ by $1$. Otherwise, we cannot perform the operation, and the game ends.

Finally, we check the parity of $k$. If $k$ is odd, Alice wins the game; otherwise, Bob wins the game.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the number of stones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石头数 n"]) --> A["初始化本轮移除数 x = 10 与操作轮数 k = 0"]
    A --> B{"n ≥ x 可以继续取石?"}
    B -->|"是"| C["更新 n -= x，x 减 1，轮数 k 加 1"]
    C --> B
    B -->|"否"| D{"总操作次数 k 为奇数?"}
    D -->|"是"| Z1(["Alice 走出最后一步，返回 true"])
    D -->|"否"| Z2(["Bob 获胜，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3360 Stone Removal Game.js](./3360%20Stone%20Removal%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/stone-removal-game/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function canAliceWin(n) {
    let [x, k] = [
        10,
        0
    ];
    while(n >= x){
        n -= x;
        --x;
        ++k;
    }
    return k % 2 === 1;
}
```

### Go

> 源码：[3360 Stone Removal Game.go](./3360%20Stone%20Removal%20Game.go)

```go
// @desc see:https://leetcode.com/problems/stone-removal-game/description/

func canAliceWin(n int) bool {
	x, k := 10, 0
	for n >= x {
		n -= x
		x--
		k++
	}
	return k%2 == 1
}
```

### Rust

> 源码：[3360 Stone Removal Game.rs](./3360%20Stone%20Removal%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/stone-removal-game/description/

impl Solution {
    pub fn can_alice_win(n: i32) -> bool {
        matches!(n, 10..19 | 27..34 | 40..45 | 49..)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3360](https://leetcode.cn/problems/stone-removal-game/description/) · [LeetCode #3360](https://leetcode.com/problems/stone-removal-game/description/)。
