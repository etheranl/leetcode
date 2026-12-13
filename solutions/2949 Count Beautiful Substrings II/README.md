# [2949. 统计美丽子字符串 II (Count Beautiful Substrings II)](https://leetcode.cn/problems/count-beautiful-substrings-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`数论`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-beautiful-substrings-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-beautiful-substrings-ii/description/) | 源码：[JavaScript](./2949%20Count%20Beautiful%20Substrings%20II.js) · [Go](./2949%20Count%20Beautiful%20Substrings%20II.go) · [Rust](./2949%20Count%20Beautiful%20Substrings%20II.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个正整数 <code>k</code> 。</p>

<p>用 <code>vowels</code> 和 <code>consonants</code> 分别表示字符串中元音字母和辅音字母的数量。</p>

<p>如果某个字符串满足以下条件，则称其为 <strong>美丽字符串</strong> ：</p>

<ul>
	<li><code>vowels == consonants</code>，即元音字母和辅音字母的数量相等。</li>
	<li><code>(vowels * consonants) % k == 0</code>，即元音字母和辅音字母的数量的乘积能被 <code>k</code> 整除。</li>
</ul>

<p>返回字符串 <code>s</code> 中 <strong>非空美丽子字符串</strong> 的数量。</p>

<p>子字符串是字符串中的一个连续字符序列。</p>

<p>英语中的<strong> 元音字母 </strong>为 <code>'a'</code>、<code>'e'</code>、<code>'i'</code>、<code>'o'</code> 和 <code>'u'</code> 。</p>

<p>英语中的<strong> 辅音字母 </strong>为除了元音字母之外的所有字母。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "baeyh", k = 2
<strong>输出：</strong>2
<strong>解释：</strong>字符串 s 中有 2 个美丽子字符串。
- 子字符串 "b<em><strong>aeyh</strong></em>"，vowels = 2（["a","e"]），consonants = 2（["y","h"]）。
可以看出字符串 "aeyh" 是美丽字符串，因为 vowels == consonants 且 vowels * consonants % k == 0 。
- 子字符串 "<em><strong>baey</strong></em>h"，vowels = 2（["a","e"]），consonants = 2（["b","y"]）。
可以看出字符串 "baey" 是美丽字符串，因为 vowels == consonants 且 vowels * consonants % k == 0 。
可以证明字符串 s 中只有 2 个美丽子字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abba", k = 1
<strong>输出：</strong>3
<strong>解释：</strong>字符串 s 中有 3 个美丽子字符串。
- 子字符串 "<strong><em>ab</em></strong>ba"，vowels = 1（["a"]），consonants = 1（["b"]）。
- 子字符串 "ab<strong><em>ba</em></strong>"，vowels = 1（["a"]），consonants = 1（["b"]）。
- 子字符串 "<em><strong>abba</strong></em>"，vowels = 2（["a","a"]），consonants = 2（["b","b"]）。
可以证明字符串 s 中只有 3 个美丽子字符串。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "bcdf", k = 1
<strong>输出：</strong>0
<strong>解释：</strong>字符串 s 中没有美丽子字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表 + 分解质因子

> **思考**
>
> 题意与 I 相同，但 $n \le 5 \times 10^4$，枚举端点不可行。元辅音相等即前缀上「元音 $+1$、辅音 $-1$」的和相同；乘积条件 $v^2 \equiv 0 \pmod k$ 在 $v=\textit{len}/2$ 时化为长度须是某 $l$ 的倍数，其中 $l$ 由 $4k$ 的平方核决定。
>
> 扫描时把 $(i \bmod l,\ \text{前缀和})$ 丢进哈希表，相同键的历史位置都能与当前 $i$ 组成美丽子串。偏移 $n$ 避免负数下标。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> The predicate matches part I, but $n \le 5 \times 10^4$ forbids enumerating ends. Equal vowel and consonant counts means a prefix of $+1$ for a vowel and $-1$ for a consonant repeats; $v^2 \equiv 0 \pmod k$ with $v=\textit{len}/2$ forces the length to be a multiple of an $l$ derived from the square-free kernel of $4k$.
>
> Store $(i \bmod l,\ \textit{prefix})$ in a hash map; prior positions with the same key form a beautiful substring with $i$. Shifting the prefix by $n$ keeps keys nonnegative.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 k，计算循环节长度 l"]) --> A["前缀和 sum 初值偏移 n，哈希表 counter[(l-1, n)]=1"]
    A --> B["遍历下标 i：元音加 1，辅音减 1 更新 sum"]
    B --> C["构造键 key = (i mod l, sum)"]
    C --> D["ans 累加 counter[key]，并将 counter[key] 加 1"]
    D --> E{"遍历完 s?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2949 Count Beautiful Substrings II.js](./2949%20Count%20Beautiful%20Substrings%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-beautiful-substrings-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function beautifulSubstrings(s, k) {
    const l = pSqrt(k * 4);
    const n = s.length;
    let sum = n;
    let ans = 0;
    const counter = new Map();
    counter.set(l - 1 << 17 | sum, 1);
    for(let i = 0; i < n; i++){
        const char = s[i];
        const bit = AEIOU_MASK >> char.charCodeAt(0) - 'a'.charCodeAt(0) & 1;
        sum += bit * 2 - 1;
        const key = i % l << 17 | sum;
        ans += counter.get(key) || 0;
        counter.set(key, (counter.get(key) ?? 0) + 1);
    }
    return ans;
}
const AEIOU_MASK = 1065233;
function pSqrt(n) {
    let res = 1;
    for(let i = 2; i * i <= n; i++){
        let i2 = i * i;
        while(n % i2 == 0){
            res *= i;
            n /= i2;
        }
        if (n % i == 0) {
            res *= i;
            n /= i;
        }
    }
    if (n > 1) {
        res *= n;
    }
    return res;
}
```

### Go

> 源码：[2949 Count Beautiful Substrings II.go](./2949%20Count%20Beautiful%20Substrings%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-beautiful-substrings-ii/description/

func beautifulSubstrings(s string, k int) int64 {
	const aeiouMask = 1065233
	l := pSqrt(k * 4)
	n := len(s)
	sum := n
	var ans int64

	type key struct {
		rem int
		sum int
	}
	counter := make(map[key]int64)
	counter[key{l - 1, sum}] = 1

	for i := 0; i < n; i++ {
		bit := int((aeiouMask >> (s[i] - 'a')) & 1)
		sum += bit*2 - 1
		cur := key{i % l, sum}
		ans += counter[cur]
		counter[cur]++
	}
	return ans
}

func pSqrt(n int) int {
	res := 1
	for i := 2; i*i <= n; i++ {
		i2 := i * i
		for n%i2 == 0 {
			res *= i
			n /= i2
		}
		if n%i == 0 {
			res *= i
			n /= i
		}
	}
	if n > 1 {
		res *= n
	}
	return res
}
```

### Rust

> 源码：[2949 Count Beautiful Substrings II.rs](./2949%20Count%20Beautiful%20Substrings%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-beautiful-substrings-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_substrings(s: String, k: i32) -> i64 {
        fn p_sqrt(mut n: i64) -> i64 {
            let mut res = 1i64;
            let mut i = 2i64;
            while i * i <= n {
                let i2 = i * i;
                while n % i2 == 0 {
                    res *= i;
                    n /= i2;
                }
                if n % i == 0 {
                    res *= i;
                    n /= i;
                }
                i += 1;
            }
            if n > 1 {
                res *= n;
            }
            res
        }

        let l = p_sqrt(k as i64 * 4);
        let n = s.len() as i64;
        let mut sum = n;
        let mut ans = 0i64;
        let mut counter: HashMap<(i64, i64), i64> = HashMap::new();
        counter.insert((0, sum), 1);
        for (i, b) in s.bytes().enumerate() {
            let bit = i64::from(matches!(b, b'a' | b'e' | b'i' | b'o' | b'u'));
            sum += bit * 2 - 1;
            let key = ((i as i64 + 1) % l, sum);
            if let Some(&c) = counter.get(&key) {
                ans += c;
            }
            *counter.entry(key).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2949](https://leetcode.cn/problems/count-beautiful-substrings-ii/description/) · [LeetCode #2949](https://leetcode.com/problems/count-beautiful-substrings-ii/description/)。
