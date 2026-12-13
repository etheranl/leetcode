# [3734. 大于目标字符串的最小字典序回文排列 (Lexicographically Smallest Palindromic Permutation Greater Than Target)](https://leetcode.cn/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/) | 源码：[JavaScript](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.js) · [Go](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.go) · [Rust](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.rs)

## 题目描述

<p>给你两个长度均为 <code>n</code> 的字符串 <code>s</code> 和目标字符串&nbsp;<code>target</code>，它们都由小写英文字母组成。</p>

<p>返回&nbsp;<strong><span data-keyword="lexicographically-smaller-string">字典序&nbsp;</span>最小的字符串&nbsp;</strong>，该字符串&nbsp;<strong>既&nbsp;</strong>是&nbsp;<code>s</code> 的一个&nbsp;<strong><span data-keyword="palindrome-string">回文</span> <span data-keyword="permutation">排列</span>&nbsp;</strong>，<strong>又</strong>是字典序&nbsp;<strong>严格&nbsp;</strong>大于 <code>target</code> 的。如果不存在这样的排列，则返回一个空字符串。</p>

<p>如果字符串 <code>a</code> 和字符串 <code>b</code> 长度相同，在它们首次出现不同的位置上，字符串 <code>a</code> 处的字母在字母表中的顺序晚于字符串 <code>b</code> 处的对应字母，则字符串 <code>a</code> 在&nbsp;<strong>字典序上严格大于&nbsp;</strong>字符串 <code>b</code>。</p>

<p><strong>排列&nbsp;</strong>是指对字符串中所有字符的重新排列。</p>

<p>如果一个字符串从前向后读和从后向前读都一样，则该字符串是&nbsp;<strong>回文&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "baba", target = "abba"</span></p>

<p><strong>输出：</strong><span class="example-io">"baab"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 的回文排列（按字典序）是 <code>"abba"</code> 和 <code>"baab"</code>。</li>
	<li>字典序最小的、且严格大于 <code>target</code> 的排列是 <code>"baab"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "baba", target = "bbaa"</span></p>

<p><strong>输出：</strong><span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s</code> 的回文排列（按字典序）是 <code>"abba"</code> 和 <code>"baab"</code>。</li>
	<li>它们中没有一个在字典序上严格大于 <code>target</code>。因此，答案是 <code>""</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "abc", target = "abb"</span></p>

<p><strong>输出：</strong><span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 没有回文排列。因此，答案是 <code>""</code>。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "aac", target = "abb"</span></p>

<p><strong>输出：</strong><span class="example-io">"aca"</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>s</code> 唯一的回文排列是 <code>"aca"</code>。</li>
	<li><code>"aca"</code> 在字典序上严格大于 <code>target</code>。因此，答案是 <code>"aca"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length == target.length &lt;= 300</code></li>
	<li><code>s</code> 和 <code>target</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 回文排列由左半段与至多一个奇数中心唯一决定；奇数频次超过 $1$ 则无解。所求是严格大于 $\textit{target}$ 的最小回文，于是对左半段做与下一排列相同的贪心：尽量匹配 $\textit{target}$ 的前半，再从分歧位换成更大字母，右侧由左半镜像得到。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A palindromic permutation is determined by its left half and at most one odd center; more than one odd frequency is impossible. We want the smallest palindrome strictly larger than $\textit{target}$, so the left half is built like the next permutation: match the first half of $\textit{target}$ as far as possible, raise the first feasible position, and mirror the left half to the right.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 target"]) --> A["统计字母频次 freq，检查奇数字符数 odd"]
    A --> B{"odd 大于 1?"}
    B -->|"是"| C(["无法构成回文，返回空串"])
    B -->|"否"| D["确定中心字符 middle，各字母频次减半得到左半库存"]
    D --> E["对左半段贪心匹配 target 前半并留出增大位"]
    E --> F{"成功构造合法左半?"}
    F -->|"是"| G["按左半 + middle + 反转左半拼成回文"]
    G --> Z(["返回最小更大回文串"])
    F -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3734 Lexicographically Smallest Palindromic Permutation Greater Than Target.js](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexPalindromicPermutation = function(s, target) {
    const n = s.length;
    const freq = new Int32Array(26);
    for (let i = 0; i < n; i++) freq[s.charCodeAt(i) - 97]++;

    let odd = 0;
    let middle = '';
    for (let i = 0; i < 26; i++) {
        if (freq[i] & 1) {
            odd++;
            middle = String.fromCharCode(97 + i);
        }
    }
    if (odd > 1) return '';

    const build = (left) => {
        const right = left.split('').reverse().join('');
        return (n & 1) ? left + middle + right : left + right;
    };

    const halfLen = n >> 1;
    const rem = new Int32Array(26);
    for (let i = 0; i < 26; i++) rem[i] = freq[i] >> 1;

    let matched = 0;
    for (let i = 0; i < halfLen; i++) {
        const c = target.charCodeAt(i) - 97;
        if (rem[c] === 0) break;
        rem[c]--;
        matched++;
    }

    if (matched === halfLen) {
        const cand = build(target.slice(0, halfLen));
        if (cand > target) return cand;
        if (halfLen === 0) return '';
        rem[target.charCodeAt(halfLen - 1) - 97]++;
        matched = halfLen - 1;
    }

    for (let pos = matched; pos >= 0; pos--) {
        const tc = target.charCodeAt(pos) - 97;
        for (let c = tc + 1; c < 26; c++) {
            if (rem[c] === 0) continue;
            rem[c]--;
            let left = target.slice(0, pos) + String.fromCharCode(97 + c);
            for (let x = 0; x < 26; x++) {
                if (rem[x] > 0) left += String.fromCharCode(97 + x).repeat(rem[x]);
            }
            return build(left);
        }
        if (pos > 0) rem[target.charCodeAt(pos - 1) - 97]++;
    }
    return '';
};
```

### Go

> 源码：[3734 Lexicographically Smallest Palindromic Permutation Greater Than Target.go](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/

func lexPalindromicPermutation(s string, target string) string {
	build := func(left string, middle byte, n int) string {
		b := []byte(left)
		for i, j := 0, len(b)-1; i < j; i, j = i+1, j-1 {
			b[i], b[j] = b[j], b[i]
		}
		right := string(b)
		if n%2 == 1 {
			return left + string(middle) + right
		}
		return left + right
	}

	n := len(s)
	freq := make([]int, 26)
	for i := 0; i < n; i++ {
		freq[s[i]-'a']++
	}
	odd := 0
	var middle byte
	for i, v := range freq {
		if v%2 == 1 {
			odd++
			middle = byte('a' + i)
		}
	}
	if odd > 1 {
		return ""
	}
	half := make([]int, 26)
	for i, v := range freq {
		half[i] = v / 2
	}
	halfLen := n / 2
	targetHalf := target[:halfLen]
	remaining := append([]int(nil), half...)
	matched := 0
	for i := 0; i < halfLen; i++ {
		x := int(targetHalf[i] - 'a')
		if remaining[x] == 0 {
			break
		}
		remaining[x]--
		matched++
	}
	if matched == halfLen {
		cand := build(targetHalf, middle, n)
		if cand > target {
			return cand
		}
	}
	last := matched
	if matched == halfLen {
		last = halfLen - 1
	}
	for pos := last; pos >= 0; pos-- {
		rem := append([]int(nil), half...)
		valid := true
		for i := 0; i < pos; i++ {
			x := int(targetHalf[i] - 'a')
			if rem[x] == 0 {
				valid = false
				break
			}
			rem[x]--
		}
		if !valid {
			continue
		}
		targetChar := int(targetHalf[pos] - 'a')
		for c := targetChar + 1; c < 26; c++ {
			if rem[c] == 0 {
				continue
			}
			left := targetHalf[:pos] + string(byte('a'+c))
			rem[c]--
			for x := 0; x < 26; x++ {
				for rem[x] > 0 {
					left += string(byte('a' + x))
					rem[x]--
				}
			}
			cand := build(left, middle, n)
			if cand > target {
				return cand
			}
			rem = append([]int(nil), half...)
			for i := 0; i < pos; i++ {
				rem[targetHalf[i]-'a']--
			}
		}
	}
	return ""
}
```

### Rust

> 源码：[3734 Lexicographically Smallest Palindromic Permutation Greater Than Target.rs](./3734%20Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/

impl Solution {
    pub fn lex_palindromic_permutation(s: String, target: String) -> String {
        let mut freq = [0usize; 26];
        s.bytes().for_each(|ch| freq[(ch - b'a') as usize] += 1);
        if freq.iter().filter(|&&cnt| cnt & 1 != 0).count() > 1 {
            return String::new();
        }
        let mid = freq.iter().position(|cnt| cnt & 1 != 0);
        freq.iter_mut().for_each(|cnt| *cnt /= 2);
        let mut ans = s.into_bytes();
        let tgt = target.as_bytes();
        let half = ans.len() / 2;
        let make = |buf: &mut [u8]| {
            if let Some(ch) = mid {
                buf[half] = b'a' + ch as u8;
            }
            let len = buf.len();
            for idx in 0..half {
                let ch = buf[idx];
                buf[len - 1 - idx] = ch;
            }
        };
        let mut pos = 0;
        while pos < half {
            let ch = (tgt[pos] - b'a') as usize;
            if freq[ch] == 0 {
                break;
            }
            ans[pos] = tgt[pos];
            freq[ch] -= 1;
            pos += 1;
        }
        if pos == half {
            make(&mut ans);
            if ans.as_slice() > tgt {
                return String::from_utf8(ans).unwrap();
            }
        }
        loop {
            if pos < half {
                let min = (tgt[pos] - b'a' + 1) as usize;
                if let Some(ch) = (min..26).find(|&ch| freq[ch] != 0) {
                    ans[pos] = b'a' + ch as u8;
                    freq[ch] -= 1;
                    let mut dst = pos + 1;
                    for (ch, &cnt) in freq.iter().enumerate() {
                        for off in 0..cnt {
                            ans[dst + off] = b'a' + ch as u8;
                        }
                        dst += cnt;
                    }
                    make(&mut ans);
                    return String::from_utf8(ans).unwrap();
                }
            }
            if pos == 0 {
                return String::new();
            }
            pos -= 1;
            freq[(tgt[pos] - b'a') as usize] += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3734](https://leetcode.cn/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/) · [LeetCode #3734](https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/)。
