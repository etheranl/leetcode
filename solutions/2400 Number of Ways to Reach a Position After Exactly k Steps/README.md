# [2400. 恰好移动 k 步到达某一位置的方法数目 (Number of Ways to Reach a Position After Exactly k Steps)](https://leetcode.cn/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/) | 源码：[JavaScript](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.js) · [Go](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.go) · [Rust](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.rs)

## 题目描述

<p>给你两个 <strong>正</strong> 整数 <code>startPos</code> 和 <code>endPos</code> 。最初，你站在 <strong>无限</strong> 数轴上位置 <code>startPos</code> 处。在一步移动中，你可以向左或者向右移动一个位置。</p>

<p>给你一个正整数 <code>k</code> ，返回从 <code>startPos</code> 出发、<strong>恰好</strong> 移动 <code>k</code> 步并到达 <code>endPos</code> 的 <strong>不同</strong> 方法数目。由于答案可能会很大，返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>如果所执行移动的顺序不完全相同，则认为两种方法不同。</p>

<p><strong>注意：</strong>数轴包含负整数<strong>。</strong></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>startPos = 1, endPos = 2, k = 3
<strong>输出：</strong>3
<strong>解释：</strong>存在 3 种从 1 到 2 且恰好移动 3 步的方法：
- 1 -&gt; 2 -&gt; 3 -&gt; 2.
- 1 -&gt; 2 -&gt; 1 -&gt; 2.
- 1 -&gt; 0 -&gt; 1 -&gt; 2.
可以证明不存在其他方法，所以返回 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>startPos = 2, endPos = 5, k = 10
<strong>输出：</strong>0
<strong>解释：</strong>不存在从 2 到 5 且恰好移动 10 步的方法。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= startPos, endPos, k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每一步仅能左移或右移一格，若枚举全部长度为 $k$ 的路径，方案数为 $2^k$， $k \le 1000$ 无法接受。按绝对坐标与剩余步数记忆化，坐标落在长度为 $O(k)$ 的区间内，状态量已与 $k^2$ 同阶，但数轴可任意平移，不必保存真实位置。
>
> 注意到方案数只由「当前点到终点的距离」与剩余步数决定：朝终点走一步距离变为 $|i-1|$，反向则变为 $i+1$。因此令 $\textit{dfs}(i,j)$ 表示距离为 $i$、还剩 $j$ 步的方案数并记忆化。若 $i>j$，剩余步数不足以走完这段距离，可直接返回 $0$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示当前位置距离目标位置的距离为 $i$，还剩 $j$ 步，有多少种方法到达目标位置。那么答案就是 $\textit{dfs}(\textit{abs}(\textit{startPos} - \textit{endPos}), k)$。

函数 $\textit{dfs}(i, j)$ 的计算方式如下：

- 如果 $i \gt j$ 或者 $j \lt 0$，说明当前位置距离目标位置的距离大于剩余步数，或者剩余步数为负数，此时无法到达目标位置，返回 $0$；
- 如果 $j = 0$，说明剩余步数为 $0$，此时只有当前位置距离目标位置的距离为 $0$ 时才能到达目标位置，否则无法到达目标位置，返回 $1$ 或者 $0$；
- 否则，当前位置距离目标位置的距离为 $i$，还剩 $j$ 步，那么有两种方法到达目标位置：
    - 向左移动一步，此时当前位置距离目标位置的距离为 $i + 1$，还剩 $j - 1$ 步，方法数为 $\textit{dfs}(i + 1, j - 1)$；
    - 向右移动一步，此时当前位置距离目标位置的距离为 $\textit{abs}(i - 1)$，还剩 $j - 1$ 步，方法数为 $\textit{dfs}(\textit{abs}(i - 1), j - 1)$；
- 最后，返回两种方法的和对 $10^9 + 7$ 取余的结果。

为了避免重复计算，我们使用记忆化搜索，即使用一个二维数组 $f$ 记录函数 $\textit{dfs}(i, j)$ 的结果，当函数 $\textit{dfs}(i, j)$ 被调用时，如果 $f[i][j]$ 不为 $-1$，则直接返回 $f[i][j]$，否则计算 $f[i][j]$ 的值，并返回 $f[i][j]$。

时间复杂度 $O(k^2)$，空间复杂度 $O(k^2)$。其中 $k$ 为题目给定的步数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Each step moves left or right by one. Enumerating all length-$k$ walks costs $2^k$; with $k\le 1000$ that is impossible. Memoizing on absolute position and remaining steps already uses $O(k^2)$ states, but the origin can be shifted, so the true coordinate is unnecessary.
>
> The count depends only on the distance $i$ to the target and the remaining steps $j$: a step toward the target yields $|i-1|$, a step away yields $i+1$. Hence $\textit{dfs}(i,j)$ with memoization. If $i>j$, the remaining steps cannot cover the gap and the state is zero.

We design a function $\textit{dfs}(i, j)$, which represents the number of ways to reach the target position when the current position is $i$ distance from the target position and there are $j$ steps left. The answer is $\textit{dfs}(\textit{abs}(\textit{startPos} - \textit{endPos}), k)$.

The calculation method of the function $\textit{dfs}(i, j)$ is as follows:

- If $i \gt j$ or $j \lt 0$, it means that the current distance from the target position is greater than the remaining steps, or the remaining steps are negative. In this case, it is impossible to reach the target position, so return $0$;
- If $j = 0$, it means that there are no steps left. At this time, only when the current distance from the target position is $0$ can the target position be reached, otherwise it is impossible to reach the target position. Return $1$ or $0$;
- Otherwise, the current distance from the target position is $i$, and there are $j$ steps left. There are two ways to reach the target position:
    - Move one step to the left, the current distance from the target position is $i + 1$, and there are $j - 1$ steps left. The number of methods is $\textit{dfs}(i + 1, j - 1)$;
    - Move one step to the right, the current distance from the target position is $\textit{abs}(i - 1)$, and there are $j - 1$ steps left. The number of methods is $\textit{dfs}(\textit{abs}(i - 1), j - 1)$;
- Finally, return the result of the sum of the two methods modulo $10^9 + 7$.

To avoid repeated calculations, we use memoization search, that is, we use a two-dimensional array $f$ to record the result of the function $\textit{dfs}(i, j)$. When the function $\textit{dfs}(i, j)$ is called, if $f[i][j]$ is not $-1$, return $f[i][j]$ directly, otherwise calculate the value of $f[i][j]$, and return $f[i][j]$.

The time complexity is $O(k^2)$, and the space complexity is $O(k^2)$, where $k$ is the number of steps given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startPos、endPos 与步数 k"]) --> A["定义状态 dfs(i, j)：距终点距离 i、剩余 j 步"]
    A --> B{"i 大于 j 或 j 小于 0?"}
    B -->|"是"| C(["无法到达，返回 0"])
    B -->|"否"| D{"剩余步数 j == 0?"}
    D -->|"是"| E(["若 i == 0 返回 1，否则返回 0"])
    D -->|"否"| F["查缓存 f[i][j]，未命中则算 dfs(abs(i-1), j-1) + dfs(i+1, j-1) 取模"]
    F --> Z(["返回入口 dfs(abs(startPos - endPos), k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2400 Number of Ways to Reach a Position After Exactly k Steps.js](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/
 */

/**
 * @param {number} startPos
 * @param {number} endPos
 * @param {number} k
 * @return {number}
 */
function numberOfWays(startPos, endPos, k) {
    const mod = 10 ** 9 + 7;
    const f = new Array(k + 1).fill(0).map(()=>new Array(k + 1).fill(-1));
    const dfs = (i, j)=>{
        if (i > j || j < 0) {
            return 0;
        }
        if (j === 0) {
            return i === 0 ? 1 : 0;
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        f[i][j] = dfs(i + 1, j - 1) + dfs(Math.abs(i - 1), j - 1);
        f[i][j] %= mod;
        return f[i][j];
    };
    return dfs(Math.abs(startPos - endPos), k);
}
```

### Go

> 源码：[2400 Number of Ways to Reach a Position After Exactly k Steps.go](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/

func numberOfWays(startPos int, endPos int, k int) int {
	const mod = 1e9 + 7
	f := make([][]int, k+1)
	for i := range f {
		f[i] = make([]int, k+1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i > j || j < 0 {
			return 0
		}
		if j == 0 {
			if i == 0 {
				return 1
			}
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		f[i][j] = (dfs(i+1, j-1) + dfs(abs(i-1), j-1)) % mod
		return f[i][j]
	}
	return dfs(abs(startPos-endPos), k)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2400 Number of Ways to Reach a Position After Exactly k Steps.rs](./2400%20Number%20of%20Ways%20to%20Reach%20a%20Position%20After%20Exactly%20k%20Steps.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/

use std::cmp::Ordering;

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u32) -> u64 {
        let mut result = 1;

        loop {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;
            }

            exponent >>= 1;

            if exponent == 0 {
                break;
            }

            base = (base * base) % Self::MODULUS;
        }

        result
    }

    fn mod_inverse(x: u64) -> u64 {
        Self::exp_mod(x, Self::MODULUS as u32 - 2)
    }

    pub fn number_of_ways(start_pos: i32, end_pos: i32, k: i32) -> i32 {
        let k = k.cast_unsigned();
        let distance = start_pos.abs_diff(end_pos);

        match k.cmp(&distance) {
            Ordering::Less => 0,
            Ordering::Equal => 1,
            Ordering::Greater => {
                let k_plus_distance = k + distance;

                if k_plus_distance.is_multiple_of(2) {
                    let t = k_plus_distance / 2;
                    let mut factorial = 1;

                    let factorials = (1..=u64::from(k))
                        .map(|i| {
                            let result = factorial as u32;

                            factorial = (factorial * i) % Self::MODULUS;

                            result
                        })
                        .collect::<Box<_>>();

                    (factorial
                        * Self::mod_inverse(
                            u64::from(factorials[t as usize]) * u64::from(factorials[(k - t) as usize]) % Self::MODULUS,
                        )
                        % Self::MODULUS) as _
                } else {
                    0
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2400](https://leetcode.cn/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/) · [LeetCode #2400](https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/description/)。
