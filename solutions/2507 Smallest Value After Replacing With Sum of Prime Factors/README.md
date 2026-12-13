# [2507. 使用质因数之和替换后可以取到的最小值 (Smallest Value After Replacing With Sum of Prime Factors)](https://leetcode.cn/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`素性测试`、`筛法`、`模拟`、`素数筛法`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/) | 源码：[JavaScript](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.js) · [Go](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.go) · [Rust](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> 。</p>

<p>请你将 <code>n</code> 的值替换为 <code>n</code> 的 <strong>质因数</strong> 之和，重复这一过程。</p>

<ul>
	<li>注意，如果 <code>n</code> 能够被某个质因数多次整除，则在求和时，应当包含这个质因数同样次数。</li>
</ul>

<p>返回<em> </em><code>n</code><em> </em>可以取到的最小值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 15
<strong>输出：</strong>5
<strong>解释：</strong>最开始，n = 15 。
15 = 3 * 5 ，所以 n 替换为 3 + 5 = 8 。
8 = 2 * 2 * 2 ，所以 n 替换为 2 + 2 + 2 = 6 。
6 = 2 * 3 ，所以 n 替换为 2 + 3 = 5 。
5 是 n 可以取到的最小值。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 3
<strong>输出：</strong>3
<strong>解释：</strong>最开始，n = 3 。
3 是 n 可以取到的最小值。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力模拟

> **思考**
>
> 每次把 $n$ 替换为其全部质因数之和，直至不再变化。 $n\le 10^5$，直接模拟即可；质因数之和在 $n$ 合数时严格变小，素数时等于自身，故过程必然终止。
>
> 对当前值做试除分解并累加因子，若和等于原值则已到达不动点，否则继续。单次分解 $O(\sqrt{n})$，迭代次数很少。

根据题意，我们可以得到一个质因数分解的过程，即将一个数不断地分解为质因数，分解不能分解。过程中将每次分解的质因数相加，递归或者迭代地进行即可。

时间复杂度 $O(\sqrt{n})$。

## Solution Explanation (English)

### Solution 1: Brute Force Simulation

> **Thinking**
>
> Replace $n$ by the sum of its prime factors until the value stops changing. Direct simulation is fine for $n\le 10^5$: the sum is strictly smaller on composites and equals $n$ on primes, so the process terminates.
>
> Trial-divide the current value and add the factors. If the sum equals the original, the fixed point is reached; otherwise continue. Each factorization is $O(\sqrt{n})$ and few iterations occur.

According to the problem statement, we can perform a process of prime factorization, i.e., continuously decompose a number into its prime factors until it can no longer be decomposed. During the process, add the prime factors each time they are decomposed, and perform this recursively or iteratively.

The time complexity is $O(\sqrt{n})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["对当前 n 进行试除分解质因数并累加和 next"]
    A --> B{"next 是否等于 n?"}
    B -->|"是"| Z(["到达不动点，返回 n"])
    B -->|"否"| C["更新 n = next"]
    C --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2507 Smallest Value After Replacing With Sum of Prime Factors.js](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var smallestValue = function(n) {
  while (true) {
    const next = sumPrimeFactors(n);
    if (next === n) return n;
    n = next;
  }

  function sumPrimeFactors(num) {
    let sum = 0;
    for (let i = 2; i * i <= num; i++) {
      while (num % i === 0) {
        sum += i;
        num /= i;
      }
    }
    if (num > 1) sum += num;
    return sum;
  }
};
```

### Go

> 源码：[2507 Smallest Value After Replacing With Sum of Prime Factors.go](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.go)

```go
// @desc see:https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/

func smallestValue(n int) int {
	for {
		t, s := n, 0
		for i := 2; i <= n/i; i++ {
			for n%i == 0 {
				s += i
				n /= i
			}
		}
		if n > 1 {
			s += n
		}
		if s == t {
			return s
		}
		n = s
	}
}
```

### Rust

> 源码：[2507 Smallest Value After Replacing With Sum of Prime Factors.rs](./2507%20Smallest%20Value%20After%20Replacing%20With%20Sum%20of%20Prime%20Factors.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/

impl Solution {
    pub fn smallest_value(n: i32) -> i32 {
        let mut n = n.cast_unsigned();

        if n > 5 {
            loop {
                let mut x = n;
                let mut sum = 0;
                let mut factor = 2;
                let mut factor_squared = factor * factor;

                loop {
                    if x.is_multiple_of(factor) {
                        x /= factor;
                        sum += factor;
                    } else {
                        factor += 1;
                        factor_squared = factor * factor;
                    }

                    if factor_squared >= x {
                        break;
                    }
                }

                sum += if factor_squared == x { factor * 2 } else { x };

                if sum == n {
                    break;
                }

                n = sum;
            }
        }

        n.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2507](https://leetcode.cn/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/) · [LeetCode #2507](https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/description/)。
