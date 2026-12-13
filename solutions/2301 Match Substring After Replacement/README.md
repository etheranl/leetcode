# [2301. 替换字符后匹配 (Match Substring After Replacement)](https://leetcode.cn/problems/match-substring-after-replacement/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/match-substring-after-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/match-substring-after-replacement/description/) | 源码：[JavaScript](./2301%20Match%20Substring%20After%20Replacement.js) · [Go](./2301%20Match%20Substring%20After%20Replacement.go) · [Rust](./2301%20Match%20Substring%20After%20Replacement.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s</code> 和&nbsp;<code>sub</code>&nbsp;。同时给你一个二维字符数组&nbsp;<code>mappings</code> ，其中&nbsp;<code>mappings[i] = [old<sub>i</sub>, new<sub>i</sub>]</code>&nbsp;表示你可以将&nbsp;<code>sub</code>&nbsp;中任意数目的&nbsp;<code>old<sub>i</sub></code>&nbsp;字符替换为&nbsp;<code>new<sub>i</sub></code>&nbsp;。<code>sub</code>&nbsp;中每个字符 <b>不能</b>&nbsp;被替换超过一次。</p>

<p>如果使用 <code>mappings</code>&nbsp;替换 0 个或者若干个字符，可以将 <code>sub</code>&nbsp;变成 <code>s</code>&nbsp;的一个子字符串，请你返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>一个 <strong>子字符串</strong>&nbsp;是字符串中连续非空的字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "fool3e7bar", sub = "leet", mappings = [["e","3"],["t","7"],["t","8"]]
<b>输出：</b>true
<b>解释：</b>将 sub 中第一个 'e' 用 '3' 替换，将 't' 用 '7' 替换。
现在 sub = "l3e7" ，它是 s 的子字符串，所以我们返回 true 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "fooleetbar", sub = "f00l", mappings = [["o","0"]]
<b>输出：</b>false
<b>解释：</b>字符串 "f00l" 不是 s 的子串且没有可以进行的修改。
注意我们不能用 'o' 替换 '0' 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>s = "Fool33tbaR", sub = "leetd", mappings = [["e","3"],["t","7"],["t","8"],["d","b"],["p","b"]]
<b>输出：</b>true
<b>解释：</b>将 sub 里第一个和第二个 'e' 用 '3' 替换，用 'b' 替换 sub 里的 'd' 。
得到 sub = "l33tb" ，它是 s 的子字符串，所以我们返回 true 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= sub.length &lt;= s.length &lt;= 5000</code></li>
	<li><code>0 &lt;= mappings.length &lt;= 1000</code></li>
	<li><code>mappings[i].length == 2</code></li>
	<li><code>old<sub>i</sub> != new<sub>i</sub></code></li>
	<li><code>s</code> 和&nbsp;<code>sub</code>&nbsp;只包含大写和小写英文字母和数字。</li>
	<li><code>old<sub>i</sub></code> 和&nbsp;<code>new<sub>i</sub></code>&nbsp;是大写、小写字母或者是个数字。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 映射只允许一步替换，因此判断 $\textit{sub}$ 能否对准 $s$ 的某一段，只需按长度枚举起点并逐位核验。 $|s| \le 5000$，对齐次数与子串长度之积约为 $2.5 \times 10^7$，可以接受。
>
> 同一字符可能对应多个新字符，逐次扫描映射表会重复工作。将每个旧字符的可达集合收入哈希表后，对齐时 $O(1)$ 查询「相等或可替换」即可。

我们先用哈希表 $d$ 记录每个字符可以替换成的字符集合。

然后我们枚举 $s$ 中所有长度为 $\textit{sub}$ 长度的子串，判断字符串 $\textit{sub}$ 是否可以通过替换得到该子串，如果可以则返回 `true`，否则枚举下一个子串。

枚举结束，说明 $\textit{sub}$ 无法通过替换得到 $s$ 中的任何子串，返回 `false`。

时间复杂度 $O(mn)$，空间复杂度 $O(C^2)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $\textit{sub}$ 的长度，而 $C$ 是字符集的大小。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Each mapping is a single replacement, so we only need to try every alignment of $\textit{sub}$ inside $s$ and check characters one by one. $|s| \le 5000$, so the product of alignments and substring length is about $2.5 \times 10^7$, which is acceptable.
>
> A character may map to several replacements; scanning the mapping list at every position repeats work. Store the reachable set of each old character in a hash table, then test “equal or replaceable” in $O(1)$ per pair.

First, we use a hash table $d$ to record the set of characters that each character can be replaced with.

Then we enumerate all substrings of length $\textit{sub}$ in $s$, and judge whether the string $\textit{sub}$ can be obtained by replacement. If it can, return `true`, otherwise enumerate the next substring.

At the end of the enumeration, it means that $\textit{sub}$ cannot be obtained by replacing any substring in $s$, so return `false`.

The time complexity is $O(mn)$, and the space complexity is $O(C^2)$, where $m$ and $n$ are the lengths of the strings $s$ and $\textit{sub}$ respectively, and $C$ is the size of the character set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, sub 与映射 mappings"]) --> A["预处理字符替换关系存入二维布尔表 d"]
    A --> B["枚举 s 中长为 |sub| 的每个起始下标 i"]
    B --> C["逐位对比 sub[j] 与 s[i+j]"]
    C --> D{"字符相等或存在替换 d[sub[j]][s[i+j]]?"}
    D -->|"否"| B
    D -->|"全段均成立"| Z1(["返回 true"])
    B -->|"枚举结束无匹配"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2301 Match Substring After Replacement.js](./2301%20Match%20Substring%20After%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/match-substring-after-replacement/description/
 */

/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
    const d = Array.from({ length: 128 }, () => Array(128).fill(false));
    for (const e of mappings) {
        d[e[0].charCodeAt(0)][e[1].charCodeAt(0)] = true;
    }
    const m = s.length;
    const n = sub.length;
    for (let i = 0; i < m - n + 1; ++i) {
        let ok = true;
        for (let j = 0; j < n && ok; ++j) {
            const a = s.charCodeAt(i + j);
            const b = sub.charCodeAt(j);
            if (a !== b && !d[b][a]) {
                ok = false;
            }
        }
        if (ok) {
            return true;
        }
    }
    return false;
};
```

### Go

> 源码：[2301 Match Substring After Replacement.go](./2301%20Match%20Substring%20After%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/match-substring-after-replacement/description/

func matchReplacement(s string, sub string, mappings [][]byte) bool {
	d := map[byte]map[byte]bool{}
	for _, e := range mappings {
		if d[e[0]] == nil {
			d[e[0]] = map[byte]bool{}
		}
		d[e[0]][e[1]] = true
	}
	for i := 0; i < len(s)-len(sub)+1; i++ {
		ok := true
		for j := 0; j < len(sub) && ok; j++ {
			a, b := s[i+j], sub[j]
			if a != b && !d[b][a] {
				ok = false
			}
		}
		if ok {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[2301 Match Substring After Replacement.rs](./2301%20Match%20Substring%20After%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/match-substring-after-replacement/description/

impl Solution {
    pub fn match_replacement(s: String, sub: String, mappings: Vec<Vec<char>>) -> bool {
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2301](https://leetcode.cn/problems/match-substring-after-replacement/description/) · [LeetCode #2301](https://leetcode.com/problems/match-substring-after-replacement/description/)。
