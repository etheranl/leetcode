# [3460. 最多删除一次后的最长公共前缀 (Longest Common Prefix After at Most One Removal) 🔒](https://leetcode.cn/problems/longest-common-prefix-after-at-most-one-removal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-prefix-after-at-most-one-removal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/description/) | 源码：[JavaScript](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.js) · [Go](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.go) · [Rust](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.rs)

## 题目描述

<p>给定两个字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>。</p>

<p>返回从&nbsp;<code>s</code>&nbsp;<strong>最多 </strong>删除一个字母后，<code>s</code> 和&nbsp;<code>t</code>&nbsp;的 <strong>最长公共 <span data-keyword="string-prefix">前缀</span></strong>&nbsp;的 <strong>长度</strong>。</p>

<p><strong>注意：</strong>可以保留<strong>&nbsp;</strong><code>s</code>&nbsp;而不做任何删除。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "madxa", t = "madam"</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>从&nbsp;<code>s</code>&nbsp;删除&nbsp;<code>s[3]</code>&nbsp;得到&nbsp;<code>"mada"</code>，与 <code>t</code>&nbsp;的最长公共前缀长度为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "leetcode", t = "eetcode"</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><strong>解释：</strong></p>

<p>从&nbsp;<code>s</code>&nbsp;删除&nbsp;<code>s[0]</code>&nbsp;得到&nbsp;<code>"eetcode"</code>，与&nbsp;<code>t</code>&nbsp;匹配。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "one", t = "one"</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>不需要删除。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "a", t = "b"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;和&nbsp;<code>t</code>&nbsp;不可能有公共前缀。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= t.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 可从 $s$ 中删至多一个字符，使与 $t$ 的公共前缀尽量长。 $n,m\le 10^5$，不能枚举删除位置。
>
> 删除至多一次，双指针在失配时消耗这一次机会，之后再失配必须停止。
>
> $i$ 扫 $s$， $j$ 扫 $t$。相等则双方前进；不等且尚未删除则只前进 $i$ 并标记 $\textit{rem}$。 $j$ 即为最长前缀长度。

我们记录字符串 $s$ 和 $t$ 的长度分别为 $n$ 和 $m$，然后用两个指针 $i$ 和 $j$ 分别指向字符串 $s$ 和 $t$ 的开头，用一个布尔变量 $\textit{rem}$ 记录是否已经删除过字符。

接下来，我们开始遍历字符串 $s$ 和 $t$，如果 $s[i]$ 不等于 $t[j]$，我们就判断是否已经删除过字符，如果已经删除过字符，我们就退出循环，否则我们标记已经删除过字符，然后跳过 $s[i]$；否则，我们跳过 $s[i]$ 和 $t[j]$。继续遍历，直到 $i \geq n$ 或 $j \geq m$。

最后返回 $j$ 即可。

时间复杂度 $O(n+m)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和 $t$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> We may delete at most one character from $s$ to maximize the common prefix with $t$. $n,m\le 10^5$ forbids trying every deletion.
>
> A single skip is available, so a two-pointer scan spends that skip on the first mismatch and must stop on the next.
>
> $i$ walks $s$ and $j$ walks $t$. Equal characters advance both; a mismatch with $\textit{rem}$ still unused advances only $i$. The final $j$ is the prefix length.

We record the lengths of the strings $s$ and $t$ as $n$ and $m$, respectively. Then, we use two pointers $i$ and $j$ to point to the beginning of the strings $s$ and $t$, and use a boolean variable $\textit{rem}$ to record whether a character has been removed.

Next, we start traversing the strings $s$ and $t$. If $s[i]$ is not equal to $t[j]$, we check if a character has already been removed. If a character has been removed, we exit the loop; otherwise, we mark that a character has been removed and skip $s[i]$. Otherwise, we skip both $s[i]$ and $t[j]$. Continue traversing until $i \geq n$ or $j \geq m$.

Finally, return $j$.

The time complexity is $O(n+m)$, where $n$ and $m$ are the lengths of the strings $s$ and $t$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["初始化指针 i=0、j=0 与删字符标记 rem=false"]
    A --> B{"i 小于 n 且 j 小于 m?"}
    B -->|"否"| Z(["返回公共前缀长度 j"])
    B -->|"是"| C{"s[i] == t[j]?"}
    C -->|"是"| D["匹配成功，j++、i++"]
    C -->|"否"| E{"已经删除过字符 rem?"}
    E -->|"是"| Z
    E -->|"否"| F["标记 rem=true，仅跳过 s[i] 令 i++"]
    D --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3460 Longest Common Prefix After at Most One Removal.js](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var longestCommonPrefix = function (s, t) {
    const [n, m] = [s.length, t.length];
    let [i, j] = [0, 0];
    let rem = false;
    while (i < n && j < m) {
        if (s[i] !== t[j]) {
            if (rem) {
                break;
            }
            rem = true;
        } else {
            ++j;
        }
        ++i;
    }
    return j;
};
```

### Go

> 源码：[3460 Longest Common Prefix After at Most One Removal.go](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/description/

func longestCommonPrefix(s string, t string) int {
	n, m := len(s), len(t)
	i, j := 0, 0
	rem := false
	for i < n && j < m {
		if s[i] != t[j] {
			if rem {
				break
			}
			rem = true
		} else {
			j++
		}
		i++
	}
	return j
}
```

### Rust

> 源码：[3460 Longest Common Prefix After at Most One Removal.rs](./3460%20Longest%20Common%20Prefix%20After%20at%20Most%20One%20Removal.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/description/

impl Solution {
    pub fn longest_common_prefix(s: String, t: String) -> i32 {
        let (n, m) = (s.len(), t.len());
        let (mut i, mut j) = (0, 0);
        let mut rem = false;

        while i < n && j < m {
            if s.as_bytes()[i] != t.as_bytes()[j] {
                if rem {
                    break;
                }
                rem = true;
            } else {
                j += 1;
            }
            i += 1;
        }

        j as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3460](https://leetcode.cn/problems/longest-common-prefix-after-at-most-one-removal/description/) · [LeetCode #3460](https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/description/)。
