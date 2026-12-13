# [2663. 字典序最小的美丽字符串 (Lexicographically Smallest Beautiful String)](https://leetcode.cn/problems/lexicographically-smallest-beautiful-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-beautiful-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/description/) | 源码：[JavaScript](./2663%20Lexicographically%20Smallest%20Beautiful%20String.js) · [Go](./2663%20Lexicographically%20Smallest%20Beautiful%20String.go) · [Rust](./2663%20Lexicographically%20Smallest%20Beautiful%20String.rs)

## 题目描述

<p>如果一个字符串满足以下条件，则称其为 <strong>美丽字符串</strong> ：</p>

<ul>
	<li>它由英语小写字母表的前 <code>k</code> 个字母组成。</li>
	<li>它不包含任何长度为 <code>2</code> 或更长的回文子字符串。</li>
</ul>

<p>给你一个长度为 <code>n</code> 的美丽字符串 <code>s</code> 和一个正整数 <code>k</code> 。</p>

<p>请你找出并返回一个长度为 <code>n</code> 的美丽字符串，该字符串还满足：在字典序大于 <code>s</code> 的所有美丽字符串中字典序最小。如果不存在这样的字符串，则返回一个空字符串。</p>

<p>对于长度相同的两个字符串 <code>a</code> 和 <code>b</code> ，如果字符串 <code>a</code> 在与字符串 <code>b</code> 不同的第一个位置上的字符字典序更大，则字符串 <code>a</code> 的字典序大于字符串 <code>b</code> 。</p>

<ul>
	<li>例如，<code>"abcd"</code> 的字典序比 <code>"abcc"</code> 更大，因为在不同的第一个位置（第四个字符）上 <code>d</code> 的字典序大于 <code>c</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcz", k = 26
<strong>输出：</strong>"abda"
<strong>解释：</strong>字符串 "abda" 既是美丽字符串，又满足字典序大于 "abcz" 。
可以证明不存在字符串同时满足字典序大于 "abcz"、美丽字符串、字典序小于 "abda" 这三个条件。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "dc", k = 4
<strong>输出：</strong>""
<strong>解释：</strong>可以证明，不存在既是美丽字符串，又字典序大于 "dc" 的字符串。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>4 &lt;= k &lt;= 26</code></li>
	<li><code>s</code> 是一个美丽字符串</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 美丽串不含长 $\ge 2$ 的回文，即每位与前两位都不同。要找比 $s$ 大的最小美丽串。从左修改会牵动后缀，字典序最小应尽量改最右侧。
>
> 自右向左找第一位还能升格到某个合法更大字母；其后各位放尽可能小的合法字母。若无人可升格则无解。字母表大小 $k \le 26$， $n \le 10^5$ 下每位尝试常数次。

我们可以发现，一个长度为 $2$ 的回文字符串，其相邻两个字符一定相同；而一个长度为 $3$ 的回文字符串，其首尾两个字符一定相同。因此，一个美丽字符串不包含任何长度为 $2$ 或更长的回文子字符串，意味着该字符串的每个字符与其相邻的前两个字符都不相同。

我们可以贪心地从字符串的最后一个下标开始往前查找，找到一个下标 $i$，使得下标 $i$ 处的字符可以被替换为一个比其稍大的字符，同时保证其与其相邻的前两个字符都不相同的字符 $c$。

- 若找到了这样的下标 $i$，那么我们将 $s[i]$ 替换为 $c$，并将 $s[i+1]$ 到 $s[n-1]$ 的字符依次替换为字典序尽可能小的、不与前面相邻两个字符相同的、且在字母表前 $k$ 个字符中的字符，替换完成后，我们就得到了一个字典序最小的且大于 $s$ 的美丽字符串。
- 若找不到这样的下标 $i$，那么我们就无法构造出字典序大于 $s$ 的美丽字符串，因此返回空字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A beautiful string has no palindrome of length $\ge 2$, so each character differs from the previous two. We want the next larger beautiful string. Changing a left index forces the suffix; the lexicographically smallest successor should change as far right as possible.
>
> Scan from the right for the first index that can rise to a larger legal letter, then fill the suffix with the smallest legal letters. If none can rise, there is no answer. $k \le 26$ keeps a constant number of tries per index for $n \le 10^5$.

We can find that a palindrome string of length $2$ must have two adjacent characters equal; and a palindrome string of length $3$ must have two characters at the beginning and end equal. Therefore, a beautiful string does not contain any palindrome substring of length $2$ or longer, which means that each character in the string is different from its previous two adjacent characters.

We can greedily search backwards from the last index of the string, find an index $i$ such that the character at index $i$ can be replaced by a slightly larger character, while ensuring that it is different from its two previous adjacent characters.

- If such an index $i$ is found, then we replace $s[i]$ with $c$, and replace the characters from $s[i+1]$ to $s[n-1]$ with the characters in the first $k$ characters of the alphabet in the order of the minimum dictionary that are not the same as the previous two adjacent characters. After the replacement is completed, we obtain a beautiful string that is the smallest in the dictionary and greater than $s$.
- If such an index $i$ cannot be found, then we cannot construct a beautiful string greater than $s$ in dictionary order, so return an empty string.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与字母表上限 k"]) --> A["从右向左枚举下标 i = n-1..0"]
    A --> B{"存在更大合法字符 c ≠ 前两位?"}
    B -->|"否"| C{"i ≥ 0?"}
    C -->|"是"| A
    C -->|"否"| Z1(["返回空串"])
    B -->|"是"| D["置 cs[i] = c，向右逐位填最小合法字符"]
    D --> Z2(["拼接 cs 返回美丽字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2663 Lexicographically Smallest Beautiful String.js](./2663%20Lexicographically%20Smallest%20Beautiful%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-beautiful-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function smallestBeautifulString(s, k) {
    const cs = s.split('');
    const n = cs.length;
    for(let i = n - 1; i >= 0; --i){
        const p = cs[i].charCodeAt(0) - 97 + 1;
        for(let j = p; j < k; ++j){
            let c = String.fromCharCode(j + 97);
            if (i > 0 && cs[i - 1] === c || i > 1 && cs[i - 2] === c) {
                continue;
            }
            cs[i] = c;
            for(let l = i + 1; l < n; ++l){
                for(let m = 0; m < k; ++m){
                    c = String.fromCharCode(m + 97);
                    if (l > 0 && cs[l - 1] === c || l > 1 && cs[l - 2] === c) {
                        continue;
                    }
                    cs[l] = c;
                    break;
                }
            }
            return cs.join('');
        }
    }
    return '';
}
```

### Go

> 源码：[2663 Lexicographically Smallest Beautiful String.go](./2663%20Lexicographically%20Smallest%20Beautiful%20String.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-beautiful-string/description/

func smallestBeautifulString(s string, k int) string {
	cs := []byte(s)
	n := len(cs)
	for i := n - 1; i >= 0; i-- {
		p := int(cs[i] - 'a' + 1)
		for j := p; j < k; j++ {
			c := byte('a' + j)
			if (i > 0 && cs[i-1] == c) || (i > 1 && cs[i-2] == c) {
				continue
			}
			cs[i] = c
			for l := i + 1; l < n; l++ {
				for m := 0; m < k; m++ {
					c = byte('a' + m)
					if (l > 0 && cs[l-1] == c) || (l > 1 && cs[l-2] == c) {
						continue
					}
					cs[l] = c
					break
				}
			}
			return string(cs)
		}
	}
	return ""
}
```

### Rust

> 源码：[2663 Lexicographically Smallest Beautiful String.rs](./2663%20Lexicographically%20Smallest%20Beautiful%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-beautiful-string/description/

impl Solution {
    pub fn smallest_beautiful_string(s: String, k: i32) -> String {
        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2663](https://leetcode.cn/problems/lexicographically-smallest-beautiful-string/description/) · [LeetCode #2663](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/description/)。
