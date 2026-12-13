# [3844. 最长的准回文子字符串 (Longest Almost-Palindromic Substring)](https://leetcode.cn/problems/longest-almost-palindromic-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-almost-palindromic-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-almost-palindromic-substring/description/) | 源码：[JavaScript](./3844%20Longest%20Almost-Palindromic%20Substring.js) · [Go](./3844%20Longest%20Almost-Palindromic%20Substring.go) · [Rust](./3844%20Longest%20Almost-Palindromic%20Substring.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>如果一个子字符串在删除&nbsp;<strong>恰好&nbsp;</strong>一个字符后变成回文字符串，那么这个子字符串就是<strong>&nbsp;准回文串</strong>（<strong>almost-palindromic</strong>）。</p>

<p>返回一个整数，表示字符串 <code>s</code> 中最长的<strong>&nbsp;准回文串&nbsp;</strong>的长度。</p>

<p>子字符串是字符串中任意连续的、<strong>非空</strong>&nbsp;字符序列。</p>

<p>回文串是一个<strong>&nbsp;非空&nbsp;</strong>字符串，正着读和反着读都相同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abca"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>选择子字符串 <code>"<u><strong>abca</strong></u>"</code>。</p>

<ul>
	<li>删除 <code>"ab<u><strong>c</strong></u>a"</code> 中的 <code>c</code>。</li>
	<li>字符串变为 <code>"aba"</code>，它是一个回文串。</li>
	<li>因此，<code>"abca"</code> 是准回文串。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abba"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>选择子字符串 <code>"<u><strong>abba</strong></u>"</code>。</p>

<ul>
	<li>删除 <code>"a<u><strong>b</strong></u>ba"</code> 中的 <code>b</code>。</li>
	<li>字符串变为 <code>"aba"</code>，它是一个回文串。</li>
	<li>因此，<code>"abba"</code> 是准回文串。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "zzabba"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>选择子字符串 <code>"z<u><strong>zabba</strong></u>"</code>。</p>

<ul>
	<li>删除 <code>"<u><strong>z</strong></u>abba"</code> 中的 <code>z</code>。</li>
	<li>字符串变为 <code>"abba"</code>，它是一个回文串。</li>
	<li>因此，<code>"zabba"</code> 是准回文串。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 2500</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举回文串的中间位置

> **思考**
>
> 准回文指删恰好一个字符后成为回文。 $n \le 2500$，枚举子串再验证为立方。
>
> 普通回文由中心扩展得到；准回文相当于在一次失配处跳过左或右一端，再继续扩展。
>
> 枚举中心 $(i,i)$ 与 $(i,i+1)$，先扩到第一处不等，再分别跳过左侧或右侧各扩一次，取能覆盖的最长长度（不超过 $n$）。
>
> 每个中心 $O(n)$，总 $O(n^2)$。

不妨记字符串 $s$ 的长度为 $n$。

我们定义一个函数 $f(l, r)$，表示计算以 $l$ 和 $r$ 开始向字符串的两边扩展，并且删除一个字符的情况下，能得到的最长准回文子串的长度。

在函数 $f(l, r)$ 中，我们首先向两边扩展，直到不满足 $l \geq 0$ 以及 $r \lt n$ 和 $s[l] = s[r]$。此时，我们可以选择跳过 $l$ 或者跳过 $r$。如果跳过 $l$，那么我们就相当于从 $(l - 1, r)$ 继续向两边扩展；如果跳过 $r$，那么我们就相当于从 $(l, r + 1)$ 继续向两边扩展。我们分别计算这两种情况能得到的最长准回文子串的长度，并取其中的最大值。注意，最长准回文子串的长度不能超过 $n$。

最后，我们枚举回文串的中间位置 $i$，分别计算以 $(i, i)$ 和 $(i, i + 1)$ 开始向两边扩展，并且删除一个字符的情况下，能得到的最长准回文子串的长度，并取其中的最大值。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate the Center Position of the Palindrome

> **Thinking**
>
> An almost-palindrome becomes a palindrome after deleting exactly one character. $n \le 2500$ makes a cubic check of all substrings too heavy.
>
> Ordinary palindromes expand from a center; an almost-palindrome skips the left or the right index at the first mismatch and continues.
>
> Enumerate centers $(i,i)$ and $(i,i+1)$, expand to the first mismatch, then skip left or right once more, taking the longest cover (at most $n$).
>
> Each center is $O(n)$, overall $O(n^2)$.

Let's denote the length of string $s$ as $n$.

We define a function $f(l, r)$, which represents calculating the length of the longest almost-palindromic substring that can be obtained by starting from $l$ and $r$, expanding towards both sides of the string, and deleting one character.

In the function $f(l, r)$, we first expand towards both sides until the conditions $l \geq 0$, $r \lt n$, and $s[l] = s[r]$ are no longer satisfied. At this point, we can choose to skip $l$ or skip $r$. If we skip $l$, then we continue to expand from $(l - 1, r)$ towards both sides; if we skip $r$, then we continue to expand from $(l, r + 1)$ towards both sides. We calculate the length of the longest almost-palindromic substring for both cases and take the maximum value. Note that the length of the longest almost-palindromic substring cannot exceed $n$.

Finally, we enumerate the center position $i$ of the palindrome, and calculate the length of the longest almost-palindromic substring obtained by starting from $(i, i)$ and $(i, i + 1)$, expanding towards both sides, and deleting one character, taking the maximum value among them.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["枚举奇偶回文中心 (i, i) 与 (i, i + 1)"]
    A --> B["向外扩展直至首对不匹配下标 (l, r)"]
    B --> C["分两条分支尝试跳过左侧 l 或跳过右侧 r 继续扩展"]
    C --> D["取两条分支扩展覆盖的最大长度并与 n 取 min"]
    D --> E["更新全局最长准回文长度 ans"]
    E --> A
    A -->|"中心枚举完毕"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3844 Longest Almost-Palindromic Substring.js](./3844%20Longest%20Almost-Palindromic%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-almost-palindromic-substring/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function almostPalindromic(s) {
    const n = s.length;
    const f = (l, r)=>{
        while(l >= 0 && r < n && s[l] === s[r]){
            l--;
            r++;
        }
        let l1 = l - 1, r1 = r;
        let l2 = l, r2 = r + 1;
        while(l1 >= 0 && r1 < n && s[l1] === s[r1]){
            l1--;
            r1++;
        }
        while(l2 >= 0 && r2 < n && s[l2] === s[r2]){
            l2--;
            r2++;
        }
        return Math.min(n, Math.max(r1 - l1 - 1, r2 - l2 - 1));
    };
    let ans = 0;
    for(let i = 0; i < n; i++){
        ans = Math.max(ans, f(i, i));
        ans = Math.max(ans, f(i, i + 1));
    }
    return ans;
}
```

### Go

> 源码：[3844 Longest Almost-Palindromic Substring.go](./3844%20Longest%20Almost-Palindromic%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/longest-almost-palindromic-substring/description/

func almostPalindromic(s string) int {
	n := len(s)

	f := func(l, r int) int {
		for l >= 0 && r < n && s[l] == s[r] {
			l--
			r++
		}

		l1, r1 := l-1, r
		l2, r2 := l, r+1

		for l1 >= 0 && r1 < n && s[l1] == s[r1] {
			l1--
			r1++
		}
		for l2 >= 0 && r2 < n && s[l2] == s[r2] {
			l2--
			r2++
		}
		return min(n, max(r1-l1-1, r2-l2-1))
	}

	ans := 0
	for i := 0; i < n; i++ {
		ans = max(ans, f(i, i), f(i, i+1))
	}
	return ans
}
```

### Rust

> 源码：[3844 Longest Almost-Palindromic Substring.rs](./3844%20Longest%20Almost-Palindromic%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-almost-palindromic-substring/description/

impl Solution {
    pub fn almost_palindromic(s: String) -> i32 {
        let b = s.as_bytes();
        let n = b.len() as isize;

        let expand = |mut l: isize, mut r: isize| -> isize {
            while l >= 0 && r < n && b[l as usize] == b[r as usize] {
                l -= 1;
                r += 1;
            }
            let (mut l1, mut r1) = (l - 1, r);
            while l1 >= 0 && r1 < n && b[l1 as usize] == b[r1 as usize] {
                l1 -= 1;
                r1 += 1;
            }
            let (mut l2, mut r2) = (l, r + 1);
            while l2 >= 0 && r2 < n && b[l2 as usize] == b[r2 as usize] {
                l2 -= 1;
                r2 += 1;
            }
            n.min((r1 - l1 - 1).max(r2 - l2 - 1))
        };

        let mut ans = 0;
        for i in 0..n {
            ans = ans.max(expand(i, i)).max(expand(i, i + 1));
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3844](https://leetcode.cn/problems/longest-almost-palindromic-substring/description/) · [LeetCode #3844](https://leetcode.com/problems/longest-almost-palindromic-substring/description/)。
