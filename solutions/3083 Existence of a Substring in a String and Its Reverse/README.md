# [3083. 字符串及其反转中是否存在同一子字符串 (Existence of a Substring in a String and Its Reverse)](https://leetcode.cn/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/) | 源码：[JavaScript](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.js) · [Go](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.go) · [Rust](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你判断字符串 <code>s</code> 是否存在一个长度为 <code>2</code> 的子字符串，在 <code>s</code> 反转后的字符串中也出现。</p>

<p>如果存在这样的子字符串，返回 <code>true</code>；如果不存在，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "leetcode"</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">true</span></p>

<p><strong>解释：</strong>子字符串 <code>"ee"</code> 的长度为 <code>2</code>，它也出现在 <code>reverse(s) == "edocteel"</code> 中。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "abcba"</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">true</span></p>

<p><strong>解释：</strong>所有长度为 <code>2</code> 的子字符串 <code>"ab"</code>、<code>"bc"</code>、<code>"cb"</code>、<code>"ba"</code> 也都出现在 <code>reverse(s) == "abcba"</code> 中。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">s = "abcd"</span></p>

<p><strong>输出：</strong><span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;">false</span></p>

<p><strong>解释：</strong>字符串 <code>s</code> 中不存在满足「在其反转后的字符串中也出现」且长度为 <code>2</code> 的子字符串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li>字符串 <code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> $n \le 100$，长度为 $2$ 的子串种类有限。存在某个长为 $2$ 的片段同时出现在 $s$ 与 $s$ 的反转中即可。
>
> 先把反转串的所有相邻对放进集合，再扫原串的相邻对做查询。
>
> 一次建集、一次查询，均为线性。

我们可以用一个哈希表或者二维数组 $st$ 来存储字符串 $s$ 反转后的所有长度为 $2$ 的子字符串。

然后我们遍历字符串 $s$，对于每一个长度为 $2$ 的子字符串，我们判断它是否在 $st$ 中出现过，是则返回 `true`。否则，遍历结束后返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|^2)$。其中 $n$ 为字符串 $s$ 的长度；而 $\Sigma$ 为字符串 $s$ 的字符集，本题中 $\Sigma$ 为小写英文字母，所以 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> $n \le 100$ and there are few length-$2$ substrings. We only need some pair of adjacent characters to appear in both $s$ and its reverse.
>
> Store every adjacent pair of the reversed string, then query the pairs of $s$.
>
> One build and one query are both linear.

We can use a hash table or a two-dimensional array $st$ to store all substrings of length $2$ of the reversed string $s$.

Then we traverse the string $s$. For each substring of length $2$, we check whether it has appeared in $st$. If it has, we return `true`. Otherwise, we return `false` after the traversal.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|^2)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set of the string $s$. In this problem, $\Sigma$ consists of lowercase English letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化 26x26 布尔表 st"]
    A --> B["遍历 s 记录反转相邻对 st[s[i+1]][s[i]]"]
    B --> C["再次遍历 s 的相邻对 (s[i], s[i+1])"]
    C --> D{"st[s[i]][s[i+1]] 为真?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F{"遍历结束?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3083 Existence of a Substring in a String and Its Reverse.js](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isSubstringPresent(s) {
    const st = Array.from({
        length: 26
    }, ()=>Array(26).fill(false));
    for(let i = 0; i < s.length - 1; ++i){
        st[s.charCodeAt(i + 1) - 97][s.charCodeAt(i) - 97] = true;
    }
    for(let i = 0; i < s.length - 1; ++i){
        if (st[s.charCodeAt(i) - 97][s.charCodeAt(i + 1) - 97]) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3083 Existence of a Substring in a String and Its Reverse.go](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.go)

```go
// @desc see:https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/

func isSubstringPresent(s string) bool {
	st := [26][26]bool{}
	for i := 0; i < len(s)-1; i++ {
		st[s[i+1]-'a'][s[i]-'a'] = true
	}
	for i := 0; i < len(s)-1; i++ {
		if st[s[i]-'a'][s[i+1]-'a'] {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[3083 Existence of a Substring in a String and Its Reverse.rs](./3083%20Existence%20of%20a%20Substring%20in%20a%20String%20and%20Its%20Reverse.rs)

```rust
// @desc see:https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/

impl Solution {
    pub fn is_substring_present(s: String) -> bool {
        let mut cache = [0_u64; 11];

        for c in s.as_bytes().windows(2) {
            let [c_0, c_1] = c.try_into().ok().unwrap();

            if c_0 == c_1 {
                return true;
            }

            let key = (u16::from(c_0) - u16::from(b'a')) * 26 + u16::from(c_1) - u16::from(b'a');

            cache[usize::from(key / 64)] |= 1 << (key % 64);
        }

        s.as_bytes().windows(2).any(|c| {
            let [c_0, c_1] = c.try_into().ok().unwrap();
            let key = (u16::from(c_1) - u16::from(b'a')) * 26 + u16::from(c_0) - u16::from(b'a');

            (cache[usize::from(key / 64)] & 1 << (key % 64)) != 0
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3083](https://leetcode.cn/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/) · [LeetCode #3083](https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/description/)。
