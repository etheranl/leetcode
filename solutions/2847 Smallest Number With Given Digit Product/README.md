# [2847. 给定数字乘积的最小数字 (Smallest Number With Given Digit Product) 🔒](https://leetcode.cn/problems/smallest-number-with-given-digit-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-number-with-given-digit-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-number-with-given-digit-product/description/) | 源码：[JavaScript](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.js) · [Go](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.go) · [Rust](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.rs)

## 题目描述

<p>给定一个 <strong>正</strong> 整数 <code>n</code>。</p>

<p>返回一个字符串，表示使其各位数字的乘积等于 <code>n</code>&nbsp;的 <strong>最小正整数</strong>，如果不存在这样的数字，则返回 <code>"-1"</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：</strong>n = 105
<b>输出：</b>"357"
<b>解释：</b>3 * 5 * 7 = 105。可以证明，357 是各位数字的乘积等于 105 的最小数字。因此答案为 "357"。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 7
<b>输出：</b>"7"
<b>解释：</b>由于 7 只有一位数字，其各位数字的乘积为 7。由于数字 1 到 6 的乘积分别为 1 到 6，所以答案为 "7"。可以证明 7 是乘积等于 7 的最小数字。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 44
<b>输出：</b>"-1"
<b>解释：</b>可以证明，没有数字的各位数字乘积等于 44。因此答案为 "-1"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：质因数分解 + 贪心

> **思考**
>
> 所求数的各位之积为 $n$，且字典序最小。若 $n$ 含大于 $9$ 的质因子则无解。从 $9$ 到 $2$ 尽量拆出较大数位，再从小到大拼接，以保证位数最少且字典序最小； $n=1$ 时答案为 $1$。

我们考虑对数字 $n$ 进行质因数分解，如果 $n$ 的质因数中存在大于 $9$ 的质数，那么一定无法找到符合条件的数字，因为大于 $9$ 的质数无法通过 $1$ 到 $9$ 的数字相乘得到，例如 $11$ 无法通过 $1$ 到 $9$ 的数字相乘得到，因此我们只需要考虑 $n$ 的质因数中是否存在大于 $9$ 的质数即可，如果存在，直接返回 $-1$。

否则，如果质因数中包含 $7$ 和 $5$，那么数字 $n$ 首先可以拆分为若干个 $7$ 和 $5$，两个数字 $3$ 可以合成一个数字 $9$，三个数字 $2$ 可以合成一个数字 $8$，数字 $2$ 和数字 $3$ 可以合成一个数字 $6$，因此我们只需要将数字拆分为 $[2,..9]$ 的数字即可，我们可以使用贪心的方法，优先拆分出数字 $9$，然后拆分出数字 $8$，依次类推。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Prime Factorization + Greedy

> **Thinking**
>
> Digits must multiply to $n$ and form the smallest number. A prime factor larger than $9$ makes this impossible. Factor from $9$ down to $2$ so larger digits are used first, then emit them in increasing order; the case $n=1$ is the single digit $1$.

We consider prime factorizing the number $n$. If there are prime factors greater than $9$ in $n$, then it is impossible to find a number that meets the conditions, because prime factors greater than $9$ cannot be obtained by multiplying numbers from $1$ to $9$. For example, $11$ cannot be obtained by multiplying numbers from $1$ to $9$. Therefore, we only need to consider whether there are prime factors greater than $9$ in $n$. If there are, return $-1$ directly.

Otherwise, if the prime factors include $7$ and $5$, then the number $n$ can first be decomposed into several $7$s and $5$s. Two $3$s can be combined into a $9$, three $2$s can be combined into an $8$, and a $2$ and a $3$ can be combined into a $6$. Therefore, we only need to decompose the number into numbers from $2$ to $9$. We can use a greedy method, preferentially decomposing into $9$, then decomposing into $8$, and so on.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入乘积目标 n"]) --> A{"n 小于 10?"}
    A -->|"是"| B(["直接返回 String(n)"])
    A -->|"否"| C["数位 d 从 9 递减到 2 试除 remaining"]
    C --> D["能整除时不断将 d 压入 digits 并更新商"]
    D --> E{"循环结束后 remaining 大于 1?"}
    E -->|"是"| F(["存在大于 9 的质因子，返回 -1"])
    E -->|"否"| Z(["将 digits 反转从小到大拼接返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2847 Smallest Number With Given Digit Product.js](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-number-with-given-digit-product/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
var smallestNumber = function(n) {
  if (n < 10) return n.toString();

  const digits = [];
  let remaining = BigInt(n);
  for (let digit = 9; digit > 1 && remaining > 1n; digit--) {
    const bigDigit = BigInt(digit);
    while (remaining % bigDigit === 0n) {
      digits.push(digit);
      remaining /= bigDigit;
    }
  }

  if (remaining !== 1n) return '-1';

  return digits.reverse().join('');
};
```

### Go

> 源码：[2847 Smallest Number With Given Digit Product.go](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.go)

```go
// @desc see:https://leetcode.com/problems/smallest-number-with-given-digit-product/description/

func smallestNumber(n int64) string {
	cnt := [10]int{}
	for i := 9; i > 1; i-- {
		for n%int64(i) == 0 {
			cnt[i]++
			n /= int64(i)
		}
	}
	if n != 1 {
		return "-1"
	}
	sb := &strings.Builder{}
	for i := 2; i < 10; i++ {
		for j := 0; j < cnt[i]; j++ {
			sb.WriteByte(byte(i) + '0')
		}
	}
	ans := sb.String()
	if len(ans) > 0 {
		return ans
	}
	return "1"
}
```

### Rust

> 源码：[2847 Smallest Number With Given Digit Product.rs](./2847%20Smallest%20Number%20With%20Given%20Digit%20Product.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-number-with-given-digit-product/description/

impl Solution {
    pub fn smallest_number(mut n: i64) -> String {
        let mut cnt = [0usize; 10];
        for i in (2..=9).rev() {
            while n % i == 0 {
                cnt[i as usize] += 1;
                n /= i;
            }
        }
        if n != 1 {
            return "-1".to_string();
        }
        let mut ans = String::new();
        for i in 2..10 {
            for _ in 0..cnt[i] {
                ans.push((b'0' + i as u8) as char);
            }
        }
        if ans.is_empty() {
            "1".to_string()
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2847](https://leetcode.cn/problems/smallest-number-with-given-digit-product/description/) · [LeetCode #2847](https://leetcode.com/problems/smallest-number-with-given-digit-product/description/)。
