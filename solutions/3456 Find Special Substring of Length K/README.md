# [3456. 找出长度为 K 的特殊子字符串 (Find Special Substring of Length K)](https://leetcode.cn/problems/find-special-substring-of-length-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-special-substring-of-length-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-special-substring-of-length-k/description/) | 源码：[JavaScript](./3456%20Find%20Special%20Substring%20of%20Length%20K.js) · [Go](./3456%20Find%20Special%20Substring%20of%20Length%20K.go) · [Rust](./3456%20Find%20Special%20Substring%20of%20Length%20K.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>判断是否存在一个长度&nbsp;<strong>恰好&nbsp;</strong>为 <code>k</code> 的子字符串，该子字符串需要满足以下条件：</p>

<ol>
	<li>该子字符串&nbsp;<strong>只包含一个唯一字符</strong>（例如，<code>"aaa"</code> 或 <code>"bbb"</code>）。</li>
	<li>如果该子字符串的&nbsp;<strong>前面&nbsp;</strong>有字符，则该字符必须与子字符串中的字符不同。</li>
	<li>如果该子字符串的&nbsp;<strong>后面&nbsp;</strong>有字符，则该字符也必须与子字符串中的字符不同。</li>
</ol>

<p>如果存在这样的子串，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p><strong>子字符串&nbsp;</strong>是字符串中的连续、非空字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aaabaaa", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<p>子字符串 <code>s[4..6] == "aaa"</code> 满足条件：</p>

<ul>
	<li>长度为 3。</li>
	<li>所有字符相同。</li>
	<li>子串 <code>"aaa"</code> 前的字符是 <code>'b'</code>，与 <code>'a'</code> 不同。</li>
	<li>子串 <code>"aaa"</code> 后没有字符。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<p>不存在长度为 2 、仅由一个唯一字符组成且满足所有条件的子字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 特殊子串是长度为 $k$ 的整段相同字符，且不能只是更长相同段的一部分。 $|s|\le 100$，按段扫描即可。
>
> 若滑窗只看长度为 $k$ 的窗口，两端同字符时会把更长段误判为合法。
>
> 双指针找出每一段连续相同字符，当且仅当段长恰好为 $k$ 时返回真。

题目相当于要我们找出每一段连续的相同字符，然后判断是否存在一段长度为 $k$ 的子字符串，若存在则返回 $\textit{true}$，否则返回 $\textit{false}$。

我们可以用双指针 $l$ 和 $r$ 来遍历字符串 $s$，当 $s[l] = s[r]$ 时， $r$ 向右移动，直到 $s[r] \neq s[l]$，此时判断 $r - l$ 是否等于 $k$，若等于则返回 $\textit{true}$，否则 $l$ 移动到 $r$ 继续遍历。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A special substring is a run of one letter whose length is exactly $k$, not a piece of a longer run. $|s|\le 100$, so a run-length scan is enough.
>
> A window of length $k$ would accept a slice of a longer identical run when both ends match.
>
> Two pointers isolate each constant run and succeed only when the run length equals $k$.

The problem essentially asks us to find each segment of consecutive identical characters and then determine if there exists a substring of length $k$. If such a substring exists, return $\textit{true}$; otherwise, return $\textit{false}$.

We can use two pointers $l$ and $r$ to traverse the string $s$. When $s[l] = s[r]$, move $r$ to the right until $s[r] \neq s[l]$. At this point, check if $r - l$ equals $k$. If it does, return $\textit{true}$; otherwise, move $l$ to $r$ and continue traversing.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["初始化左指针 l = 0"]
    A --> B{"l 小于 n?"}
    B -->|"否"| C(["返回 false"])
    B -->|"是"| D["右指针 r 向右扩展至首个 s[r] ≠ s[l]"]
    D --> E{"连续相同段长 r - l == k?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| G["令 l = r 继续扫描下一段"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3456 Find Special Substring of Length K.js](./3456%20Find%20Special%20Substring%20of%20Length%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-special-substring-of-length-k/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
function hasSpecialSubstring(s, k) {
    const n = s.length;
    for(let l = 0; l < n;){
        let r = l + 1;
        while(r < n && s[r] === s[l]){
            r++;
        }
        if (r - l === k) {
            return true;
        }
        l = r;
    }
    return false;
}
```

### Go

> 源码：[3456 Find Special Substring of Length K.go](./3456%20Find%20Special%20Substring%20of%20Length%20K.go)

```go
// @desc see:https://leetcode.com/problems/find-special-substring-of-length-k/description/

func hasSpecialSubstring(s string, k int) bool {
	n := len(s)
	for l := 0; l < n; {
		r := l + 1
		for r < n && s[r] == s[l] {
			r++
		}
		if r-l == k {
			return true
		}
		l = r
	}
	return false
}
```

### Rust

> 源码：[3456 Find Special Substring of Length K.rs](./3456%20Find%20Special%20Substring%20of%20Length%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/find-special-substring-of-length-k/description/

impl Solution {
    pub fn has_special_substring(s: String, k: i32) -> bool {
        let mut prev = 0;
        let mut length = 0;

        for c in s.bytes() {
            if c == prev {
                length += 1;
            } else if length == k {
                return true;
            } else {
                prev = c;
                length = 1;
            }
        }

        length == k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3456](https://leetcode.cn/problems/find-special-substring-of-length-k/description/) · [LeetCode #3456](https://leetcode.com/problems/find-special-substring-of-length-k/description/)。
