# [2484. 统计回文子序列数目 (Count Palindromic Subsequences)](https://leetcode.cn/problems/count-palindromic-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-palindromic-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-palindromic-subsequences/description/) | 源码：[JavaScript](./2484%20Count%20Palindromic%20Subsequences.js) · [Go](./2484%20Count%20Palindromic%20Subsequences.go) · [Rust](./2484%20Count%20Palindromic%20Subsequences.rs)

## 题目描述

<p>给你数字字符串&nbsp;<code>s</code>&nbsp;，请你返回&nbsp;<code>s</code>&nbsp;中长度为&nbsp;<code>5</code>&nbsp;的 <b>回文子序列</b>&nbsp;数目。由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>提示：</strong></p>

<ul>
	<li>如果一个字符串从前往后和从后往前读相同，那么它是 <strong>回文字符串</strong>&nbsp;。</li>
	<li>子序列是一个字符串中删除若干个字符后，不改变字符顺序，剩余字符构成的字符串。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "103301"
<b>输出：</b>2
<b>解释：</b>
总共有 6 长度为 5 的子序列："10330" ，"10331" ，"10301" ，"10301" ，"13301" ，"03301" 。
它们中有两个（都是 "10301"）是回文的。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "0000000"
<b>输出：</b>21
<b>解释：</b>所有 21 个长度为 5 的子序列都是 "00000" ，都是回文的。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "9999900000"
<b>输出：</b>2
<b>解释：</b>仅有的两个回文子序列是 "99999" 和 "00000" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含数字字符。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 计数

> **思考**
>
> 长度为 $5$ 的回文子序列形如 $\textit{abxba}$。 $n \le 10^4$、字符为数字，枚举中心 $i$ 与两端数字对 $(j,k)$，左侧 $jk$ 出现次数乘右侧 $jk$ 出现次数。
>
> 预处理前缀 $\textit{pre}[i][j][k]$ 与后缀 $\textit{suf}$：扫到数字 $v$ 时，对每个已出现的 $j$ 累加二元组 $(j,v)$。中心两侧相乘后取模。

时间复杂度 $O(100n)$，空间复杂度 $O(100n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Counting

> **Thinking**
>
> A length-$5$ palindromic subsequence is $\textit{abxba}$. With $n\le 10^4$ and digits, fix the center $i$ and a pair $(j,k)$; multiply how often $jk$ appears on the left by how often it appears on the right.
>
> Prefix $\textit{pre}[i][j][k]$ and suffix $\textit{suf}$ count those pairs: on seeing $v$, add $(j,v)$ for every earlier $j$. Sum products modulo $10^9+7$.

The time complexity is $O(100n)$, and the space complexity is $O(100n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["预处理每个位置左侧两位数字对频次 prefixPairs"]
    A --> B["预处理每个位置右侧两位数字对频次 suffixPairs"]
    B --> C["枚举回文中心下标 i 与对称数字对 00..99"]
    C --> D["将左侧计数与右侧反序计数相乘并累加"]
    D -->|"结果对 10^9 + 7 取模"| Z(["返回长度为 5 的回文子序列总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2484 Count Palindromic Subsequences.js](./2484%20Count%20Palindromic%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-palindromic-subsequences/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countPalindromes = function(s) {
  const MOD = 1e9 + 7;
  const n = s.length;

  const prefixPairs = new Array(n).fill(0).map(() => new Array(100).fill(0));
  const suffixPairs = new Array(n).fill(0).map(() => new Array(100).fill(0));

  for (let i = 1; i < n; i++) {
    for (let pair = 0; pair < 100; pair++) {
      prefixPairs[i][pair] = prefixPairs[i - 1][pair];
    }
    for (let j = 0; j < i; j++) {
      const pair = parseInt(s[j]) * 10 + parseInt(s[i]);
      prefixPairs[i][pair]++;
    }
  }

  for (let i = n - 2; i >= 0; i--) {
    for (let pair = 0; pair < 100; pair++) {
      suffixPairs[i][pair] = suffixPairs[i + 1][pair];
    }
    for (let j = i + 1; j < n; j++) {
      const pair = parseInt(s[i]) * 10 + parseInt(s[j]);
      suffixPairs[i][pair]++;
    }
  }

  let result = 0;
  for (let i = 2; i < n - 2; i++) {
    for (let first = 0; first < 10; first++) {
      for (let second = 0; second < 10; second++) {
        const leftPair = first * 10 + second;
        const rightPair = second * 10 + first;
        result = (result + (prefixPairs[i - 1][leftPair]
          * suffixPairs[i + 1][rightPair]) % MOD) % MOD;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[2484 Count Palindromic Subsequences.go](./2484%20Count%20Palindromic%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/count-palindromic-subsequences/description/

func countPalindromes(s string) int {
	n := len(s)
	pre := [10010][10][10]int{}
	suf := [10010][10][10]int{}
	t := make([]int, n)
	for i, c := range s {
		t[i] = int(c - '0')
	}
	c := [10]int{}
	for i := 1; i <= n; i++ {
		v := t[i-1]
		for j := 0; j < 10; j++ {
			for k := 0; k < 10; k++ {
				pre[i][j][k] = pre[i-1][j][k]
			}
		}
		for j := 0; j < 10; j++ {
			pre[i][j][v] += c[j]
		}
		c[v]++
	}
	c = [10]int{}
	for i := n; i > 0; i-- {
		v := t[i-1]
		for j := 0; j < 10; j++ {
			for k := 0; k < 10; k++ {
				suf[i][j][k] = suf[i+1][j][k]
			}
		}
		for j := 0; j < 10; j++ {
			suf[i][j][v] += c[j]
		}
		c[v]++
	}
	ans := 0
	const mod int = 1e9 + 7
	for i := 1; i <= n; i++ {
		for j := 0; j < 10; j++ {
			for k := 0; k < 10; k++ {
				ans += pre[i-1][j][k] * suf[i+1][j][k]
				ans %= mod
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2484 Count Palindromic Subsequences.rs](./2484%20Count%20Palindromic%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-palindromic-subsequences/description/

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    fn assign_add(target: &mut u32, value: u32) {
        *target += value;
        *target = target.checked_sub(Self::MODULUS).unwrap_or(*target);
    }

    fn add_subsequence(counts: &mut ([u32; 10], [u32; 100]), c: u8) {
        let digit = usize::from(c) - usize::from(b'0');

        assert!(digit < 10);

        counts.1[10 * digit..10 * digit + 10]
            .iter_mut()
            .zip(counts.0)
            .for_each(|(count_2, count_1)| Self::assign_add(count_2, count_1));

        counts.0[digit] += 1;
    }

    pub fn count_palindromes(s: String) -> i32 {
        let mut prev = ([0_u32; 10], [0_u32; 100]);

        let left_counts = s
            .bytes()
            .map(|c| {
                let result = prev;

                Self::add_subsequence(&mut prev, c);

                result
            })
            .collect::<Box<_>>();

        prev = ([0_u32; 10], [0_u32; 100]);

        let mut result = 0;

        s.bytes().zip(&*left_counts).rev().for_each(|(c, left_counts)| {
            left_counts
                .1
                .iter()
                .zip(&prev.1)
                .for_each(|(&lhs, &rhs)| result += (u64::from(lhs) * u64::from(rhs)) % u64::from(Self::MODULUS));

            Self::add_subsequence(&mut prev, c);
        });

        (result % u64::from(Self::MODULUS)) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2484](https://leetcode.cn/problems/count-palindromic-subsequences/description/) · [LeetCode #2484](https://leetcode.com/problems/count-palindromic-subsequences/description/)。
