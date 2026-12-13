# [2002. 两个回文子序列长度的最大乘积 (Maximum Product of the Length of Two Palindromic Subsequences)](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/) | 源码：[JavaScript](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.js) · [Go](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.go) · [Rust](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，请你找到&nbsp;<code>s</code>&nbsp;中两个&nbsp;<strong>不相交回文子序列</strong>&nbsp;，使得它们长度的&nbsp;<strong>乘积最大</strong>&nbsp;。两个子序列在原字符串中如果没有任何相同下标的字符，则它们是&nbsp;<strong>不相交</strong>&nbsp;的。</p>

<p>请你返回两个回文子序列长度可以达到的<strong>&nbsp;最大乘积</strong>&nbsp;。</p>

<p><strong>子序列</strong>&nbsp;指的是从原字符串中删除若干个字符（可以一个也不删除）后，剩余字符不改变顺序而得到的结果。如果一个字符串从前往后读和从后往前读一模一样，那么这个字符串是一个 <strong>回文字符串</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example-1" src="./images/two-palindromic-subsequences.png" style="width: 550px; height: 124px;"></p>

<pre><b>输入：</b>s = "leetcodecom"
<b>输出：</b>9
<b>解释：</b>最优方案是选择 "ete" 作为第一个子序列，"cdc" 作为第二个子序列。
它们的乘积为 3 * 3 = 9 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "bb"
<b>输出：</b>1
<b>解释：</b>最优方案为选择 "b" （第一个字符）作为第一个子序列，"b" （第二个字符）作为第二个子序列。
它们的乘积为 1 * 1 = 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "accbcaxxcxx"
<b>输出：</b>25
<b>解释：</b>最优方案为选择 "accca" 作为第一个子序列，"xxcxx" 作为第二个子序列。
它们的乘积为 5 * 5 = 25 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 12</code></li>
	<li><code>s</code>&nbsp;只含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> $n \le 12$，全部子序列仅 $2^n$ 个，枚举可行。两个子序列还须下标不交，直接再套一层会变成 $4^n$ 量级，常数偏大。
>
> 对每个掩码用双指针跳过未选位，即可判定对应子序列是否回文，并记入数组 $p$。
>
> 若掩码 $i$ 回文，则在其补集上枚举子掩码 $j$，乘积为两边的 $1$ 的个数。子掩码枚举总量为 $3^n$，与预处理 $2^n n$ 同属可接受范围。

我们注意到，字符串 $s$ 的长度不超过 $12$，因此我们可以使用二进制枚举的方法来枚举 $s$ 的所有子序列。不妨设 $s$ 的长度为 $n$，我们可以使用 $2^n$ 个长度为 $n$ 的二进制数来表示 $s$ 的所有子序列。对于每个二进制数，第 $i$ 位为 $1$ 表示 $s$ 的第 $i$ 个字符在子序列中，为 $0$ 表示不在子序列中。我们对于每个二进制数，判断其是否为回文子序列，并且记录在数组 $p$ 中。

接下来，我们枚举 $p$ 中的每个数 $i$，如果 $i$ 是回文子序列，那么我们可以从 $i$ 的补集 $mx = (2^n - 1) \oplus i$ 中枚举一个数 $j$，如果 $j$ 也是回文子序列，那么 $i$ 和 $j$ 就是我们要找的两个回文子序列，它们的长度分别为 $i$ 和 $j$ 的二进制表示中的 $1$ 的个数，我们记为 $a$ 和 $b$，那么它们的乘积就是 $a \times b$，我们取所有可能的 $a \times b$ 中的最大值即可。

时间复杂度 $O(2^n n + 3^n)$，空间复杂度 $O(2^n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> With $n \le 12$ there are only $2^n$ subsequences, so enumeration fits. Requiring disjoint index sets naively costs about $4^n$.
>
> For each mask, two pointers skip unused bits and test whether the subsequence is a palindrome, stored in $p$.
>
> If mask $i$ is palindromic, enumerate submasks $j$ of its complement and take the product of popcounts. Submask enumeration totals $3^n$, which together with the $2^n n$ preprocess is acceptable.

We notice that the length of the string $s$ does not exceed $12$, so we can use the method of binary enumeration to enumerate all subsequences of $s$. Suppose the length of $s$ is $n$, we can use $2^n$ binary numbers of length $n$ to represent all subsequences of $s$. For each binary number, the $i$-th bit being $1$ means the $i$-th character of $s$ is in the subsequence, and $0$ means it is not in the subsequence. For each binary number, we judge whether it is a palindrome subsequence and record it in the array $p$.

Next, we enumerate each number $i$ in $p$. If $i$ is a palindrome subsequence, then we can enumerate a number $j$ from the complement of $i$, $mx = (2^n - 1) \oplus i$. If $j$ is also a palindrome subsequence, then $i$ and $j$ are the two palindrome subsequences we are looking for. Their lengths are the number of $1$s in the binary representation of $i$ and $j$, denoted as $a$ and $b$, respectively. Then their product is $a \times b$. We take the maximum of all possible $a \times b$.

The time complexity is $O(2^n n + 3^n)$, and the space complexity is $O(2^n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s（n ≤ 12）"]) --> A["二进制枚举子序列掩码 mask1（1 到 2^n - 1）"]
    A --> B["双指针判定 mask1 是否回文，不回文则跳过"]
    B --> C["枚举与 mask1 不相交的掩码 mask2（mask1 & mask2 == 0）"]
    C --> D{"mask2 对应子序列是否回文?"}
    D -->|"是"| E["更新最大乘积 ans = max(ans, len1 × len2)"]
    D -->|"否"| C
    E --> C
    C -->|"内层枚举完"| A
    A -->|"外层枚举完"| Z(["返回最大长度乘积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2002 Maximum Product of the Length of Two Palindromic Subsequences.js](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var maxProduct = function(s) {
  const n = s.length;
  let result = 0;

  for (let mask1 = 1; mask1 < (1 << n); mask1++) {
    for (let mask2 = 1; mask2 < (1 << n); mask2++) {
      if (mask1 & mask2) continue;
      const len1 = isPalindrome(s, mask1);
      if (len1 === 0) continue;
      const len2 = isPalindrome(s, mask2);
      if (len2 === 0) continue;
      result = Math.max(result, len1 * len2);
    }
  }

  return result;

  function isPalindrome(str, mask) {
    const chars = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) chars.push(str[i]);
    }
    let left = 0;
    let right = chars.length - 1;
    while (left < right) {
      if (chars[left++] !== chars[right--]) return 0;
    }
    return chars.length;
  }
};
```

### Go

> 源码：[2002 Maximum Product of the Length of Two Palindromic Subsequences.go](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/

func maxProduct(s string) (ans int) {
	n := len(s)
	p := make([]bool, 1<<n)
	for i := range p {
		p[i] = true
	}
	for k := 1; k < 1<<n; k++ {
		for i, j := 0, n-1; i < j; i, j = i+1, j-1 {
			for i < j && (k>>i&1) == 0 {
				i++
			}
			for i < j && (k>>j&1) == 0 {
				j--
			}
			if i < j && s[i] != s[j] {
				p[k] = false
				break
			}
		}
	}
	for i := 1; i < 1<<n; i++ {
		if p[i] {
			a := bits.OnesCount(uint(i))
			mx := (1<<n - 1) ^ i
			for j := mx; j > 0; j = (j - 1) & mx {
				if p[j] {
					b := bits.OnesCount(uint(j))
					ans = max(ans, a*b)
				}
			}
		}
	}
	return

}
```

### Rust

> 源码：[2002 Maximum Product of the Length of Two Palindromic Subsequences.rs](./2002%20Maximum%20Product%20of%20the%20Length%20of%20Two%20Palindromic%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/

impl Solution {
    pub fn max_product(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let mut cache = vec![0_u8; 1 << n].into_boxed_slice();
        let full_mask = cache.len() - 1;

        for mask in 1..cache.len() {
            cache[mask] = if mask.is_power_of_two() {
                1
            } else {
                let first_index = mask.trailing_zeros();
                let last_index = usize::BITS - 1 - mask.leading_zeros();

                if s[first_index as usize] == s[last_index as usize] {
                    cache[mask ^ (1 << first_index) ^ (1 << last_index)] + 2
                } else {
                    cache[mask ^ (1 << first_index)].max(cache[mask ^ (1 << last_index)])
                }
            };
        }

        let mut result = 0_u8;

        for mask in 1..=(full_mask >> 1) {
            result = result.max(cache[mask] * cache[full_mask ^ mask]);
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2002](https://leetcode.cn/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/) · [LeetCode #2002](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/description/)。
