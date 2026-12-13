# [3088. 使字符串反回文 (Make String Anti-palindrome) 🔒](https://leetcode.cn/problems/make-string-anti-palindrome/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/make-string-anti-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-string-anti-palindrome/description/) | 源码：[JavaScript](./3088%20Make%20String%20Anti-palindrome.js) · [Go](./3088%20Make%20String%20Anti-palindrome.go) · [Rust](./3088%20Make%20String%20Anti-palindrome.rs)

## 题目描述

<p>我们称一个长度为偶数的字符串&nbsp;<code>s</code>&nbsp;为&nbsp;<strong>反回文</strong>&nbsp;的，如果对于每一个下标&nbsp;<code>0 &lt;= i &lt; n</code>&nbsp;，<code>s[i] != s[n - i - 1]</code>。</p>

<p>给定一个字符串&nbsp;<code>s</code>，你需要进行&nbsp;<strong>任意</strong> 次（包括 0）操作使&nbsp;<code>s</code>&nbsp;成为 <strong>反回文。</strong></p>

<p>在一次操作中，你可以选择&nbsp;<code>s</code>&nbsp;中的两个字符并且交换它们。</p>

<p>返回结果字符串。如果有多个字符串符合条件，返回 <span data-keyword="lexicographically-smaller-string">字典序最小</span> 的那个。如果它不能成为一个反回文，返回&nbsp;<code>"-1"</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "abca"</span></p>

<p><strong>输出：</strong><span class="example-io">"aabc"</span></p>

<p><strong>解释：</strong></p>

<p><code>"aabc"</code> 是一个反回文字符串，因为 <code>s[0] != s[3]</code> 并且&nbsp;<code>s[1] != s[2]</code>。同时，它也是 <code>"abca"</code>&nbsp;的一个重排。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "abba"</span></p>

<p><b>输出：</b><span class="example-io">"aabb"</span></p>

<p><b>解释：</b></p>

<p><code>"aabb"</code>&nbsp;是一个反回文字符串，因为&nbsp;<code>s[0] != s[3]</code>&nbsp;并且&nbsp;<code>s[1] != s[2]</code>。同时，它也是&nbsp;<code>"abba"</code>&nbsp;的一个重排。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "cccd"</span></p>

<p><strong>输出：</strong><span class="example-io">"-1"</span></p>

<p><strong>解释：</strong></p>

<p>你可以发现无论你如何重排&nbsp;<code>"cccd"</code>&nbsp;的字符，都有&nbsp;<code>s[0] == s[3]</code>&nbsp;或&nbsp;<code>s[1] == s[2]</code>。所以它不能形成一个反回文字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s.length % 2 == 0</code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 反回文要求 $s[i] \ne s[n-1-i]$，并在所有可达串中取字典序最小。 $n$ 为偶数且 $\le 10^5$。
>
> 字典序最小先把字符排序。若中缝两侧已经不同，则整串对位也不同；若中缝相同，说明后半有一段与前半对称冲突，需把后半中更靠后的不同字母换到中缝一带。
>
> 排序后若 $s[m]=s[m-1]$，从后半找到下一段不同字母，与中缝起的对称位置交换；换尽仍冲突则无解。

题目要求我们将字符串 $s$ 变成字典序最小的反回文字符串，我们不妨先对字符串 $s$ 进行排序。

接下来，我们只需要比较中间的两个字符 $s[m]$ 和 $s[m-1]$ 是否相等，如果相等，我们就在后半部分找到第一个不等于 $s[m]$ 的字符 $s[i]$，用一个指针 $j$ 指向 $m$，然后交换 $s[i]$ 和 $s[j]$。如果找不到这样的字符 $s[i]$，说明字符串 $s$ 无法变成反回文字符串，返回 `"1"`。否则，执行交换操作，并向右移动 $i$ 和 $j$，比较 $s[j]$ 和 $s[n-j-1]$ 是否相等，如果相等，继续执行交换操作，直到 $i$ 超出字符串长度。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> An anti-palindrome has $s[i] \ne s[n-1-i]$, and we want the lexicographically smallest reachable string. $n$ is even and at most $10^5$.
>
> Sorting yields the smallest sequence. If the two middle characters already differ, every mirrored pair differs as well; if they are equal, a run in the second half collides with the first and must be swapped with a later different letter.
>
> After sorting, when $s[m]=s[m-1]$ we find the next distinct letter in the second half and swap it onto the conflicting middle positions; exhausting that letter means impossible.

The problem asks us to transform the string $s$ into the lexicographically smallest non-palindrome string. We might as well sort the string $s$ first.

Next, we only need to compare whether the two middle characters $s[m]$ and $s[m-1]$ are equal. If they are equal, we find the first character $s[i]$ in the second half that is not equal to $s[m]$, use a pointer $j$ to point to $m$, and then swap $s[i]$ and $s[j]$. If we can't find such a character $s[i]$, it means that the string $s$ cannot be transformed into a non-palindrome string, return `"1"`. Otherwise, perform the swap operation, move $i$ and $j$ to the right, compare whether $s[j]$ and $s[n-j-1]$ are equal, if they are equal, continue to perform the swap operation until $i$ exceeds the length of the string.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度字符串 s"]) --> A["字符升序排列并令中点 m = n/2"]
    A --> B{"cs[m] 等于 cs[m-1]?"}
    B -->|"否"| Z(["直接返回当前字符串"])
    B -->|"是"| C["向后寻找首个不同字符位置 i"]
    C --> D["从 j = m 起检查对称冲突 cs[j] = cs[n-1-j]"]
    D --> E{"i 是否越界 ≥ n?"}
    E -->|"是"| F(["无解返回 -1"])
    E -->|"否"| G["交换 cs[j] 与 cs[i] 并推进双指针"]
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3088 Make String Anti-palindrome.js](./3088%20Make%20String%20Anti-palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-string-anti-palindrome/description/
 */

function makeAntiPalindrome(s) {
    const cs = s.split('').sort();
    const n = cs.length;
    const m = n >> 1;
    if (cs[m] === cs[m - 1]) {
        let i = m;
        for(; i < n && cs[i] === cs[i - 1]; i++);
        for(let j = m; j < n && cs[j] === cs[n - j - 1]; ++i, ++j){
            if (i >= n) {
                return '-1';
            }
            [cs[j], cs[i]] = [
                cs[i],
                cs[j]
            ];
        }
    }
    return cs.join('');
}
```

### Go

> 源码：[3088 Make String Anti-palindrome.go](./3088%20Make%20String%20Anti-palindrome.go)

```go
// @desc see:https://leetcode.com/problems/make-string-anti-palindrome/description/

func makeAntiPalindrome(s string) string {
	cs := []byte(s)
	sort.Slice(cs, func(i, j int) bool { return cs[i] < cs[j] })
	n := len(cs)
	m := n / 2
	if cs[m] == cs[m-1] {
		i := m
		for i < n && cs[i] == cs[i-1] {
			i++
		}
		for j := m; j < n && cs[j] == cs[n-j-1]; i, j = i+1, j+1 {
			if i >= n {
				return "-1"
			}
			cs[i], cs[j] = cs[j], cs[i]
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[3088 Make String Anti-palindrome.rs](./3088%20Make%20String%20Anti-palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/make-string-anti-palindrome/description/

impl Solution {
    pub fn make_anti_palindrome(s: String) -> String {
        let mut cs = s.into_bytes();
        cs.sort_unstable();
        let n = cs.len();
        let m = n / 2;
        if m > 0 && cs[m] == cs[m - 1] {
            let mut i = m;
            while i < n && cs[i] == cs[i - 1] {
                i += 1;
            }
            let mut j = m;
            while j < n && cs[j] == cs[n - j - 1] {
                if i >= n {
                    return "-1".to_string();
                }
                cs.swap(i, j);
                i += 1;
                j += 1;
            }
        }
        String::from_utf8(cs).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3088](https://leetcode.cn/problems/make-string-anti-palindrome/description/) · [LeetCode #3088](https://leetcode.com/problems/make-string-anti-palindrome/description/)。
