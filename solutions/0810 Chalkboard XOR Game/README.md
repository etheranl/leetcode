# [810. 黑板异或游戏 (Chalkboard XOR Game)](https://leetcode.cn/problems/chalkboard-xor-game/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`、`数学`、`博弈`、`零和博弈`、`无偏博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/chalkboard-xor-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/chalkboard-xor-game/description/) | 源码：[JavaScript](./810%20Chalkboard%20XOR%20Game.js) · [Go](./810%20Chalkboard%20XOR%20Game.go) · [Rust](./810%20Chalkboard%20XOR%20Game.rs)

## 题目描述

<p>黑板上写着一个非负整数数组 <code>nums[i]</code> 。</p>

<p>Alice 和 Bob 轮流从黑板上擦掉一个数字，Alice 先手。如果擦除一个数字后，剩余的所有数字按位异或运算得出的结果等于 <code>0</code> 的话，当前玩家游戏失败。&nbsp;另外，如果只剩一个数字，按位异或运算得到它本身；如果无数字剩余，按位异或运算结果为&nbsp;<code>0</code>。</p>

<p>并且，轮到某个玩家时，如果当前黑板上所有数字按位异或运算结果等于 <code>0</code> ，这个玩家获胜。</p>

<p>假设两个玩家每步都使用最优解，当且仅当 Alice 获胜时返回 <code>true</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> nums = [1,1,2]
<strong>输出:</strong> false
<strong>解释:</strong> 
Alice 有两个选择: 擦掉数字 1 或 2。
如果擦掉 1, 数组变成 [1, 2]。剩余数字按位异或得到 1 XOR 2 = 3。那么 Bob 可以擦掉任意数字，因为 Alice 会成为擦掉最后一个数字的人，她总是会输。
如果 Alice 擦掉 2，那么数组变成[1, 1]。剩余数字按位异或得到 1 XOR 1 = 0。Alice 仍然会输掉游戏。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [0,1]
<strong>输出:</strong> true
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3]
<strong>输出:</strong> true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>16</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 每次擦掉一个数后，若剩余数字异或为 $0$ 则对方失败。直接搜索博弈树在 $n\le 1000$ 时过深。关键观察是：若当前异或已为 $0$，先手立刻获胜；否则当 $n$ 为偶数时，总存在一种擦法使后手面对异或非零的偶数局面，先手必胜。
>
> 因此答案只取决于「长度是否为偶数」或「全体异或是否为 $0$」，一次异或扫描即可。

根据游戏规则，轮到某个玩家时，如果当前黑板上所有数字按位异或运算结果为 $0$，这个玩家获胜。由于 Alice 先手，因此当 $\textit{nums}$ 中所有数字的异或结果为 $0$ 时，Alice 可以获胜。

当 $\textit{nums}$ 中所有数字的异或结果不为 $0$ 时，我们不妨考虑从数组 $\textit{nums}$ 的长度奇偶性来分析 Alice 的获胜情况。

当 $\textit{nums}$ 的长度为偶数时，如果 Alice 必败，那么只有一种情况，就是 Alice 无论擦掉哪个数字，剩余所有数字的异或结果都等于 $0$。我们来分析一下是否存在这种情况。

假设数组 $\textit{nums}$ 长度为 $n$，并且 $n$ 是偶数，记所有数字异或结尾为 $S$，则有：

$$
S = \textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1] \neq 0
$$

我们记 $S_i$ 为数组 $\textit{nums}$ 擦掉第 $i$ 个数字后的异或结果，那么有：

$$
S_i \oplus \textit{nums}[i] = S
$$

等式两边同时异或 $\textit{nums}[i]$，得到：

$$
S_i = S \oplus \textit{nums}[i]
$$

如果无论 Alice 擦掉哪个数字，剩余所有数字的异或结果都等于 $0$，那么对所有 $i$，都有 $S_i = 0$，即：

$$
S_0 \oplus S_1 \oplus \cdots \oplus S_{n-1} = 0
$$

我们将 $S_i = S \oplus \textit{nums}[i]$ 代入上式，得到：

$$
S \oplus \textit{nums}[0] \oplus S \oplus \textit{nums}[1] \oplus \cdots \oplus S \oplus \textit{nums}[n-1] = 0
$$

上式共有 $n$（偶数）个 $S$，而 $\textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1]$ 也等于 $S$，因此上式等价于 $0 \oplus S = 0$。这与 $S \neq 0$ 矛盾，因此不存在这种情况。因此当 $\textit{nums}$ 的长度为偶数时，Alice 必胜。

如果长度为奇数，那么 Alice 擦掉一个数字后，剩余数字个数为偶数，也就是将偶数长度的情况留给 Bob，那么 Bob 必胜，也即 Alice 必败。

综上，当 $\textit{nums}$ 的长度为偶数，或者 $\textit{nums}$ 中所有数字的异或结果为 $0$ 时，Alice 可以获胜。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> A player loses if the remaining XOR is already $0$ after the opponent’s move. Searching the game tree is too deep for $n\le 1000$. If the current XOR is $0$, the starter wins immediately; otherwise, when $n$ is even, there is always a move that leaves an even-length nonzero-XOR position, so the starter still wins.
>
> The answer is therefore “even length or total XOR is $0$”, which is one XOR scan.

According to the game rules, if the XOR result of all numbers on the blackboard is $0$ when it is a player's turn, that player wins. Since Alice goes first, if the XOR result of all numbers in $\textit{nums}$ is $0$, Alice can win.

When the XOR result of all numbers in $\textit{nums}$ is not $0$, let's analyze Alice's winning situation based on the parity of the length of the array $\textit{nums}$.

When the length of $\textit{nums}$ is even, if Alice is destined to lose, there is only one situation: no matter which number Alice erases, the XOR result of all remaining numbers equals $0$. Let's analyze whether this situation exists.

Assume the length of the array $\textit{nums}$ is $n$, and $n$ is even. Let the XOR result of all numbers be $S$, then:

$$
S = \textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1] \neq 0
$$

Let $S_i$ be the XOR result after erasing the $i$-th number from the array $\textit{nums}$, then:

$$
S_i \oplus \textit{nums}[i] = S
$$

XOR both sides of the equation by $\textit{nums}[i]$, we get:

$$
S_i = S \oplus \textit{nums}[i]
$$

If no matter which number Alice erases, the XOR result of all remaining numbers equals $0$, then for all $i$, we have $S_i = 0$, i.e.,

$$
S_0 \oplus S_1 \oplus \cdots \oplus S_{n-1} = 0
$$

Substitute $S_i = S \oplus \textit{nums}[i]$ into the above equation, we get:

$$
S \oplus \textit{nums}[0] \oplus S \oplus \textit{nums}[1] \oplus \cdots \oplus S \oplus \textit{nums}[n-1] = 0
$$

There are $n$ (even) $S$ terms in the above equation, and $\textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1]$ also equals $S$, so the equation is equivalent to $0 \oplus S = 0$. This contradicts $S \neq 0$, so this situation does not exist. Therefore, when the length of $\textit{nums}$ is even, Alice is guaranteed to win.

If the length is odd, then after Alice erases a number, the remaining numbers are even in length, leaving Bob with an even-length situation, which means Bob is guaranteed to win, and thus Alice is destined to lose.

In conclusion, Alice can win when the length of $\textit{nums}$ is even or the XOR result of all numbers in $\textit{nums}$ is $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字数组 nums"]) --> A["计算全部数字的按位异或和 total"]
    A --> B{"total 等于 0?"}
    B -->|"是"| Z1(["先手直接获胜，返回 true"])
    B -->|"否"| C{"数组长度 n 为偶数?"}
    C -->|"是"| Z1
    C -->|"否"| Z2(["先手必败，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[810 Chalkboard XOR Game.js](./810%20Chalkboard%20XOR%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/chalkboard-xor-game/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var xorGame = function(nums) {
  const total = nums.reduce((xor, num) => xor ^ num, 0);
  if (total === 0) return true;
  return nums.length % 2 === 0;
};
```

### Go

> 源码：[810 Chalkboard XOR Game.go](./810%20Chalkboard%20XOR%20Game.go)

```go
// @desc see:https://leetcode.com/problems/chalkboard-xor-game/description/

func xorGame(nums []int) bool {
	if len(nums)%2 == 0 {
		return true
	}
	x := 0
	for _, v := range nums {
		x ^= v
	}
	return x == 0
}
```

### Rust

> 源码：[810 Chalkboard XOR Game.rs](./810%20Chalkboard%20XOR%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/chalkboard-xor-game/description/

impl Solution {
    pub fn xor_game(nums: Vec<i32>) -> bool {
        let mut total_xor = 0;

        for num in &nums {
            total_xor ^= num;
        }

        total_xor == 0 || nums.len().is_multiple_of(2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #810](https://leetcode.cn/problems/chalkboard-xor-game/description/) · [LeetCode #810](https://leetcode.com/problems/chalkboard-xor-game/description/)。
