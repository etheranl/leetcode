# [730. 统计不同回文子序列 (Count Different Palindromic Subsequences)](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-different-palindromic-subsequences/description/) | 源码：[JavaScript](./730%20Count%20Different%20Palindromic%20Subsequences.js) · [Go](./730%20Count%20Different%20Palindromic%20Subsequences.go) · [Rust](./730%20Count%20Different%20Palindromic%20Subsequences.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，返回 <code>s</code>&nbsp;中不同的非空回文子序列个数 。由于答案可能很大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>字符串的子序列可以经由字符串删除 0 个或多个字符获得。</p>

<p>如果一个序列与它反转后的序列一致，那么它是回文序列。</p>

<p>如果存在某个 <code>i</code> , 满足&nbsp;<code>a<sub>i</sub>&nbsp;!= b<sub>i</sub></code><sub>&nbsp;</sub>，则两个序列&nbsp;<code>a<sub>1</sub>, a<sub>2</sub>, ...</code>&nbsp;和&nbsp;<code>b<sub>1</sub>, b<sub>2</sub>, ...</code>&nbsp;不同。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = 'bccb'
<strong>输出：</strong>6
<strong>解释：</strong>6 个不同的非空回文子字符序列分别为：'b', 'c', 'bb', 'cc', 'bcb', 'bccb'。
注意：'bcb' 虽然出现两次但仅计数一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = 'abcdabcdabcdabcdabcdabcdabcdabcddcbadcbadcbadcbadcbadcbadcbadcba'
<strong>输出：</strong>104860361
<strong>解释：</strong>共有 3104860382 个不同的非空回文子序列，104860361 是对 10<sup>9</sup> + 7 取余后的值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code>&nbsp;仅包含&nbsp;<code>'a'</code>,&nbsp;<code>'b'</code>,&nbsp;<code>'c'</code>&nbsp;或&nbsp;<code>'d'</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：区间 DP

> **思考**
>
> 统计不同的回文子序列个数，长度为 $1000$ 且只有四种字母。枚举所有子序列不可行；普通回文子序列 DP 会计重，因为同一字符串可由多段区间产生。
>
> 按两端字母分类可以去掉重复：以字符 $c$ 为两端的回文，由其内部四种字母的回文再包上一层 $c$ 得到。区间变短后子问题只依赖更短区间。
>
> 令 $dp[i][j][k]$ 为 $s[i..j]$ 中以字母 $k$ 两端的不同回文数。两端都是该字母则 $2+\sum dp[i+1][j-1]$，否则向不含该端的一侧收缩。答案为 $dp[0][n-1]$ 四项之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count distinct palindromic subsequences; $n\le 1000$ and four letters. Listing subsequences is impossible, and a plain palindrome DP overcounts the same string from different spans.
>
> Classify by the end letter: palindromes wrapped in $c$ are one plus the four kinds inside, or just $c$ itself. Shorter intervals yield a standard interval DP.
>
> $dp[i][j][k]$ is the count in $s[i..j]$ that start and end with letter $k$. Both ends equal $c$ gives $2+\sum dp[i+1][j-1]$; otherwise shrink the side that is not $c$. Sum the four values on $[0,n-1]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化单字符回文数 dp[i][i] = 1"]
    A --> B["按长度递增枚举子串区间 [i, j]"]
    B --> C{"s[i] 等于 s[j]?"}
    C -->|"否"| D["容斥转移 dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]"]
    C -->|"是"| E["找区间内同字母最外侧位置并按情况转移去重"]
    D --> F["每步对结果取模 10^9 + 7"]
    E --> F
    F --> Z(["返回 dp[0][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[730 Count Different Palindromic Subsequences.js](./730%20Count%20Different%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-different-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequences = function(s) {
  const MOD = 1e9 + 7;
  const dp = new Array(s.length).fill().map(() => {
    return new Array(s.length).fill(0);
  });

  for (let i = 0; i < s.length; i++) {
    dp[i][i] = 1;
  }

  for (let len = 2; len <= s.length; len++) {
    for (let start = 0; start + len <= s.length; start++) {
      const end = start + len - 1;
      const charStart = s[start];
      const charEnd = s[end];

      if (charStart !== charEnd) {
        dp[start][end] = (dp[start + 1][end] + dp[start][end - 1] - dp[start + 1][end - 1]) % MOD;
      } else {
        let left = start + 1;
        let right = end - 1;

        while (left <= right && s[left] !== charStart) left++;
        while (left <= right && s[right] !== charStart) right--;

        if (left > right) {
          dp[start][end] = (2 * dp[start + 1][end - 1] + 2) % MOD;
        } else if (left === right) {
          dp[start][end] = (2 * dp[start + 1][end - 1] + 1) % MOD;
        } else {
          dp[start][end] = (2 * dp[start + 1][end - 1] - dp[left + 1][right - 1]) % MOD;
        }
      }

      if (dp[start][end] < 0) dp[start][end] += MOD;
    }
  }

  return dp[0][s.length - 1];
};
```

### Go

> 源码：[730 Count Different Palindromic Subsequences.go](./730%20Count%20Different%20Palindromic%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/count-different-palindromic-subsequences/description/

func countPalindromicSubsequences(s string) int {
	mod := int(1e9) + 7
	n := len(s)
	dp := make([][][]int, n)
	for i := range dp {
		dp[i] = make([][]int, n)
		for j := range dp[i] {
			dp[i][j] = make([]int, 4)
		}
	}
	for i, c := range s {
		dp[i][i][c-'a'] = 1
	}
	for l := 2; l <= n; l++ {
		for i := 0; i+l <= n; i++ {
			j := i + l - 1
			for _, c := range [4]byte{'a', 'b', 'c', 'd'} {
				k := int(c - 'a')
				if s[i] == c && s[j] == c {
					dp[i][j][k] = 2 + (dp[i+1][j-1][0]+dp[i+1][j-1][1]+dp[i+1][j-1][2]+dp[i+1][j-1][3])%mod
				} else if s[i] == c {
					dp[i][j][k] = dp[i][j-1][k]
				} else if s[j] == c {
					dp[i][j][k] = dp[i+1][j][k]
				} else {
					dp[i][j][k] = dp[i+1][j-1][k]
				}
			}
		}
	}
	ans := 0
	for _, v := range dp[0][n-1] {
		ans += v
	}
	return ans % mod
}
```

### Rust

> 源码：[730 Count Different Palindromic Subsequences.rs](./730%20Count%20Different%20Palindromic%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-different-palindromic-subsequences/description/

use std::collections::VecDeque;

impl Solution {
    pub fn count_palindromic_subsequences(s: String) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let s = s.into_bytes();
        let n = s.len();

        if n < 3 {
            n as _
        } else {
            let columns = n - 2;
            let mut cache = vec![0; columns * columns];
            let mut window = [VecDeque::new(), VecDeque::new(), VecDeque::new(), VecDeque::new()];

            for length in 3..=n {
                let (left, right) = s.split_at(length);

                for (i, &c) in left.iter().enumerate() {
                    window[usize::from(c) - usize::from(b'a')].push_back(i);
                }

                let mut window_start = 0;
                let mut iter = (length..).zip(s.iter().zip(right));

                loop {
                    let mut count = 0;

                    for indices in &window {
                        if let Some(&first) = indices.front() {
                            let last = *indices.back().unwrap();
                            let range = last - first;

                            count += if range < 4 {
                                range as u64 + 1
                            } else {
                                cache[columns * (range - 4) + first + 1] + 2
                            };
                        }
                    }

                    cache[columns * (length - 3) + window_start] = count % MODULUS;

                    if let Some((i, (&old, &new))) = iter.next() {
                        window[usize::from(old) - usize::from(b'a')].pop_front();
                        window[usize::from(new) - usize::from(b'a')].push_back(i);
                        window_start += 1;
                    } else {
                        break;
                    }
                }

                for indices in &mut window {
                    indices.clear();
                }
            }

            cache[columns * (n - 3)] as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #730](https://leetcode.cn/problems/count-different-palindromic-subsequences/description/) · [LeetCode #730](https://leetcode.com/problems/count-different-palindromic-subsequences/description/)。
