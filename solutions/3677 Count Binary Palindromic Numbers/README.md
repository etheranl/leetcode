# [3677. 统计二进制回文数字的数目 (Count Binary Palindromic Numbers)](https://leetcode.cn/problems/count-binary-palindromic-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-binary-palindromic-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-binary-palindromic-numbers/description/) | 源码：[JavaScript](./3677%20Count%20Binary%20Palindromic%20Numbers.js) · [Go](./3677%20Count%20Binary%20Palindromic%20Numbers.go) · [Rust](./3677%20Count%20Binary%20Palindromic%20Numbers.rs)

## 题目描述

<p>给你一个 <strong>非负</strong> 整数 <code>n</code>。</p>

<p>如果一个 <strong>非负</strong> 整数的二进制表示（不含前导零）正着读和倒着读都一样，则称该数为 <strong>二进制回文数</strong>。</p>

<p>返回满足 <code>0 &lt;= k &lt;= n</code> 且 <code><font face="monospace">k</font></code> 的二进制表示是回文数的整数 <code><font face="monospace">k</font></code> 的数量。</p>

<p><strong>注意：</strong> 数字 0 被认为是二进制回文数，其表示为 <code>"0"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 9</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>在范围 <code>[0, 9]</code> 内，二进制表示为回文数的整数 <code>k</code> 有：</p>

<ul>
	<li><code>0 → "0"</code></li>
	<li><code>1 → "1"</code></li>
	<li><code>3 → "11"</code></li>
	<li><code>5 → "101"</code></li>
	<li><code>7 → "111"</code></li>
	<li><code>9 → "1001"</code></li>
</ul>

<p><code>[0, 9]</code> 中的所有其他值的二进制形式都不是回文。因此，计数为 6。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 0</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>由于 <code>"0"</code> 是一个回文数，所以计数为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计 $[0,n]$ 中二进制回文的个数。 $n$ 很大，不能枚举。回文由前半段唯一确定。
>
> 设 $n$ 的二进制长为 $L$。长度小于 $L$ 的回文可按长度直接计数；长度等于 $L$ 的回文，枚举前半段使其镜像不超过 $n$。
>
> 奇数长度时中心位单独枚举。把前半段看作整数，镜像后与 $n$ 比较，加上所有更短长度的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count binary palindromes in $[0,n]$. $n$ is large, so a palindrome is generated from its first half.
>
> Let $n$ have bit length $L$. Palindromes shorter than $L$ are counted by length; those of length $L$ come from first halves whose mirror is at most $n$.
>
> Odd lengths have a free center bit. Treat the first half as an integer, mirror it, compare with $n$, and add every shorter length.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 n"]) --> A["求 n 的二进制位数 len"]
    A --> B["直接累加所有长度小于 len 的二进制回文数个数"]
    B --> C["截取 n 的高半部分并镜像翻转构造回文 p"]
    C --> D{"镜像回文 p ≤ n?"}
    D -->|"是"| E["长度 len 有效前驱数再加 1"]
    D -->|"否"| F["仅计入严格小于前驱的数量"]
    E --> Z(["求和返回总回文数"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3677 Count Binary Palindromic Numbers.js](./3677%20Count%20Binary%20Palindromic%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-binary-palindromic-numbers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countBinaryPalindromes = function(n) {
    const bn = BigInt(n);
    let len = 0n;
    for (let t = bn; t > 0n; t >>= 1n) len++;
    const l = len >> 1n;
    let rev = 0n;
    const top = bn >> (len - l);
    for (let i = 0n; i < l; i++) {
        if ((top >> i) & 1n) rev |= 1n << (l - 1n - i);
    }
    const p = ((bn >> l) << l) | rev;
    return Number(((1n << l) - 1n) + (bn >> l) + (p <= bn ? 1n : 0n));
};
```

### Go

> 源码：[3677 Count Binary Palindromic Numbers.go](./3677%20Count%20Binary%20Palindromic%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/count-binary-palindromic-numbers/description/

import (
	"math/bits"
	"strconv"
)
func countBinaryPalindromes1(n int64) int {
	s := strconv.FormatUint(uint64(n), 2)
	m := len(s)

	// 二进制长度小于 m，随便填
	ans := 1
	// 枚举二进制长度，最高位填 1，回文数左半的其余位置随便填
	for i := 1; i < m; i++ {
		ans += 1 << ((i - 1) / 2)
	}

	var dfs func(int, int, bool) int
	dfs = func(i, pal int, limit bool) (res int) {
		if !limit {
			// 回文数左半的其余位置随便填
			return 1 << ((m+1)/2 - i)
		}

		if i == (m+1)/2 {
			// 左半反转到右半
			// 如果 m 是奇数，那么去掉回文中心再反转
			for v := pal >> (m % 2); v > 0; v /= 2 {
				pal = pal*2 + v%2
			}
			if pal > int(n) {
				return 0
			}
			return 1
		}

		up := int(s[i] - '0')
		for d := 0; d <= up; d++ {
			res += dfs(i+1, pal*2+d, limit && d == up)
		}
		return res
	}

	// 最高位一定是 1，从 i=1 开始填
	return ans + dfs(1, 1, true)
}

func countBinaryPalindromes(n int64) int {
	if n == 0 {
		return 1
	}

	m := bits.Len(uint(n))
	k := (m - 1) / 2

	// 二进制长度小于 m
	ans := 2<<k - 1
	if m%2 == 0 {
		ans += 1 << k
	}

	// 二进制长度等于 m，且回文数的左半小于 n 的左半
	left := n >> (m / 2)
	ans += int(left) - 1<<k

	// 二进制长度等于 m，且回文数的左半等于 n 的左半
	right := bits.Reverse32(uint32(left>>(m%2))) >> (32 - m/2)
	if left<<(m/2)|int64(right) <= n {
		ans++
	}

	return ans
}
```

### Rust

> 源码：[3677 Count Binary Palindromic Numbers.rs](./3677%20Count%20Binary%20Palindromic%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-binary-palindromic-numbers/description/

impl Solution {
    pub fn count_binary_palindromes(n: i64) -> i32 {
        if n == 0 {
            return 1;
        }
        let m = (64 - n.leading_zeros()) as usize;
        let k = (m - 1) / 2;

        let mut ans = (2i64 << k) - 1;
        if m % 2 == 0 {
            ans += 1i64 << k;
        }

        let half = m / 2;
        let left = n >> half;
        ans += left - (1i64 << k);

        let right = if half == 0 {
            0
        } else {
            ((left >> (m % 2)) as u64).reverse_bits() >> (64 - half)
        };
        if ((left << half) | (right as i64)) <= n {
            ans += 1;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3677](https://leetcode.cn/problems/count-binary-palindromic-numbers/description/) · [LeetCode #3677](https://leetcode.com/problems/count-binary-palindromic-numbers/description/)。
