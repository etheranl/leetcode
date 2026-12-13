# [1927. 求和游戏 (Sum Game)](https://leetcode.cn/problems/sum-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-game/description/) | 源码：[JavaScript](./1927%20Sum%20Game.js) · [Go](./1927%20Sum%20Game.go) · [Rust](./1927%20Sum%20Game.rs)

## 题目描述

<p>Alice 和 Bob 玩一个游戏，两人轮流行动，<strong>Alice 先手</strong> 。</p>

<p>给你一个 <strong>偶数长度</strong> 的字符串 <code>num</code> ，每一个字符为数字字符或者 <code>'?'</code> 。每一次操作中，如果 <code>num</code> 中至少有一个 <code>'?'</code> ，那么玩家可以执行以下操作：</p>

<ol>
	<li>选择一个下标 <code>i</code> 满足 <code>num[i] == '?'</code> 。</li>
	<li>将 <code>num[i]</code> 用 <code>'0'</code> 到 <code>'9'</code> 之间的一个数字字符替代。</li>
</ol>

<p>当 <code>num</code> 中没有<span style=""> </span><code>'?'</code> 时，游戏结束。</p>

<p>Bob 获胜的条件是 <code>num</code> 中前一半数字的和 <strong>等于</strong> 后一半数字的和。Alice 获胜的条件是前一半的和与后一半的和 <strong>不相等</strong> 。</p>

<ul>
	<li>比方说，游戏结束时 <code>num = "243801"</code> ，那么 Bob 获胜，因为 <code>2+4+3 = 8+0+1</code> 。如果游戏结束时 <code>num = "243803"</code> ，那么 Alice 获胜，因为 <code>2+4+3 != 8+0+3</code> 。</li>
</ul>

<p>在 Alice 和 Bob 都采取 <strong>最优</strong> 策略的前提下，如果 Alice 获胜，请返回 <code>true</code> ，如果 Bob 获胜，请返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = "5023"
<b>输出：</b>false
<b>解释：</b>num 中没有 '?' ，没法进行任何操作。
前一半的和等于后一半的和：5 + 0 = 2 + 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = "25??"
<b>输出：</b>true
<strong>解释：</strong>Alice 可以将两个 '?' 中的一个替换为 '9' ，Bob 无论如何都无法使前一半的和等于后一半的和。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>num = "?3295???"
<b>输出：</b>false
<b>解释：</b>Bob 总是能赢。一种可能的结果是：
- Alice 将第一个 '?' 用 '9' 替换。num = "93295???" 。
- Bob 将后面一半中的一个 '?' 替换为 '9' 。num = "932959??" 。
- Alice 将后面一半中的一个 '?' 替换为 '2' 。num = "9329592?" 。
- Bob 将后面一半中最后一个 '?' 替换为 '7' 。num = "93295927" 。
Bob 获胜，因为 9 + 3 + 2 + 9 = 5 + 9 + 2 + 7 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= num.length <= 10<sup>5</sup></code></li>
	<li><code>num.length</code> 是 <strong>偶数</strong> 。</li>
	<li><code>num</code> 只包含数字字符和 <code>'?'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论

> **思考**
>
> 双方交替填 `?`，Alice 要使左右半和不同。完整博弈树随问号个数指数增长，但最优策略可归结为问号奇偶与两侧已有数字之差。
>
> 问号总数为奇数时 Alice 先手多填一次，必能使两侧不等。偶数时双方总能把剩余问号对冲到同一侧，Bob 能逼平当且仅当已有和之差恰好等于 $9$ 乘以两侧问号数之差的一半。
>
> 因此扫描左右半的问号个数与数字和，按上述等式判断即可，无需模拟对局。

如果 `'?'` 的个数为奇数，那么 Alice 一定会获胜，因为她可以选择将最后一个 `'?'` 替换为任何一个数字，使得前一半的和与后一半的和不相等。

如果 `'?'` 的个数为偶数，Alice 为了使得前一半的和与后一半的和不相等，那么会选择在当前和较大的一半数字中放置 $9$，在当前和较小的一半数字中放置 $0$，而 Bob 为了使得前后两半的和相等，那么会选择在 Alice 替换数字的另一半放置一个与 Alice 替换数字相同的数字。

因此，最终会使得剩下的所有偶数个 `'?'` 集中在其中一半。假设当前两半的数字差值为 $d$。

我们先考虑，如果剩下两个 `'?'`，差值为 $x$，此时：

- 如果 $x \lt 9$，那么 Alice 必胜，因为 Alice 可以将其中一个 `'?'` 替换为 $9$，使得前一半的和与后一半的和不相等；
- 如果 $x \gt 9$，那么 Alice 必胜，因为 Alice 可以将其中一个 `'?'` 替换为 $0$，使得前一半的和与后一半的和不相等；
- 如果 $x = 9$，那么 Bob 必胜，假设 Alice 替换的数字为 $a$，那么 Bob 可以将另一个 `'?'` 替换为 $9 - a$，使得前后两半的和相等。

因此，如果两半数字差值为 $d= \frac{9 \times \textit{cnt}}{2}$，其中 $\textit{cnt}$ 为剩下的 `'?'` 的个数，那么 Bob 必胜，否则 Alice 必胜。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> Alice wants the two halves unequal. The game tree is exponential in the number of question marks, yet optimal play collapses to parity and the numeric gap.
>
> An odd number of `?` lets Alice fill one extra cell and force inequality. When the count is even the remaining marks can be paired; Bob can equalize iff the current sum difference equals $9$ times half the difference of the two question-mark counts.
>
> Counting `?` and digits on each half decides the winner without simulating moves.

If the number of `'?'` is odd, Alice will definitely win because she can choose to replace the last `'?'` with any digit, making the sum of the first half different from the sum of the second half.

If the number of `'?'` is even, Alice will try to make the sums of the two halves different by placing $9$ in the half with the larger current sum and $0$ in the half with the smaller current sum. Bob, on the other hand, will try to make the sums equal by placing a digit in the other half that matches the digit Alice placed.

As a result, all remaining even-numbered `'?'` will be concentrated in one half. Suppose the current difference between the sums of the two halves is $d$.

Let's consider the case where there are two remaining `'?'` and the difference is $x$:

- If $x \lt 9$, Alice will definitely win because she can replace one of the `'?'` with $9$, making the sums of the two halves different.
- If $x \gt 9$, Alice will definitely win because she can replace one of the `'?'` with $0$, making the sums of the two halves different.
- If $x = 9$, Bob will definitely win. Suppose Alice replaces a digit with $a$, then Bob can replace the other `'?'` with $9 - a$, making the sums of the two halves equal.

Therefore, if the difference between the sums of the two halves is $d = \frac{9 \times \textit{cnt}}{2}$, where $\textit{cnt}$ is the number of remaining `'?'`, Bob will definitely win; otherwise, Alice will definitely win.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含 '?' 字符串 num"]) --> A["分别统计左右半区数字和 s1, s2 与问号数 cnt1, cnt2"]
    A --> B{"总问号数 cnt1 + cnt2 为奇数?"}
    B -->|"是"| C(["Alice 最后填，必胜返回 true"])
    B -->|"否"| D{"(s1 - s2) × 2 ≠ (cnt2 - cnt1) × 9?"}
    D -->|"是"| E(["Bob 无法抵消差值，返回 true"])
    D -->|"否"| Z(["Bob 可逼平，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1927 Sum Game.js](./1927%20Sum%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-game/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
function sumGame(num) {
    const n = num.length;
    let [cnt1, cnt2, s1, s2] = [
        0,
        0,
        0,
        0
    ];
    for(let i = 0; i < n >> 1; ++i){
        if (num[i] === '?') {
            ++cnt1;
        } else {
            s1 += num[i].charCodeAt(0) - '0'.charCodeAt(0);
        }
    }
    for(let i = n >> 1; i < n; ++i){
        if (num[i] === '?') {
            ++cnt2;
        } else {
            s2 += num[i].charCodeAt(0) - '0'.charCodeAt(0);
        }
    }
    return (cnt1 + cnt2) % 2 === 1 || 2 * (s1 - s2) !== 9 * (cnt2 - cnt1);
}
```

### Go

> 源码：[1927 Sum Game.go](./1927%20Sum%20Game.go)

```go
// @desc see:https://leetcode.com/problems/sum-game/description/

func sumGame(num string) bool {
	n := len(num)
	var cnt1, cnt2, s1, s2 int
	for i := 0; i < n/2; i++ {
		if num[i] == '?' {
			cnt1++
		} else {
			s1 += int(num[i] - '0')
		}
	}
	for i := n / 2; i < n; i++ {
		if num[i] == '?' {
			cnt2++
		} else {
			s2 += int(num[i] - '0')
		}
	}
	return (cnt1+cnt2)%2 == 1 || s1-s2 != (cnt2-cnt1)*9/2
}
```

### Rust

> 源码：[1927 Sum Game.rs](./1927%20Sum%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-game/description/

impl Solution {
    fn weight(s: &[u8]) -> u32 {
        let mut sum = 0;
        let mut placeholders = 0;

        for &c in s {
            if c == b'?' {
                placeholders += 1;
            } else {
                sum += u32::from(c - b'0');
            }
        }

        sum * 2 + placeholders * 9
    }

    pub fn sum_game(num: String) -> bool {
        let (left, right) = num.as_bytes().split_at(num.len() / 2);

        Self::weight(left) != Self::weight(right)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1927](https://leetcode.cn/problems/sum-game/description/) · [LeetCode #1927](https://leetcode.com/problems/sum-game/description/)。
