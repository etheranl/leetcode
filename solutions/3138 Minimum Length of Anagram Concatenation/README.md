# [3138. 同位字符串连接的最小长度 (Minimum Length of Anagram Concatenation)](https://leetcode.cn/problems/minimum-length-of-anagram-concatenation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-length-of-anagram-concatenation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-length-of-anagram-concatenation/description/) | 源码：[JavaScript](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.js) · [Go](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.go) · [Rust](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，它由某个字符串&nbsp;<code>t</code>&nbsp;和若干&nbsp;<code>t</code>&nbsp; 的&nbsp;<strong>同位字符串</strong>&nbsp;连接而成。</p>

<p>请你返回字符串 <code>t</code>&nbsp;的 <strong>最小</strong>&nbsp;可能长度。</p>

<p><strong>同位字符串</strong>&nbsp;指的是重新排列一个字符串的字母得到的另外一个字符串。例如，"aab"，"aba" 和 "baa" 是 "aab" 的同位字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abba"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>一个可能的字符串&nbsp;<code>t</code>&nbsp;为&nbsp;<code>"ba"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "cdef"</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>一个可能的字符串&nbsp;<code>t</code>&nbsp;为&nbsp;<code>"cdef"</code>&nbsp;，注意&nbsp;<code>t</code>&nbsp;可能等于&nbsp;<code>s</code>&nbsp;。</p>

<p><strong class="example">示例</strong><strong>&nbsp;3：</strong></p>

<p><strong>输入：</strong>s = "abcbcacabbaccba"</p>

<p><b>输出：</b>3</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 原串由若干相同字母表的块拼接而成，所求为最短块长。块长必须整除 $n$，从小到大试即可，至多试因子个数次。
>
> 若长度为 $k$ 的块合法，则每段的字符计数乘 $n/k$ 应等于全串计数。一次 $O(n)$ 扫描可验证。
>
> 因此先统计全串 $\textit{cnt}$，再枚举整除 $n$ 的 $k$ 并检查每段。第一个通过者即为最短 $t$。

根据题目描述，字符串 $t$ 的长度一定是 $s$ 的长度的因子，我们可以从小到大枚举字符串 $t$ 的长度 $k$，然后检查是否满足题目要求，如果满足则返回。因此，问题转化为如何检查字符串 $t$ 的长度 $k$ 是否满足题目要求。

我们首先统计字符串 $s$ 中每个字符出现的次数，记录在数组或哈希表 $\textit{cnt}$ 中。

然后，我们定义一个函数 $\textit{check}(k)$，用来检查字符串 $t$ 的长度 $k$ 是否满足题目要求。我们可以遍历字符串 $s$，每次取长度为 $k$ 的子串，然后统计每个字符出现的次数，如果每个字符出现的次数乘以 $\frac{n}{k}$ 不等于 $\textit{cnt}$ 中的值，则返回 $\textit{false}$。遍历结束，如果都满足，则返回 $\textit{true}$。

时间复杂度 $O(n \times A)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $A$ 是 $n$ 的因子个数，而 $\Sigma$ 是字符集，本题中为小写字母集合。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $s$ is a concatenation of equal anagram blocks; we want the shortest block. Its length must divide $n$, so only a handful of candidates exist.
>
> A length-$k$ block is valid when each segment's counts times $n/k$ recover the global counts. One $O(n)$ pass verifies a candidate.
>
> Count the whole string, then try every divisor $k$ and inspect each segment. The first success is the minimum $t$.

Based on the problem description, the length of string $t$ must be a factor of the length of string $s$. We can enumerate the length $k$ of string $t$ from small to large, and then check if it meets the requirements of the problem. If it does, we return. Thus, the problem is transformed into how to check whether the length $k$ of string $t$ meets the requirements.

First, we count the occurrence of each character in string $s$ and record it in an array or hash table $\textit{cnt}$.

Next, we define a function $\textit{check}(k)$ to check whether the length $k$ of string $t$ meets the requirements. We can traverse string $s$, taking a substring of length $k$ each time, and then count the occurrence of each character. If the occurrence of each character multiplied by $\frac{n}{k}$ does not equal the value in $\textit{cnt}$, then return $\textit{false}$. If all checks pass by the end of the traversal, return $\textit{true}$.

The time complexity is $O(n \times A)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of string $s$, and $A$ is the number of factors of $n$, and $\Sigma$ is the character set, which in this case is the set of lowercase letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计全串各字符频次 cnt"]
    A --> B["从小到大枚举 n 的因子 k 作为块长"]
    B --> C["按长度 k 分块并统计各块字符频次"]
    C --> D{"每块频次乘 n/k 均等于全串 cnt?"}
    D -->|"是"| Z(["返回最小同位块长度 k"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3138 Minimum Length of Anagram Concatenation.js](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-length-of-anagram-concatenation/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minAnagramLength(s) {
    const n = s.length;
    const cnt = {};
    for(let i = 0; i < n; i++){
        cnt[s[i]] = (cnt[s[i]] || 0) + 1;
    }
    const check = (k)=>{
        for(let i = 0; i < n; i += k){
            const cnt1 = {};
            for(let j = i; j < i + k; j++){
                cnt1[s[j]] = (cnt1[s[j]] || 0) + 1;
            }
            for (const [c, v] of Object.entries(cnt)){
                if (cnt1[c] * (n / k | 0) !== v) {
                    return false;
                }
            }
        }
        return true;
    };
    for(let i = 1;; ++i){
        if (n % i === 0 && check(i)) {
            return i;
        }
    }
}
```

### Go

> 源码：[3138 Minimum Length of Anagram Concatenation.go](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.go)

```go
// @desc see:https://leetcode.com/problems/minimum-length-of-anagram-concatenation/description/

func minAnagramLength(s string) int {
	n := len(s)
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	check := func(k int) bool {
		for i := 0; i < n; i += k {
			cnt1 := [26]int{}
			for j := i; j < i+k; j++ {
				cnt1[s[j]-'a']++
			}
			for j, v := range cnt {
				if cnt1[j]*(n/k) != v {
					return false
				}
			}
		}
		return true
	}
	for i := 1; ; i++ {
		if n%i == 0 && check(i) {
			return i
		}
	}
}
```

### Rust

> 源码：[3138 Minimum Length of Anagram Concatenation.rs](./3138%20Minimum%20Length%20of%20Anagram%20Concatenation.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-length-of-anagram-concatenation/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::num::NonZero;

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    fn get_factors(value: NonZero<u32>) -> Vec<NonZero<u32>> {
        let sqrt_value = value.isqrt();

        let mut result = (2..sqrt_value.get())
            .filter_map(NonZero::new)
            .filter(|&x| value.get() % x == 0)
            .collect::<Vec<_>>();

        let n = result.len();

        if sqrt_value.get() * sqrt_value.get() == value.get() {
            result.push(sqrt_value);
        }

        result.reserve(n + 1);

        for i in (0..n).rev() {
            result.extend(result.get(i).copied().and_then(|x| NonZero::new(value.get() / x)));
        }

        result.push(value);

        result
    }

    pub fn min_anagram_length(s: String) -> i32 {
        let mut counts = HashMap::<_, u32>::new();

        s.bytes().for_each(|chunk| match counts.entry(chunk) {
            Entry::Occupied(occupied_entry) => *occupied_entry.into_mut() += 1,
            Entry::Vacant(vacant_entry) => {
                vacant_entry.insert(1);
            }
        });

        let gcd = counts.values().copied().fold(0, Self::gcd);

        let mut counts = [0_u32; 26];

        let prefix_sums = s
            .bytes()
            .map(|c| {
                counts[usize::from(c) - usize::from(b'a')] += 1;

                counts
            })
            .collect::<Box<_>>();

        let gcd = NonZero::new(gcd).unwrap();
        let gcd_factors = Self::get_factors(gcd);

        for &repeats in gcd_factors.iter().rev() {
            let chunk_size = s.len() / repeats.get() as usize;

            if (chunk_size - 1..)
                .step_by(chunk_size)
                .map_while(|i| {
                    prefix_sums.get(i).map(|right| {
                        let left = prefix_sums
                            .get(i.wrapping_sub(chunk_size))
                            .unwrap_or(const { &[0; 26] });

                        (left, right)
                    })
                })
                .all(|(left, right)| {
                    right
                        .iter()
                        .zip(left)
                        .zip(&counts)
                        .all(|((right, left), &total)| (right - left) * repeats.get() == total)
                })
            {
                return chunk_size as _;
            }
        }

        s.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3138](https://leetcode.cn/problems/minimum-length-of-anagram-concatenation/description/) · [LeetCode #3138](https://leetcode.com/problems/minimum-length-of-anagram-concatenation/description/)。
