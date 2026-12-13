# [1864. 构成交替字符串需要的最小交换次数 (Minimum Number of Swaps to Make the Binary String Alternating)](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/) | 源码：[JavaScript](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.js) · [Go](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.go) · [Rust](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.rs)

## 题目描述

<p>给你一个二进制字符串 <code>s</code> ，现需要将其转化为一个 <strong>交替字符串</strong> 。请你计算并返回转化所需的 <strong>最小</strong> 字符交换次数，如果无法完成转化，返回<em> </em><code>-1</code><em> </em>。</p>

<p><strong>交替字符串</strong> 是指：相邻字符之间不存在相等情况的字符串。例如，字符串 <code>"010"</code> 和 <code>"1010"</code> 属于交替字符串，但 <code>"0100"</code> 不是。</p>

<p>任意两个字符都可以进行交换，<strong>不必相邻</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "111000"
<strong>输出：</strong>1
<strong>解释：</strong>交换位置 1 和 4："1<em><strong>1</strong></em>10<em><strong>0</strong></em>0" -> "1<em><strong>0</strong></em>10<em><strong>1</strong></em>0" ，字符串变为交替字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "010"
<strong>输出：</strong>0
<strong>解释：</strong>字符串已经是交替字符串了，不需要交换。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "1110"
<strong>输出：</strong>-1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 1000</code></li>
	<li><code>s[i]</code> 的值为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 用交换把二进制串变成 $0101\ldots$ 或 $1010\ldots$。两种目标的 $0/1$ 个数必须与原串匹配，否则无解。
>
> 先比较 $n_0$ 与 $n_1$：相差超过 $1$ 则返回 $-1$；相等则两种开头都试；否则只能以较多的字符开头。错位个数除以 $2$ 即交换次数，因为一次交换修正两个错位。

我们先统计字符串 $s$ 中字符 $0$ 和字符 $1$ 的个数，分别记为 $n_0$ 和 $n_1$。

如果 $n_0$ 和 $n_1$ 的绝对值大于 $1$，那么无法构成交替字符串，返回 $-1$。

如果 $n_0$ 和 $n_1$ 相等，那么我们可以分别计算将字符串转化为以 $0$ 开头和以 $1$ 开头的交替字符串所需要的交换次数，取最小值。

如果 $n_0$ 和 $n_1$ 不相等，那么我们只需要计算将字符串转化为以字符个数较多的字符开头的交替字符串所需要的交换次数。

问题转换为：计算字符串 $s$ 转化为以字符 $c$ 开头的交替字符串所需要的交换次数。

我们定义一个函数 $\textit{calc}(c)$，表示将字符串 $s$ 转化为以字符 $c$ 开头的交替字符串所需要的交换次数。我们遍历字符串 $s$，对于每个位置 $i$，如果 $i$ 与 $c$ 的奇偶性不同，那么我们需要交换这个位置的字符，计数器 $+1$。由于每次交换都会使两个位置的字符变得相同，因此最终的交换次数为计数器的一半。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We may swap bits to reach $0101\ldots$ or $1010\ldots$. The two targets demand different $0/1$ counts, so a mismatch of more than one is impossible.
>
> Compare $n_0$ and $n_1$: if they differ by more than $1$, return $-1$; if equal, try both starting bits; otherwise start with the majority bit. Each swap fixes two mismatches, so the answer is half the number of wrong positions.

First, we count the number of characters $0$ and $1$ in the string $s$, denoted as $n_0$ and $n_1$ respectively.

If the absolute difference between $n_0$ and $n_1$ is greater than $1$, it is impossible to form an alternating string, so we return $-1$.

If $n_0$ and $n_1$ are equal, we can calculate the number of swaps needed to convert the string into an alternating string starting with $0$ and starting with $1$, and take the minimum value.

If $n_0$ and $n_1$ are not equal, we only need to calculate the number of swaps needed to convert the string into an alternating string starting with the character that appears more frequently.

The problem is reduced to calculating the number of swaps needed to convert the string $s$ into an alternating string starting with character $c$.

We define a function $\textit{calc}(c)$, which represents the number of swaps needed to convert the string $s$ into an alternating string starting with character $c$. We traverse the string $s$, and for each position $i$, if the parity of $i$ is different from $c$, we need to swap the character at this position, incrementing the counter by $1$. Since each swap makes two positions have the same character, the final number of swaps is half of the counter.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["统计字符串 s 中 '0' 与 '1' 个数 n0, n1"]) --> A{"|n0 - n1| 大于 1?"}
    A -->|"是"| B(["无法交替, 返回 -1"])
    A -->|"否"| C{"n0 与 n1 相等?"}
    C -->|"是"| D["取 0101 与 1010 两种目标错位数的一半较小值"]
    C -->|"否"| E["以数量较多字符开头计算错位数的一半"]
    D --> Z(["返回最少交换次数"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1864 Minimum Number of Swaps to Make the Binary String Alternating.js](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minSwaps = function (s) {
    const n0 = (s.match(/0/g) || []).length;
    const n1 = s.length - n0;
    if (Math.abs(n0 - n1) > 1) {
        return -1;
    }
    const calc = c => {
        let cnt = 0;
        for (let i = 0; i < s.length; i++) {
            const x = +s[i];
            if (((i & 1) ^ c) !== x) {
                cnt++;
            }
        }
        return Math.floor(cnt / 2);
    };
    if (n0 === n1) {
        return Math.min(calc(0), calc(1));
    }
    return calc(n0 > n1 ? 0 : 1);
};
```

### Go

> 源码：[1864 Minimum Number of Swaps to Make the Binary String Alternating.go](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/

func minSwaps(s string) int {
	n0 := strings.Count(s, "0")
	n1 := len(s) - n0
	if abs(n0-n1) > 1 {
		return -1
	}
	calc := func(c int) int {
		cnt := 0
		for i, ch := range s {
			x := int(ch - '0')
			if i&1^c != x {
				cnt++
			}
		}
		return cnt / 2
	}
	if n0 == n1 {
		return min(calc(0), calc(1))
	}
	if n0 > n1 {
		return calc(0)
	}
	return calc(1)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1864 Minimum Number of Swaps to Make the Binary String Alternating.rs](./1864%20Minimum%20Number%20of%20Swaps%20to%20Make%20the%20Binary%20String%20Alternating.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/

impl Solution {
    fn fold_count(count: u16, c: u8) -> u16 {
        count + u16::from(c) - u16::from(b'0')
    }

    pub fn min_swaps(s: String) -> i32 {
        let n = s.len() as u16;
        let ones = s.bytes().fold(0, Self::fold_count);
        let zeros = n - ones;
        let diff_plus_1 = (ones + 1).wrapping_sub(zeros);

        if diff_plus_1 < 3 {
            let even_ones = s.bytes().step_by(2).fold(0, Self::fold_count);

            i32::from(match diff_plus_1 {
                0 => even_ones,
                1 => even_ones.min(n.div_ceil(2) - even_ones),
                _ => n.div_ceil(2) - even_ones,
            })
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1864](https://leetcode.cn/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/) · [LeetCode #1864](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/description/)。
