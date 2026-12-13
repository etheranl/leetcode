# [2514. 统计同位异构字符串数目 (Count Anagrams)](https://leetcode.cn/problems/count-anagrams/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`组合数学`、`计数`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-anagrams/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-anagrams/description/) | 源码：[JavaScript](./2514%20Count%20Anagrams.js) · [Go](./2514%20Count%20Anagrams.go) · [Rust](./2514%20Count%20Anagrams.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它包含一个或者多个单词。单词之间用单个空格&nbsp;<code>' '</code>&nbsp;隔开。</p>

<p>如果字符串 <code>t</code>&nbsp;中第 <code>i</code>&nbsp;个单词是 <code>s</code>&nbsp;中第 <code>i</code>&nbsp;个单词的一个&nbsp;<strong>排列</strong>&nbsp;，那么我们称字符串&nbsp;<code>t</code>&nbsp;是字符串&nbsp;<code>s</code>&nbsp;的同位异构字符串。</p>

<ul>
	<li>比方说，<code>"acb dfe"</code>&nbsp;是&nbsp;<code>"abc def"</code>&nbsp;的同位异构字符串，但是&nbsp;<code>"def cab"</code>&nbsp;和&nbsp;<code>"adc bef"</code>&nbsp;不是。</li>
</ul>

<p>请你返回<em>&nbsp;</em><code>s</code>&nbsp;的同位异构字符串的数目，由于答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "too hot"
<b>输出：</b>18
<b>解释：</b>输入字符串的一些同位异构字符串为 "too hot" ，"oot hot" ，"oto toh" ，"too toh" 以及 "too oht" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "aa"
<b>输出：</b>1
<strong>解释：</strong>输入字符串只有一个同位异构字符串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 只包含小写英文字母和空格&nbsp;<code>' '</code>&nbsp;。</li>
	<li>相邻单词之间由单个空格隔开。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 原串按空格分成若干单词，答案是各单词变位词个数的乘积，对 $10^9+7$ 取模。单词长度之和达 $10^5$，不能对每个单词枚举排列。
>
> 单词 $w$ 的变位词数为 $|w|!\,/\,\prod(c_i!)$，其中 $c_i$ 为各字母出现次数。从左到右扫描时， $\textit{ans}$ 累乘当前位置下标（即阶乘）， $\textit{mul}$ 累乘当前字母已出现次数（即分母）。最后乘 $\textit{mul}$ 的模逆元即可一次算完所有单词。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The string splits into words on spaces; the answer is the product of the number of distinct anagrams of each word, modulo $10^9+7$. Total length is $10^5$, so listing permutations is impossible.
>
> A word $w$ has $|w|!\,/\,\prod(c_i!)$ anagrams, where $c_i$ are letter frequencies. While scanning, $\textit{ans}$ multiplies the current index (the factorial) and $\textit{mul}$ multiplies the running count of the current letter (the denominator). Multiplying by the modular inverse of $\textit{mul}$ finishes every word in one pass.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含空格字符串 s"]) --> A["初始化分子 ans = 1、分母 mul = 1"]
    A --> B["逐词从左向右扫描，维护词内字母计数 cnt"]
    B --> C["ans 累乘当前词内下标（即阶乘），mul 累乘当前字母计数"]
    C -->|"遇到空格"| D["重置词内下标与字母计数表 cnt"]
    D --> B
    B -->|"扫描结束"| E["费马小定理求 mul 的模逆元并与 ans 相乘取模"]
    E --> Z(["返回同位异构字符串总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2514 Count Anagrams.js](./2514%20Count%20Anagrams.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-anagrams/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countAnagrams = function(s) {
  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    base %= MOD;
    while (exp > 0n) {
      if (exp & 1n) res = (res * base) % MOD;
      base = (base * base) % MOD;
      exp >>= 1n;
    }
    return res;
  };

  let ans = 1n;
  let mul = 1n;
  const cnt = new Int32Array(26);
  let len = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code === 32) {
      cnt.fill(0);
      len = 0;
    } else {
      len++;
      const idx = code - 97;
      cnt[idx]++;
      ans = (ans * BigInt(len)) % MOD;
      mul = (mul * BigInt(cnt[idx])) % MOD;
    }
  }
  return Number((ans * modPow(mul, MOD - 2n)) % MOD);
};
```

### Go

> 源码：[2514 Count Anagrams.go](./2514%20Count%20Anagrams.go)

```go
// @desc see:https://leetcode.com/problems/count-anagrams/description/

const mod int = 1e9 + 7

func countAnagrams(s string) int {
	ans, mul := 1, 1
	for _, w := range strings.Split(s, " ") {
		cnt := [26]int{}
		for i, c := range w {
			i++
			cnt[c-'a']++
			ans = ans * i % mod
			mul = mul * cnt[c-'a'] % mod
		}
	}
	return ans * pow(mul, mod-2) % mod
}

func pow(x, n int) int {
	res := 1
	for ; n > 0; n >>= 1 {
		if n&1 > 0 {
			res = res * x % mod
		}
		x = x * x % mod
	}
	return res
}
```

### Rust

> 源码：[2514 Count Anagrams.rs](./2514%20Count%20Anagrams.rs)

```rust
// @desc see:https://leetcode.com/problems/count-anagrams/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn mod_inverse(mut base: u64) -> u64 {
        let mut result = 1;
        let mut exponent = Self::MODULUS - 2;

        loop {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;

                if exponent == 1 {
                    break;
                }
            }

            exponent >>= 1;
            base = (base * base) % Self::MODULUS;
        }

        result
    }

    fn count_word_anagrams(factorials: &mut Vec<u32>, counts: &[u32; 26]) -> u64 {
        let n = counts.iter().sum::<u32>() as usize;
        let current_factorials_len = factorials.len();

        if current_factorials_len <= n {
            let mut prev = u64::from(*factorials.last().unwrap());

            factorials.extend((current_factorials_len..=n).map(|i| {
                prev = (prev * i as u64) % Self::MODULUS;

                prev as u32
            }));
        }

        let denominator = counts.iter().fold(1, |denominator, &count| {
            (denominator * u64::from(factorials[count as usize])) % Self::MODULUS
        });

        (u64::from(factorials[n]) * Self::mod_inverse(denominator)) % Self::MODULUS
    }

    pub fn count_anagrams(s: String) -> i32 {
        let mut counts = [0_u32; 26];
        let mut factorials = vec![1];
        let mut result = 1;

        for c in s.into_bytes() {
            if let Some(count) = counts.get_mut(usize::from(c).wrapping_sub(usize::from(b'a'))) {
                *count += 1;
            } else {
                result = (result * Self::count_word_anagrams(&mut factorials, &counts)) % Self::MODULUS;

                counts.fill(0);
            }
        }

        ((result * Self::count_word_anagrams(&mut factorials, &counts)) % Self::MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2514](https://leetcode.cn/problems/count-anagrams/description/) · [LeetCode #2514](https://leetcode.com/problems/count-anagrams/description/)。
