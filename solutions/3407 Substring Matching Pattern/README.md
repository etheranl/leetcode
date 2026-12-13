# [3407. 子字符串匹配模式 (Substring Matching Pattern)](https://leetcode.cn/problems/substring-matching-pattern/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/substring-matching-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/substring-matching-pattern/description/) | 源码：[JavaScript](./3407%20Substring%20Matching%20Pattern.js) · [Go](./3407%20Substring%20Matching%20Pattern.go) · [Rust](./3407%20Substring%20Matching%20Pattern.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和一个模式字符串&nbsp;<code>p</code>&nbsp;，其中&nbsp;<code>p</code> <strong>恰好</strong>&nbsp;包含 <strong>一个</strong>&nbsp;<code>'*'</code>&nbsp;符号。</p>

<p><code>p</code>&nbsp;中的 <code>'*'</code>&nbsp;符号可以被替换为零个或多个字符组成的任意字符序列。</p>

<p>如果 <code>p</code>&nbsp;可以变成 <code>s</code>&nbsp;的 <span data-keyword="substring-nonempty">子字符串</span>，那么返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "leetcode", p = "ee*e"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><b>解释：</b></p>

<p>将&nbsp;<code>'*'</code>&nbsp;替换为&nbsp;<code>"tcod"</code>&nbsp;，子字符串&nbsp;<code>"eetcode"</code>&nbsp;匹配模式串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "car", p = "c*v"</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><strong>解释：</strong></p>

<p>不存在匹配模式串的子字符串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "luck", p = "u*"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><b>解释：</b></p>

<p>子字符串&nbsp;<code>"u"</code>&nbsp;，<code>"uc"</code>&nbsp;和&nbsp;<code>"uck"</code>&nbsp;都匹配模式串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>1 &lt;= p.length &lt;= 50 </code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>p</code>&nbsp;只包含小写英文字母和一个&nbsp;<code>'*'</code> 符号。</li>
</ul>

## 解题思路（中文）

### 方法一：字符串匹配

> **思考**
>
> $p$ 中恰有一个 $*$，且 $|s|,|p|\le 50$，即使回溯也能通过。真正需要保证的是：星号两侧的字面量在 $s$ 中按顺序出现，中间允许任意（含空）间隔。
>
> 若把 $p$ 整段当成正则去匹配整串，会把「子串」误写成「全串匹配」。题目只要求 $p$ 替换后是 $s$ 的某个子串。
>
> 因此按 $*$ 拆开得到至多两段字面量，从左到右在 $s$ 中依次 $\textit{find}$，指针只前进不回退。任一段找不到则失败。

根据题目描述，`*` 可以被替换为零个或多个字符组成的任意字符序列，因此我们可以将模式字符串 $p$ 按照 `*` 分割成若干个子串，如果这些子串依次出现在字符串 $s$ 中且顺序不变，则说明 $p$ 可以变成 $s$ 的子字符串。

因此，我们首先初始化一个指针 $i$ 指向字符串 $s$ 的起始位置，然后遍历模式字符串 $p$ 按照 `*` 分割得到的每个子串 $t$，在字符串 $s$ 中从位置 $i$ 开始查找子串 $t$，如果找到了，则将指针 $i$ 移动到子串 $t$ 的末尾位置继续查找下一个子串；如果找不到，则说明模式字符串 $p$ 不能变成字符串 $s$ 的子字符串，返回 $\textit{false}$。如果所有子串都找到了，则返回 $\textit{true}$。

时间复杂度 $O(nm)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和模式字符串 $p$ 的长度。

## Solution Explanation (English)

### Solution 1: String Matching

> **Thinking**
>
> $p$ contains a single $*$, and both strings are at most length $50$, so even backtracking would pass. We only need the literal pieces on both sides of the star to appear in order in $s$, with any (possibly empty) gap between them.
>
> Matching $p$ as a regex against the entire $s$ would confuse “substring” with “whole-string match”. The star-expanded pattern only has to be some substring of $s$.
>
> We therefore split $p$ on $*$, then $\textit{find}$ each literal from left to right, moving the start pointer forward only. If any piece is missing, the answer is false.

According to the problem description, `*` can be replaced by any sequence of zero or more characters, so we can split the pattern string $p$ by `*` into several substrings. If these substrings appear in order in the string $s$, then $p$ can become a substring of $s$.

Therefore, we first initialize a pointer $i$ to the start of string $s$, then iterate over each substring $t$ obtained by splitting the pattern string $p$ by `*`. For each $t$, we search for it in $s$ starting from position $i$. If it is found, we move the pointer $i$ to the end of $t$ and continue searching for the next substring. If it is not found, it means the pattern string $p$ cannot become a substring of $s$, and we return $\textit{false}$. If all substrings are found, we return $\textit{true}$.

The time complexity is $O(nm)$, and the space complexity is $O(m)$, where $n$ and $m$ are the lengths of strings $s$ and $p$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本串 s 与含单星号模式 p"]) --> A["按 '*' 将模式 p 切分为字面量段数组"]
    A --> B["初始化主串查找起点 i = 0"]
    B --> C["从下标 i 起在 s 中查找当前子段 t"]
    C --> D{"找到匹配位置 j?"}
    D -->|"否"| E(["匹配失败返回 false"])
    D -->|"是"| F["更新查找起点 i = j + t.length"]
    F --> Z(["所有段均匹配则返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3407 Substring Matching Pattern.js](./3407%20Substring%20Matching%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/substring-matching-pattern/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
function hasMatch(s, p) {
    let i = 0;
    for (const t of p.split('*')){
        const j = s.indexOf(t, i);
        if (j === -1) {
            return false;
        }
        i = j + t.length;
    }
    return true;
}
```

### Go

> 源码：[3407 Substring Matching Pattern.go](./3407%20Substring%20Matching%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/substring-matching-pattern/description/

func hasMatch(s string, p string) bool {
	i := 0
	for _, t := range strings.Split(p, "*") {
		j := strings.Index(s[i:], t)
		if j == -1 {
			return false
		}
		i += j + len(t)
	}
	return true
}
```

### Rust

> 源码：[3407 Substring Matching Pattern.rs](./3407%20Substring%20Matching%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/substring-matching-pattern/description/

impl Solution {
    pub fn has_match(s: String, p: String) -> bool {
        let mut i = 0usize;
        for t in p.split('*') {
            if let Some(j) = s[i..].find(t) {
                i += j + t.len();
            } else {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3407](https://leetcode.cn/problems/substring-matching-pattern/description/) · [LeetCode #3407](https://leetcode.com/problems/substring-matching-pattern/description/)。
