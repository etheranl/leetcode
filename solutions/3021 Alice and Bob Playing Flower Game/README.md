# [3021. Alice 和 Bob 玩鲜花游戏 (Alice and Bob Playing Flower Game)](https://leetcode.cn/problems/alice-and-bob-playing-flower-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/alice-and-bob-playing-flower-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alice-and-bob-playing-flower-game/description/) | 源码：[JavaScript](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.js) · [Go](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.go) · [Rust](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.rs)

## 题目描述

<p>Alice 和 Bob 在一片田野上玩一个回合制游戏，他们之间有两排花。Alice 和 Bob 之间第一排有 <code>x</code> 朵花，第二排有 <code>y</code> 朵花。</p>

<p><img alt="" src="./images/3021.png" style="width: 300px; height: 150px;" /></p>

<p>游戏过程如下：</p>

<ol>
	<li>Alice 先行动。</li>
	<li>每一次行动中，当前玩家必须选择其中一排，然后在这边摘一朵鲜花。</li>
	<li>一次行动结束后，如果两排上都没有剩下鲜花，那么 <strong>当前</strong>&nbsp;玩家抓住对手并赢得游戏的胜利。</li>
</ol>

<p>给你两个整数&nbsp;<code>n</code>&nbsp;和&nbsp;<code>m</code>&nbsp;，你的任务是求出满足以下条件的所有&nbsp;<code>(x, y)</code>&nbsp;对：</p>

<ul>
	<li>按照上述规则，Alice 必须赢得游戏。</li>
	<li>第一排的鲜花数目&nbsp;<code>x</code>&nbsp;必须在区间&nbsp;<code>[1,n]</code>&nbsp;之间。</li>
	<li>第二排的鲜花数目 <code>y</code>&nbsp;必须在区间&nbsp;<code>[1,m]</code>&nbsp;之间。</li>
</ul>

<p>请你返回满足题目描述的数对&nbsp;<code>(x, y)</code>&nbsp;的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 3, m = 2
<b>输出：</b>3
<b>解释：</b>以下数对满足题目要求：(1,2) ，(3,2) ，(2,1) 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 1, m = 1
<b>输出：</b>0
<b>解释：</b>没有数对满足题目要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 每步从某一行摘一朵，先手在 $x+y$ 为奇数时获胜。 $n,m \le 10^5$，枚举格子不可行。
>
> 奇数对偶数、偶数对奇数各构成合法对。两侧奇数个数为 $\lceil n/2 \rceil$ 等，乘积相加即得。
>
> 因此用整除直接计算四类奇偶个数再交叉相乘。

根据题目描述，每一次行动，玩家都会选择顺时针或者逆时针方向，然后摘一朵鲜花。由于 Alice 先行动，因此当 $x + y$ 为奇数时，Alice 一定会赢得游戏。

因此，鲜花数目 $x$ 和 $y$ 满足以下条件：

1. $x + y$ 为奇数；
2. $1 \le x \le n$；
3. $1 \le y \le m$。

若 $x$ 为奇数， $y$ 一定为偶数。此时 $x$ 的取值个数为 $\lceil \frac{n}{2} \rceil$， $y$ 的取值个数为 $\lfloor \frac{m}{2} \rfloor$，因此满足条件的数对个数为 $\lceil \frac{n}{2} \rceil \times \lfloor \frac{m}{2} \rfloor$。

若 $x$ 为偶数， $y$ 一定为奇数。此时 $x$ 的取值个数为 $\lfloor \frac{n}{2} \rfloor$， $y$ 的取值个数为 $\lceil \frac{m}{2} \rceil$，因此满足条件的数对个数为 $\lfloor \frac{n}{2} \rfloor \times \lceil \frac{m}{2} \rceil$。

因此，满足条件的数对个数为 $\lceil \frac{n}{2} \rceil \times \lfloor \frac{m}{2} \rfloor + \lfloor \frac{n}{2} \rfloor \times \lceil \frac{m}{2} \rceil$，即 $\lfloor \frac{n + 1}{2} \rfloor \times \lfloor \frac{m}{2} \rfloor + \lfloor \frac{n}{2} \rfloor \times \lfloor \frac{m + 1}{2} \rfloor$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Each move picks one flower from a lane, and the first player wins iff $x+y$ is odd. $n,m \le 10^5$ forbids enumerating cells.
>
> Odd–even and even–odd pairs are exactly the winning positions. The counts of odds and evens on each side multiply and add.
>
> Integer division yields those four counts, which we cross-multiply.

According to the problem description, in each move, the player will choose to move in a clockwise or counterclockwise direction and then pick a flower. Since Alice moves first, when $x + y$ is odd, Alice will definitely win the game.

Therefore, the number of flowers $x$ and $y$ meet the following conditions:

1. $x + y$ is odd;
2. $1 \le x \le n$;
3. $1 \le y \le m$.

If $x$ is odd, $y$ must be even. At this time, the number of values of $x$ is $\lceil \frac{n}{2} \rceil$, the number of values of $y$ is $\lfloor \frac{m}{2} \rfloor$, so the number of pairs that meet the conditions is $\lceil \frac{n}{2} \rceil \times \lfloor \frac{m}{2} \rfloor$.

If $x$ is even, $y$ must be odd. At this time, the number of values of $x$ is $\lfloor \frac{n}{2} \rfloor$, the number of values of $y$ is $\lceil \frac{m}{2} \rceil$, so the number of pairs that meet the conditions is $\lfloor \frac{n}{2} \rfloor \times \lceil \frac{m}{2} \rceil$.

Therefore, the number of pairs that meet the conditions is $\lceil \frac{n}{2} \rceil \times \lfloor \frac{m}{2} \rfloor + \lfloor \frac{n}{2} \rfloor \times \lceil \frac{m}{2} \rceil$, which is $\lfloor \frac{n + 1}{2} \rfloor \times \lfloor \frac{m}{2} \rfloor + \lfloor \frac{n}{2} \rfloor \times \lfloor \frac{m + 1}{2} \rfloor$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 m"]) --> A["计算 1..n 中奇数个数 a1 与偶数个数 a2"]
    A --> B["计算 1..m 中奇数个数 b1 与偶数个数 b2"]
    B --> C["奇偶配对相加: ans = a1 * b2 + a2 * b1"]
    C --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3021 Alice and Bob Playing Flower Game.js](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alice-and-bob-playing-flower-game/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var flowerGame = function (n, m) {
    const [a1, b1] = [(n + 1) >> 1, (m + 1) >> 1];
    const [a2, b2] = [n >> 1, m >> 1];
    return a1 * b2 + a2 * b1;
};
```

### Go

> 源码：[3021 Alice and Bob Playing Flower Game.go](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.go)

```go
// @desc see:https://leetcode.com/problems/alice-and-bob-playing-flower-game/description/

func flowerGame(n int, m int) int64 {
	a1, b1 := (n+1)/2, (m+1)/2
	a2, b2 := n/2, m/2
	return int64(a1*b2 + a2*b1)
}
```

### Rust

> 源码：[3021 Alice and Bob Playing Flower Game.rs](./3021%20Alice%20and%20Bob%20Playing%20Flower%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/alice-and-bob-playing-flower-game/description/

impl Solution {
    pub fn flower_game(n: i32, m: i32) -> i64 {
        let a1 = ((n + 1) / 2) as i64;
        let b1 = ((m + 1) / 2) as i64;
        let a2 = (n / 2) as i64;
        let b2 = (m / 2) as i64;
        a1 * b2 + a2 * b1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3021](https://leetcode.cn/problems/alice-and-bob-playing-flower-game/description/) · [LeetCode #3021](https://leetcode.com/problems/alice-and-bob-playing-flower-game/description/)。
