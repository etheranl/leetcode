# [292. Nim 游戏 (Nim Game)](https://leetcode.cn/problems/nim-game/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`极小化极大`、`数学`、`博弈`、`Nim 游戏`、`无偏博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/nim-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/nim-game/description/) | 源码：[JavaScript](./292%20Nim%20Game.js) · [Go](./292%20Nim%20Game.go) · [Rust](./292%20Nim%20Game.rs)

## 题目描述

<p>你和你的朋友，两个人一起玩&nbsp;<a href="https://baike.baidu.com/item/Nim游戏/6737105" target="_blank">Nim 游戏</a>：</p>

<ul>
	<li>桌子上有一堆石头。</li>
	<li>你们轮流进行自己的回合，&nbsp;<strong>你作为先手&nbsp;</strong>。</li>
	<li>每一回合，轮到的人拿掉&nbsp;1 - 3 块石头。</li>
	<li>拿掉最后一块石头的人就是获胜者。</li>
</ul>

<p>假设你们每一步都是最优解。请编写一个函数，来判断你是否可以在给定石头数量为 <code>n</code> 的情况下赢得游戏。如果可以赢，返回 <code>true</code>；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong><code>n = 4</code>
<strong>输出：</strong>false 
<strong>解释：</strong>以下是可能的结果:
1. 移除1颗石头。你的朋友移走了3块石头，包括最后一块。你的朋友赢了。
2. 移除2个石子。你的朋友移走2块石头，包括最后一块。你的朋友赢了。
3.你移走3颗石子。你的朋友移走了最后一块石头。你的朋友赢了。
在所有结果中，你的朋友是赢家。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：找规律

> **思考**
>
> 每次可取 $1$ 到 $3$ 块，谁面对 $4$ 的倍数都无法一次取完，对手总能补到 $4$。因此先手获胜当且仅当 $n$ 不能被 $4$ 整除。

第一个得到 $4$ 的倍数（即 $n$ 能被 $4$ 整除）的将会输掉比赛。

证明：

1. 当 $n \lt 4$ 时，第一个玩家可以直接拿走所有的石头，所以第一个玩家将会赢得比赛。
1. 当 $n = 4$，无论第一个玩家选择 $1, 2, 3$ 哪个数字，第二个玩家总能选择剩下的数字，所以第一个玩家将会输掉比赛。
1. 当 $4 \lt n \lt 8$ 时，即 $n = 5, 6, 7$，第一个玩家可以相应地将数字减少为 $4$，那么 $4$ 这个死亡数字给到了第二个玩家，第二个玩家将会输掉比赛。
1. 当 $n = 8$，无论第一个玩家选择 $1, 2, 3$ 哪个数字，都会把 $4 \lt n \lt 8$ 的数字留给第二个，所以第一个玩家将会输掉比赛。
1. ...
1. 依次类推，当玩家拿到 $n$ 这个数字，且 $n$ 能被 $4$ 整除，他将会输掉比赛，否则他将赢得比赛。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Finding the Pattern

> **Thinking**
>
> Each turn takes $1$ to $3$ stones. A multiple of $4$ cannot be cleared in one move, and the opponent can always restore a multiple of $4$. The first player wins iff $n$ is not divisible by $4$.

The first player who gets a multiple of $4$ (i.e., $n$ can be divided by $4$) will lose the game.

Proof:

1. When $n \lt 4$, the first player can directly take all the stones, so the first player will win the game.
1. When $n = 4$, no matter whether the first player chooses $1, 2, 3$, the second player can always choose the remaining number, so the first player will lose the game.
1. When $4 \lt n \lt 8$, i.e., $n = 5, 6, 7$, the first player can correspondingly reduce the number to $4$, then the "death number" $4$ is given to the second player, and the second player will lose the game.
1. When $n = 8$, no matter whether the first player chooses $1, 2, 3$, it will leave a number between $4 \lt n \lt 8$ to the second player, so the first player will lose the game.
1. ...
1. By induction, when a player gets the number $n$, and $n$ can be divided by $4$, he will lose the game, otherwise, he will win the game.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子总数 n"]) --> A["每次可取 1~3 颗, 4 的倍数处先手必败"]
    A --> B{"n % 4 ≠ 0?"}
    B -->|"是"| C(["先手可凑成 4 的倍数给对手, 返回 true"])
    B -->|"否"| Z(["先手必败, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[292 Nim Game.js](./292%20Nim%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/nim-game/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var canWinNim = function (n) {
  return n % 4 !== 0;
};
```

### Go

> 源码：[292 Nim Game.go](./292%20Nim%20Game.go)

```go
// @desc see:https://leetcode.com/problems/nim-game/description/

func canWinNim(n int) bool {
	return n%4 != 0
}
```

### Rust

> 源码：[292 Nim Game.rs](./292%20Nim%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/nim-game/description/

impl Solution {
    pub fn can_win_nim(n: i32) -> bool {
        n % 4 != 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #292](https://leetcode.cn/problems/nim-game/description/) · [LeetCode #292](https://leetcode.com/problems/nim-game/description/)。
