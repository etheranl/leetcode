# [408. 有效单词缩写 (Valid Word Abbreviation) 🔒](https://leetcode.cn/problems/valid-word-abbreviation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-word-abbreviation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-word-abbreviation/description/) | 源码：[JavaScript](./408%20Valid%20Word%20Abbreviation.js) · [Go](./408%20Valid%20Word%20Abbreviation.go) · [Rust](./408%20Valid%20Word%20Abbreviation.rs)

## 题目描述

<p>字符串可以用 <strong>缩写</strong> 进行表示，<strong>缩写</strong> 的方法是将任意数量的 <strong>不相邻</strong> 的子字符串替换为相应子串的长度。例如，字符串 <code>"substitution"</code> 可以缩写为（不止这几种方法）：</p>

<ul>
	<li><code>"s10n"</code> (<code>"s <em><strong>ubstitutio</strong></em> n"</code>)</li>
	<li><code>"sub4u4"</code> (<code>"sub <em><strong>stit</strong></em> u <em><strong>tion</strong></em>"</code>)</li>
	<li><code>"12"</code> (<code>"<em><strong>substitution</strong></em>"</code>)</li>
	<li><code>"su3i1u2on"</code> (<code>"su <em><strong>bst</strong></em> i <em><strong>t</strong></em> u <em><strong>ti</strong></em> on"</code>)</li>
	<li><code>"substitution"</code> (没有替换子字符串)</li>
</ul>

<p>下列是不合法的缩写：</p>

<ul>
	<li><code>"s55n"</code>&nbsp;(<code>"s&nbsp;<u>ubsti</u>&nbsp;<u>tutio</u>&nbsp;n"</code>，两处缩写相邻)</li>
	<li><code>"s010n"</code>&nbsp;(缩写存在前导零)</li>
	<li><code>"s0ubstitution"</code>&nbsp;(缩写是一个空字符串)</li>
</ul>

<p>给你一个字符串单词 <code>word</code> 和一个缩写&nbsp;<code>abbr</code>&nbsp;，判断这个缩写是否可以是给定单词的缩写。</p>

<p><strong>子字符串</strong>是字符串中连续的<strong>非空</strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "internationalization", abbr = "i12iz4n"
<strong>输出：</strong>true
<strong>解释：</strong>单词 "internationalization" 可以缩写为 "i12iz4n" ("i <em><strong>nternational</strong></em> iz <em><strong>atio</strong></em> n") 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "apple", abbr = "a2e"
<strong>输出：</strong>false
<strong>解释：</strong>单词 "apple" 无法缩写为 "a2e" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 20</code></li>
	<li><code>word</code> 仅由小写英文字母组成</li>
	<li><code>1 &lt;= abbr.length &lt;= 10</code></li>
	<li><code>abbr</code> 由小写英文字母和数字组成</li>
	<li><code>abbr</code> 中的所有数字均符合 32-bit 整数范围</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 缩写由字母与数字交错组成，数字表示跳过的长度，且不能有前导零。若先把缩写展开再比较，数字可能很大，不必真的构造新串。
>
> 双指针扫描 $\textit{abbr}$：遇数字则累加跳过长度并拒绝前导零；遇字母时先跳过再比对字符。结束时 $\textit{word}$ 指针加上剩余跳过应恰好到末尾。
>
> 跳过与比对必须在同一趟完成，才能同时检查越界、失配与长度是否用尽。

我们可以直接模拟字符匹配替换。

假设字符串 $\textit{word}$ 和字符串 $\textit{abbr}$ 的长度分别为 $m$ 和 $n$，我们使用两个指针 $i$ 和 $j$ 分别指向字符串 $\textit{word}$ 和字符串 $\textit{abbr}$ 的初始位置，用一个整型变量 $x$ 记录当前匹配到的 $\textit{abbr}$ 的数字。

循环匹配字符串 $\textit{word}$ 和字符串 $\textit{abbr}$ 的每个字符：

如果指针 $j$ 指向的字符 $\textit{abbr}[j]$ 是数字，如果 $\textit{abbr}[j]$ 是 `'0'`，并且 $x$ 为 $0$，说明 $\textit{abbr}$ 中的数字含有前导零，因此不是合法的缩写，返回 `false`；否则将 $x$ 更新为 $x \times 10 + \textit{abbr}[j] - '0'$。

如果指针 $j$ 指向的字符 $\textit{abbr}[j]$ 不是数字，那么我们此时将指针 $i$ 往前移动 $x$ 个位置，然后将 $x$ 重置为 $0$。如果此时 $i \geq m$ 或者 $\textit{word}[i] \neq \textit{abbr}[j]$，说明两个字符串无法匹配，返回 `false`；否则将指针 $i$ 往前移动 $1$ 个位置。

然后我们将指针 $j$ 往前移动 $1$ 个位置，重复上述过程，直到 $i$ 超出字符串 $\textit{word}$ 的长度或者 $j$ 超出字符串 $\textit{abbr}$ 的长度。

最后，如果 $i + x$ 等于 $m$ 且 $j$ 等于 $n$，说明字符串 $\textit{word}$ 可以缩写成字符串 $\textit{abbr}$，返回 `true`；否则返回 `false`。

时间复杂度 $O(m + n)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{word}$ 和字符串 $\textit{abbr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> An abbreviation interleaves letters and skip lengths, and a number may not have a leading zero. Expanding the abbreviation into a new string is unnecessary and can be large.
>
> Two pointers scan $\textit{abbr}$: digits accumulate a skip (rejecting a leading zero); a letter first applies the skip, then compares characters. At the end, the word pointer plus any leftover skip must land exactly on the last index.
>
> Skip and compare belong in one pass so overflow, mismatch, and unused length are checked together.

We can directly simulate character matching and replacement.

Assume the lengths of the string $\textit{word}$ and the string $\textit{abbr}$ are $m$ and $n$ respectively. We use two pointers $i$ and $j$ to point to the initial positions of the string $\textit{word}$ and the string $\textit{abbr}$ respectively, and use an integer variable $x$ to record the current matched number in $\textit{abbr}$.

Loop to match each character of the string $\textit{word}$ and the string $\textit{abbr}$:

If the character $\textit{abbr}[j]$ pointed by the pointer $j$ is a number, if $\textit{abbr}[j]$ is `'0'` and $x$ is $0$, it means that the number in $\textit{abbr}$ has leading zeros, so it is not a valid abbreviation, return `false`; otherwise, update $x$ to $x \times 10 + \textit{abbr}[j] - '0'$.

If the character $\textit{abbr}[j]$ pointed by the pointer $j$ is not a number, then we move the pointer $i$ forward by $x$ positions at this time, and then reset $x$ to $0$. If $i \geq m$ or $\textit{word}[i] \neq \textit{abbr}[j]$ at this time, it means that the two strings cannot match, return `false`; otherwise, move the pointer $i$ forward by $1$ position.

Then we move the pointer $j$ forward by $1$ position, repeat the above process, until $i$ exceeds the length of the string $\textit{word}$ or $j$ exceeds the length of the string $\textit{abbr}$.

Finally, if $i + x$ equals $m$ and $j$ equals $n$, it means that the string $\textit{word}$ can be abbreviated as the string $\textit{abbr}$, return `true`; otherwise return `false`.

The time complexity is $O(m + n)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the string $\textit{word}$ and the string $\textit{abbr}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word 与缩写 abbr"]) --> A["初始化指针 i = 0, j = 0 与跳过计数 x = 0"]
    A --> B{"i 小于 m 且 j 小于 n?"}
    B -->|"是"| C{"abbr[j] 是否为数字?"}
    C -->|"是"| D["若前导零则返回 false，否则累加 x = x * 10 + num"]
    C -->|"否"| E["令 i += x 后清零 x，比对 word[i++] 与 abbr[j]"]
    D --> B
    E --> F{"越界或字符失配?"}
    F -->|"是"| G(["缩写无效返回 false"])
    F -->|"否"| B
    B -->|"否"| Z(["校验 i + x == m 且 j == n 返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[408 Valid Word Abbreviation.js](./408%20Valid%20Word%20Abbreviation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-word-abbreviation/description/
 */

function validWordAbbreviation(word, abbr) {
    const [m, n] = [
        word.length,
        abbr.length
    ];
    let [i, j, x] = [
        0,
        0,
        0
    ];
    for(; i < m && j < n; ++j){
        if (abbr[j] >= '0' && abbr[j] <= '9') {
            if (abbr[j] === '0' && x === 0) {
                return false;
            }
            x = x * 10 + Number(abbr[j]);
        } else {
            i += x;
            x = 0;
            if (i >= m || word[i++] !== abbr[j]) {
                return false;
            }
        }
    }
    return i + x === m && j === n;
}
```

### Go

> 源码：[408 Valid Word Abbreviation.go](./408%20Valid%20Word%20Abbreviation.go)

```go
// @desc see:https://leetcode.com/problems/valid-word-abbreviation/description/

func validWordAbbreviation(word string, abbr string) bool {
	m, n := len(word), len(abbr)
	i, j, x := 0, 0, 0
	for ; i < m && j < n; j++ {
		if abbr[j] >= '0' && abbr[j] <= '9' {
			if x == 0 && abbr[j] == '0' {
				return false
			}
			x = x*10 + int(abbr[j]-'0')
		} else {
			i += x
			x = 0
			if i >= m || word[i] != abbr[j] {
				return false
			}
			i++
		}
	}
	return i+x == m && j == n
}
```

### Rust

> 源码：[408 Valid Word Abbreviation.rs](./408%20Valid%20Word%20Abbreviation.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-word-abbreviation/description/

impl Solution {
    pub fn valid_word_abbreviation(word: String, abbr: String) -> bool {
        let mut i = 0;
        let mut j = 0;
        let n = word.len();
        let m = abbr.len();
        let word: Vec<char> = word.chars().collect();
        let abbr: Vec<char> = abbr.chars().collect();
        while i < n && j < m {
            if abbr[j].is_alphabetic() {
                if word[i] != abbr[j] {
                    return false;
                }
                i += 1;
                j += 1;
            } else {
                let mut v = 0;
                while j < m && abbr[j].is_numeric() {
                    if v == 0 && abbr[j] == '0' {
                        return false;
                    }
                    v *= 10;
                    v += (abbr[j] as u8 - b'0') as usize;
                    j += 1;
                }
                i += v;
            }
        }
        i == n && j == m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #408](https://leetcode.cn/problems/valid-word-abbreviation/description/) · [LeetCode #408](https://leetcode.com/problems/valid-word-abbreviation/description/)。
