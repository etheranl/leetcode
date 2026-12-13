# [2139. 得到目标值的最少行动次数 (Minimum Moves to Reach Target Score)](https://leetcode.cn/problems/minimum-moves-to-reach-target-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-reach-target-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/) | 源码：[JavaScript](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.js) · [Go](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.go) · [Rust](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.rs)

## 题目描述

<p>你正在玩一个整数游戏。从整数 <code>1</code> 开始，期望得到整数 <code>target</code> 。</p>

<p>在一次行动中，你可以做下述两种操作之一：</p>

<ul>
	<li><strong>递增</strong>，将当前整数的值加 1（即， <code>x = x + 1</code>）。</li>
	<li><strong>加倍</strong>，使当前整数的值翻倍（即，<code>x = 2 * x</code>）。</li>
</ul>

<p>在整个游戏过程中，你可以使用 <strong>递增</strong> 操作 <strong>任意</strong> 次数。但是只能使用 <strong>加倍</strong> 操作 <strong>至多</strong> <code>maxDoubles</code> 次。</p>

<p>给你两个整数 <code>target</code> 和 <code>maxDoubles</code> ，返回从 1 开始得到<em> </em><code>target</code><em> </em>需要的最少行动次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>target = 5, maxDoubles = 0
<strong>输出：</strong>4
<strong>解释：</strong>一直递增 1 直到得到 target 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>target = 19, maxDoubles = 2
<strong>输出：</strong>7
<strong>解释：</strong>最初，x = 1 。
递增 3 次，x = 4 。
加倍 1 次，x = 8 。
递增 1 次，x = 9 。
加倍 1 次，x = 18 。
递增 1 次，x = 19 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>target = 10, maxDoubles = 4
<strong>输出：</strong>4
<strong>解释：</strong>
最初，x = 1 。 
递增 1 次，x = 2 。 
加倍 1 次，x = 4 。 
递增 1 次，x = 5 。 
加倍 1 次，x = 10 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= target &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= maxDoubles &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：倒推 + 贪心

> **思考**
>
> 从 $1$ 加到 $\textit{target}$，加倍次数至多为 $\textit{maxDoubles}$。正向搜索加与乘的交错顺序分支很多。倒着看：偶数且仍有加倍次数时应优先折半，否则只能减一，因为加倍对应倒推时的除二，应尽量用在较大的偶数上。
>
> $\textit{target}$ 很大而加倍次数很少，倒推步数约为 $O(\min(\log \textit{target},\textit{maxDoubles}))$。无加倍次数时答案就是 $\textit{target}-1$。
>
> 递归处理：偶数且 $\textit{maxDoubles}>0$ 则除二并消耗一次加倍，否则减一。

我们不妨从最终的状态开始倒推，假设最终的状态为 $\textit{target}$，那么我们可以得到 $\textit{target}$ 的前一个状态为 $\textit{target} - 1$ 或者 $\textit{target} / 2$，这取决于 $\textit{target}$ 的奇偶性以及 $\textit{maxDoubles}$ 的值。

如果 $\textit{target}=1$，那么不需要任何操作，直接返回 $0$ 即可。

如果 $\textit{maxDoubles}=0$，那么我们只能使用递增操作，因此我们需要 $\textit{target}-1$ 次操作。

如果 $\textit{target}$ 是偶数且 $\textit{maxDoubles}>0$，那么我们可以使用加倍操作，因此我们需要 $1$ 次操作，然后递归求解 $\textit{target}/2$ 和 $\textit{maxDoubles}-1$。

如果 $\textit{target}$ 是奇数，那么我们只能使用递增操作，因此我们需要 $1$ 次操作，然后递归求解 $\textit{target}-1$ 和 $\textit{maxDoubles}$。

时间复杂度 $O(\min(\log \textit{target}, \textit{maxDoubles}))$，空间复杂度 $O(\min(\log \textit{target}, \textit{maxDoubles}))$。

我们也可以将上述过程改为迭代的方式，这样可以避免递归的空间开销。

## Solution Explanation (English)

### Solution 1: Backtracking + Greedy

> **Thinking**
>
> We start at $1$ and may increment or double, with at most $\textit{maxDoubles}$ doubles. Forward search interleaves the two moves. Backward, an even target with doubles left should be halved; otherwise we subtract one, because doubling is most valuable on large even values.
>
> $\textit{target}$ can be huge while the double budget is small, so the backward path is $O(\min(\log \textit{target},\textit{maxDoubles}))$. With no doubles the answer is $\textit{target}-1$.
>
> Recurse: divide by two when even and doubles remain, otherwise subtract one.

Let's start by backtracking from the final state. Assuming the final state is $\textit{target}$, we can get the previous state of $\textit{target}$ as $\textit{target} - 1$ or $\textit{target} / 2$, depending on the parity of $\textit{target}$ and the value of $\textit{maxDoubles}$.

If $\textit{target}=1$, no operation is needed, and we can return $0$ directly.

If $\textit{maxDoubles}=0$, we can only use the increment operation, so we need $\textit{target}-1$ operations.

If $\textit{target}$ is even and $\textit{maxDoubles}>0$, we can use the doubling operation, so we need $1$ operation, and then recursively solve $\textit{target}/2$ and $\textit{maxDoubles}-1$.

If $\textit{target}$ is odd, we can only use the increment operation, so we need $1$ operation, and then recursively solve $\textit{target}-1$ and $\textit{maxDoubles}$.

The time complexity is $O(\min(\log \textit{target}, \textit{maxDoubles}))$, and the space complexity is $O(\min(\log \textit{target}, \textit{maxDoubles}))$.

We can also change the above process to an iterative way to avoid the space overhead of recursion.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 target 与 maxDoubles, 置步数 moves = 0"]) --> A{"target 等于 1?"}
    A -->|"是"| Z(["返回最少行动次数 moves"])
    A -->|"否"| B{"maxDoubles 等于 0?"}
    B -->|"是"| Z1(["无法加倍, 直接返回 moves + target - 1"])
    B -->|"否"| C{"target 为偶数?"}
    C -->|"是"| D["倒推折半: target /= 2, maxDoubles--, moves++"]
    C -->|"否"| E["倒推减一: target--, moves++"]
    D --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2139 Minimum Moves to Reach Target Score.js](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/
 */

/**
 * @param {number} target
 * @param {number} maxDoubles
 * @return {number}
 */
function minMoves(target, maxDoubles) {
    if (target === 1) {
        return 0;
    }
    if (maxDoubles === 0) {
        return target - 1;
    }
    if (target % 2 === 0 && maxDoubles) {
        return 1 + minMoves(target >> 1, maxDoubles - 1);
    }
    return 1 + minMoves(target - 1, maxDoubles);
}
```

### Go

> 源码：[2139 Minimum Moves to Reach Target Score.go](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/

func minMoves(target int, maxDoubles int) int {
	if target == 1 {
		return 0
	}
	if maxDoubles == 0 {
		return target - 1
	}
	if target%2 == 0 && maxDoubles > 0 {
		return 1 + minMoves(target>>1, maxDoubles-1)
	}
	return 1 + minMoves(target-1, maxDoubles)
}
```

### Rust

> 源码：[2139 Minimum Moves to Reach Target Score.rs](./2139%20Minimum%20Moves%20to%20Reach%20Target%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/

impl Solution {
    pub fn min_moves(target: i32, max_doubles: i32) -> i32 {
        let mut target = target.cast_unsigned();
        let mut max_doubles = max_doubles.cast_unsigned();
        let mut result = 0;

        if target > 1 {
            loop {
                if max_doubles == 0 {
                    result += target - 1;

                    break;
                }

                result += (target & 1) + 1;
                target >>= 1;

                if target > 1 {
                    max_doubles -= 1;
                } else {
                    break;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2139](https://leetcode.cn/problems/minimum-moves-to-reach-target-score/description/) · [LeetCode #2139](https://leetcode.com/problems/minimum-moves-to-reach-target-score/description/)。
