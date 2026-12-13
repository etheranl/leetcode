# [507. 完美数 (Perfect Number)](https://leetcode.cn/problems/perfect-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/perfect-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/perfect-number/description/) | 源码：[JavaScript](./507%20Perfect%20Number.js) · [Go](./507%20Perfect%20Number.go) · [Rust](./507%20Perfect%20Number.rs)

## 题目描述

<p>对于一个&nbsp;<strong>正整数</strong>，如果它和除了它自身以外的所有 <strong>正因子</strong> 之和相等，我们称它为 <strong>「完美数」</strong>。</p>

<p>给定一个&nbsp;<strong>整数&nbsp;</strong><code>n</code>，&nbsp;如果是完美数，返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 28
<strong>输出：</strong>true
<strong>解释：</strong>28 = 1 + 2 + 4 + 7 + 14
1, 2, 4, 7, 和 14 是 28 的所有正因子。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 7
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 完美数要求真因子之和等于自身。枚举 $1$ 到 $\textit{num}-1$ 的因子在 $\textit{num} \le 10^8$ 时过慢。
>
> 因子成对出现：若 $i$ 整除 $\textit{num}$，则 $\textit{num}/i$ 也是因子，枚举上界可收到 $\sqrt{\textit{num}}$。 $1$ 的真因子之和为 $0$，需单独排除。累加全部真因子后与 $\textit{num}$ 比较即可。

我们首先判断 $\textit{num}$ 是否为 1，如果为 1，则 $\textit{num}$ 不是完美数，返回 $\textit{false}$。

然后，我们从 2 开始枚举 $\textit{num}$ 的所有正因子，如果 $\textit{num}$ 能被 $\textit{num}$ 的某个正因子 $i$ 整除，那么我们将 $i$ 加入到答案 $s$ 中。如果 $\textit{num}$ 除以 $i$ 得到的商不等于 $i$，我们也将 $\textit{num}$ 除以 $i$ 得到的商加入到答案 $s$ 中。

最后，我们判断 $s$ 是否等于 $\textit{num}$ 即可。

时间复杂度 $O(\sqrt{n})$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A perfect number equals the sum of its proper divisors. Scanning $1$ through $\textit{num}-1$ is too slow for $\textit{num} \le 10^8$.
>
> Divisors come in pairs: if $i$ divides $\textit{num}$, so does $\textit{num}/i$, so the loop can stop at $\sqrt{\textit{num}}$. The number $1$ has proper-divisor sum $0$ and is excluded. Compare the accumulated sum with $\textit{num}$.

First, we check if $\textit{num}$ is 1. If it is, then $\textit{num}$ is not a perfect number, and we return $\textit{false}$.

Next, we enumerate all positive divisors of $\textit{num}$ starting from 2. If $\textit{num}$ is divisible by a positive divisor $i$, we add $i$ to the sum $s$. If the quotient of $\textit{num}$ divided by $i$ is not equal to $i$, we also add the quotient to the sum $s$.

Finally, we check if $s$ is equal to $\textit{num}$.

The time complexity is $O(\sqrt{n})$, and the space complexity is $O(1)$, where $n$ is the value of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 num"]) --> A{"num == 1?"}
    A -->|"是"| Z(["返回 false"])
    A -->|"否"| B["初始化真因子和 sum = 1, 枚举 d = 2 到 sqrt(num)"]
    B --> C{"num % d == 0?"}
    C -->|"是"| D["累加 d, 若 d*d ≠ num 则再累加 num / d"]
    C -->|"否"| B
    D --> B
    B --> E(["比较 sum == num 并返回布尔结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[507 Perfect Number.js](./507%20Perfect%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/perfect-number/description/
 */

/**
 * @param {number} num
 * @return {boolean}
 */
var checkPerfectNumber = function (num) {
  if (num === 1) return false;
  let sum = 1;
  for (let d = 2; d * d <= num; d++) {
    if (num % d !== 0) continue;
    sum += d;
    if (d * d !== num) sum += num / d;
  }
  return sum === num;
};
```

### Go

> 源码：[507 Perfect Number.go](./507%20Perfect%20Number.go)

```go
// @desc see:https://leetcode.com/problems/perfect-number/description/

func checkPerfectNumber(num int) bool {
	if num == 1 {
		return false
	}
	s := 1
	for i := 2; i <= num/i; i++ {
		if num%i == 0 {
			s += i
			if j := num / i; i != j {
				s += j
			}
		}
	}
	return s == num
}
```

### Rust

> 源码：[507 Perfect Number.rs](./507%20Perfect%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/perfect-number/description/

impl Solution {
    pub fn check_perfect_number(num: i32) -> bool {
        matches!(num, 6 | 28 | 496 | 8128 | 33_550_336)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #507](https://leetcode.cn/problems/perfect-number/description/) · [LeetCode #507](https://leetcode.com/problems/perfect-number/description/)。
