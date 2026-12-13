# [479. 最大回文数乘积 (Largest Palindrome Product)](https://leetcode.cn/problems/largest-palindrome-product/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-palindrome-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-palindrome-product/description/) | 源码：[JavaScript](./479%20Largest%20Palindrome%20Product.js) · [Go](./479%20Largest%20Palindrome%20Product.go) · [Rust](./479%20Largest%20Palindrome%20Product.rs)

## 题目描述

<p>给定一个整数 n ，返回 <em>可表示为两个 <code>n</code>&nbsp;位整数乘积的 <strong>最大回文整数</strong></em> 。因为答案可能非常大，所以返回它对 <code>1337</code> <strong>取余</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>987
<strong>解释：</strong>99 x 91 = 9009, 9009 % 1337 = 987
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>9
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 8</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 求两个 $n$ 位整数乘积中最大的回文，再模 $1337$。 $n\le 8$，枚举所有乘积再判回文过大。
>
> 从大到小枚举回文的前半 $a$，镜像得到回文 $x$，再检查是否存在 $n$ 位因子 $t$（从 $10^n-1$ 向下， $t^2\ge x$）。第一个成功的 $x$ 即为最大。
>
> 先构造回文再试因子，比枚举乘积更早遇到最大值。 $n=1$ 的哨兵返回 $9$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The largest palindrome that is a product of two $n$-digit integers, modulo $1337$. $n\le 8$, so listing every product is heavy.
>
> Enumerate the first half $a$ downward, mirror it to a palindrome $x$, and test for an $n$-digit factor $t$ (from $10^n-1$ down while $t^2\ge x$). The first hit is the maximum.
>
> Building palindromes first meets the largest candidates sooner than enumerating products. $n=1$ falls through to $9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 n"]) --> A{"n 是否等于 1?"}
    A -->|"是"| Z(["直接返回 9"])
    A -->|"否"| B["从大到小枚举回文前半部分 upper"]
    B --> C["镜像拼接生成 2n 位回文数并检验是否存在两个 n 位因子"]
    C --> D{"找到合法 n 位整数因子?"}
    D -->|"是"| E(["返回该回文数模 1337"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[479 Largest Palindrome Product.js](./479%20Largest%20Palindrome%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-palindrome-product/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var largestPalindrome = function (n) {
  if (n === 1) return 9;
  const base = 10 ** n;
  for (let z = 2; z < base; z++) {
    const upper = base - z;
    const lower = Number(String(upper).split('').reverse().join(''));
    const disc = z * z - 4 * lower;
    if (disc < 0) continue;
    const root = Math.round(Math.sqrt(disc));
    if (root * root === disc) return ((upper % 1337) * (base % 1337) + lower) % 1337;
  }
  return -1;
};
```

### Go

> 源码：[479 Largest Palindrome Product.go](./479%20Largest%20Palindrome%20Product.go)

```go
// @desc see:https://leetcode.com/problems/largest-palindrome-product/description/

func largestPalindrome(n int) int {
	mx := int(math.Pow10(n)) - 1
	for a := mx; a > mx/10; a-- {
		x := a
		for b := a; b != 0; b /= 10 {
			x = x*10 + b%10
		}
		for t := mx; t*t >= x; t-- {
			if x%t == 0 {
				return x % 1337
			}
		}
	}
	return 9
}
```

### Rust

> 源码：[479 Largest Palindrome Product.rs](./479%20Largest%20Palindrome%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-palindrome-product/description/

impl Solution {
    fn reverse(mut n: u64) -> u64 {
        let mut result = 0;

        loop {
            result += n % 10;
            n /= 10;

            if n == 0 {
                break;
            }

            result *= 10;
        }

        result
    }

    pub fn largest_palindrome(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let pow_10_n = u64::pow(10, n);

        for base in (u64::pow(10, n - 1)..pow_10_n).rev() {
            let num = base * pow_10_n + Self::reverse(base);
            let mut x = (num + (pow_10_n - 2)) / (pow_10_n - 1);

            loop {
                let y = num / x;

                if y < x {
                    break;
                }

                if num.is_multiple_of(x) {
                    return (num % 1337) as _;
                }

                x += 1;
            }
        }

        9
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #479](https://leetcode.cn/problems/largest-palindrome-product/description/) · [LeetCode #479](https://leetcode.com/problems/largest-palindrome-product/description/)。
