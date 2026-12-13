# [4000. 给定数位和的最大整数 (Largest Integer With Given Digit Sum)](https://leetcode.cn/problems/largest-integer-with-given-digit-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-integer-with-given-digit-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/) | 源码：[JavaScript](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.js) · [Go](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.go) · [Rust](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.rs)

## 题目描述

<p>给你两个非负整数 <code>n</code> 和 <code>s</code>。</p>

<p>返回满足下述条件的&nbsp;<strong>最大</strong>&nbsp;整数：</p>

<ul>
	<li>最多有 <code>n</code> 位数字。</li>
	<li>其各位数字之和等于 <code>s</code>&nbsp;。</li>
</ul>

<p>如果不存在这样的整数，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, s = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">90</span></p>

<p><strong>解释：</strong></p>

<p>最多由 2 位数字组成且各位数字之和为 9 的最大整数是 90。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, s = 19</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在最多由 2 位数字组成且各位数字之和为 19 的整数，因此答案为 <code>-1</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 5, s = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>唯一一个各位数字之和为 0 的非负整数是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5</code></li>
	<li><code>0 &lt;= s &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 要得到 $n$ 位且数位和为 $s$ 的整数，若枚举所有满足和约束的数再取最大，在 $n\le 5$ 时也能算完，只是完全没有必要。
>
> 数位和固定时，整数的大小由高位决定：高位每增大 $1$，对数值的贡献都大于任何低位调整。因此从高位到低位依次放入当前还能使用的最大数字 $\min(s,9)$，把余量留给更低的数位。
>
> 若 $n\times 9<s$，则即使每一位都取 $9$ 仍凑不足 $s$，直接返回 $-1$。

若 $n \times 9 < s$，即使每一位都取 $9$ 也无法凑出数位和 $s$，返回 $-1$。

否则，为使整数尽可能大，应优先让高位取尽可能大的数字。从高位到低位共构造 $n$ 位：每一位取 $\min(s, 9)$，并令 $s$ 减去该值。最终得到的整数即为答案（若 $s = 0$，结果为 $0$）。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Forming an $n$-digit integer with digit sum $s$ by enumerating every feasible number is possible for $n\le 5$, yet unnecessary.
>
> With a fixed digit sum, magnitude is decided by the higher places: increasing a high digit outweighs any rearrangement of the lower ones. We therefore fill from high to low with $\min(s,9)$ and leave the remainder for later digits.
>
> If $n\times 9<s$, even a string of nines cannot meet the sum, so the answer is $-1$.

If $n \times 9 < s$, even filling every digit with $9$ cannot reach digit sum $s$, so return $-1$.

Otherwise, to maximize the integer, assign as large a digit as possible to higher places. Construct $n$ digits from high to low: each digit takes $\min(s, 9)$, then subtract that value from $s$. The resulting integer is the answer (if $s = 0$, the result is $0$).

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 n 与数位和 s"]) --> A{"n × 9 小于 s?"}
    A -->|"是"| B(["无解, 直接返回 -1"])
    A -->|"否"| C["初始化 ans = 0, 从高位到低位枚举 i"]
    C --> D{"已填满 n 位?"}
    D -->|"否"| E["取 x = min(s, 9), 更新 ans × 10 + x 与 s - x"]
    E --> D
    D -->|"是"| Z(["返回最大整数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4000 Largest Integer With Given Digit Sum.js](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/
 */

/**
 * @param {number} n
 * @param {number} s
 * @return {number}
 */
function largestInteger(n, s) {
    if (n * 9 < s) {
        return -1;
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const x = Math.min(s, 9);
        ans = ans * 10 + x;
        s -= x;
    }
    return ans;
}
```

### Go

> 源码：[4000 Largest Integer With Given Digit Sum.go](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/

func largestInteger(n int, s int) (ans int) {
	if n*9 < s {
		return -1
	}
	for i := 0; i < n; i++ {
		x := min(s, 9)
		ans = ans*10 + x
		s -= x
	}
	return
}
```

### Rust

> 源码：[4000 Largest Integer With Given Digit Sum.rs](./4000%20Largest%20Integer%20With%20Given%20Digit%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/

impl Solution {
    pub fn largest_integer(n: i32, s: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut s = s.cast_unsigned();

        if 9 * n < s {
            -1
        } else {
            let nines = s / 9;
            let mut result = u32::pow(10, nines) - 1;

            s %= 9;
            n -= nines;

            if s != 0 {
                result = result * 10 + s;
                n -= 1;
            }

            (result * u32::pow(10, n)).cast_signed()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4000](https://leetcode.cn/problems/largest-integer-with-given-digit-sum/description/) · [LeetCode #4000](https://leetcode.com/problems/largest-integer-with-given-digit-sum/description/)。
