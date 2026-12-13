# [1163. 按字典序排在最后的子串 (Last Substring in Lexicographical Order)](https://leetcode.cn/problems/last-substring-in-lexicographical-order/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`Lyndon 分解`
>
> [力扣中文题面](https://leetcode.cn/problems/last-substring-in-lexicographical-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-substring-in-lexicographical-order/description/) | 源码：[JavaScript](./1163%20Last%20Substring%20in%20Lexicographical%20Order.js) · [Go](./1163%20Last%20Substring%20in%20Lexicographical%20Order.go) · [Rust](./1163%20Last%20Substring%20in%20Lexicographical%20Order.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，找出它的所有子串并按字典序排列，返回排在最后的那个子串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abab"
<strong>输出：</strong>"bab"
<strong>解释：</strong>我们可以找出 7 个子串 ["a", "ab", "aba", "abab", "b", "ba", "bab"]。按字典序排在最后的子串是 "bab"。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcode"
<strong>输出：</strong>"tcode"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 4 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅含有小写英文字符。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 字典序最大的子串必是某个后缀，枚举全部后缀再比较为平方级。双指针 $i$、 $j$ 分别指向当前最优后缀与候选后缀，用 $k$ 比较对应字符：相等则延伸；候选更大则把 $i$ 跳过已比较的一段；最优更大则同样跳过 $j$。被跳过的起点不可能更优，从而线性找到最大后缀。

我们注意到，如果一个子串从位置 $i$ 开始，那么字典序最大的子串一定是 $s[i,..n-1]$，即从位置 $i$ 开始的最长后缀。因此，我们只需要找出字典序最大的后缀子串即可。

我们使用双指针 $i$ 和 $j$，其中指针 $i$ 指向当前字典序最大的子串的起始位置，指针 $j$ 指向当前考虑的子串的起始位置。另外，用一个变量 $k$ 记录当前比较到的位置。初始时 $i = 0$, $j=1$, $k=0$。

每一次，我们比较 $s[i+k]$ 和 $s[j+k]$：

如果 $s[i + k] = s[j + k]$，说明 $s[i,..i+k]$ 和 $s[j,..j+k]$ 相同，我们将 $k$ 加 $1$，继续比较 $s[i+k]$ 和 $s[j+k]$；

如果 $s[i + k] \lt s[j + k]$，说明 $s[j,..j+k]$ 的字典序更大。此时，我们更新 $i = i + k + 1$，并将 $k$ 重置为 $0$。如果此时 $i \geq j$，那么我们将指针 $j$ 更新为 $i + 1$，即 $j = i + 1$。这里我们跳过了以 $s[i,..,i+k]$ 为起始位置的所有后缀子串，因为它们的字典序一定小于对应的 $s[j,..,j+k]$ 为起始位置的后缀子串。

同理，如果 $s[i + k] \gt s[j + k]$，说明 $s[i,..,i+k]$ 的字典序更大。此时，我们更新 $j = j + k + 1$，并将 $k$ 重置为 $0$。这里我们跳过了以 $s[j,..,j+k]$ 为起始位置的所有后缀子串，因为它们的字典序一定小于对应的 $s[i,..,i+k]$ 为起始位置的后缀子串。

最后，我们返回以 $i$ 为起始位置的后缀子串即可，即 $s[i,..,n-1]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two pointers

> **Thinking**
>
> The lexicographically last substring is some suffix; comparing every suffix is quadratic. Pointers $i$ and $j$ mark the current best and a candidate, with $k$ comparing characters: equal extends $k$; a better candidate jumps $i$ over the compared span; a worse candidate jumps $j$. Skipped starts cannot win, so the best suffix is found in linear time.

We notice that if a substring starts from position $i$, then the largest substring with the largest dictionary order must be $s[i,..n-1]$, which is the longest suffix starting from position $i$. Therefore, we only need to find the largest suffix substring.

We use two pointers $i$ and $j$, where pointer $i$ points to the starting position of the current largest substring with the largest dictionary order, and pointer $j$ points to the starting position of the current substring being considered. In addition, we use a variable $k$ to record the current position being compared. Initially, $i = 0$, $j=1$, $k=0$.

Each time, we compare $s[i+k]$ and $s[j+k]$:

If $s[i + k] = s[j + k]$, it means that $s[i,..i+k]$ and $s[j,..j+k]$ are the same, and we add $k$ by $1$ and continue to compare $s[i+k]$ and $s[j+k]$;

If $s[i + k] \lt s[j + k]$, it means that the dictionary order of $s[j,..j+k]$ is larger. At this time, we update $i = i + k + 1$, and reset $k$ to $0$. If $i \geq j$ at this time, we update pointer $j$ to $i + 1$, that is, $j = i + 1$. Here we skip all suffix substrings with $s[i,..,i+k]$ as the starting position, because their dictionary orders are smaller than the suffix substrings with $s[j,..,j+k]$ as the starting position.

Similarly, if $s[i + k] \gt s[j + k]$, it means that the dictionary order of $s[i,..,i+k]$ is larger. At this time, we update $j = j + k + 1$ and reset $k$ to $0$. Here we skip all suffix substrings with $s[j,..,j+k]$ as the starting position, because their dictionary orders are smaller than the suffix substrings with $s[i,..,i+k]$ as the starting position.

Finally, we return the suffix substring starting from $i$, that is, $s[i,..,n-1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化双指针 i=0, j=1, 比较偏移 k=0"]
    A --> B{"j + k 小于 n?"}
    B -->|"是"| C{"比较 s[i+k] 与 s[j+k]"}
    C -->|"相等"| D["偏移 k 自增 1"]
    C -->|"s[i+k] 小"| E["跳过 i+=k+1, 重置 k=0, 若 i≥j 则 j=i+1"]
    C -->|"s[i+k] 大"| F["跳过 j+=k+1, 重置 k=0"]
    D --> B
    E --> B
    F --> B
    B -->|"否"| Z(["返回最大后缀 s.slice(i)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1163 Last Substring in Lexicographical Order.js](./1163%20Last%20Substring%20in%20Lexicographical%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-substring-in-lexicographical-order/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function lastSubstring(s) {
    const n = s.length;
    let i = 0;
    for(let j = 1, k = 0; j + k < n;){
        if (s[i + k] === s[j + k]) {
            ++k;
        } else if (s[i + k] < s[j + k]) {
            i += k + 1;
            k = 0;
            if (i >= j) {
                j = i + 1;
            }
        } else {
            j += k + 1;
            k = 0;
        }
    }
    return s.slice(i);
}
```

### Go

> 源码：[1163 Last Substring in Lexicographical Order.go](./1163%20Last%20Substring%20in%20Lexicographical%20Order.go)

```go
// @desc see:https://leetcode.com/problems/last-substring-in-lexicographical-order/description/

func lastSubstring(s string) string {
	i, n := 0, len(s)
	for j, k := 1, 0; j+k < n; {
		if s[i+k] == s[j+k] {
			k++
		} else if s[i+k] < s[j+k] {
			i += k + 1
			k = 0
			if i >= j {
				j = i + 1
			}
		} else {
			j += k + 1
			k = 0
		}
	}
	return s[i:]
}
```

### Rust

> 源码：[1163 Last Substring in Lexicographical Order.rs](./1163%20Last%20Substring%20in%20Lexicographical%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/last-substring-in-lexicographical-order/description/

use std::cmp::Ordering;

impl Solution {
    pub fn last_substring(s: String) -> String {
        let bytes = s.as_bytes();
        let mut best_start = 0;
        let mut start = 1;
        let mut length = 0;

        while let Some(&c) = bytes.get(start + length) {
            match c.cmp(&bytes[best_start + length]) {
                Ordering::Less => {
                    start += length + 1;
                    length = 0;
                }
                Ordering::Equal => length += 1,
                Ordering::Greater => {
                    best_start = start.max(best_start + length + 1);
                    start = best_start + 1;
                    length = 0;
                }
            }
        }

        let mut result = s;

        result.replace_range(..best_start, "");

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1163](https://leetcode.cn/problems/last-substring-in-lexicographical-order/description/) · [LeetCode #1163](https://leetcode.com/problems/last-substring-in-lexicographical-order/description/)。
