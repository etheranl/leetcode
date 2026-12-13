# [3983. 一次替换后的子序列 (Subsequence After One Replacement)](https://leetcode.cn/problems/subsequence-after-one-replacement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequence-after-one-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequence-after-one-replacement/description/) | 源码：[JavaScript](./3983%20Subsequence%20After%20One%20Replacement.js) · [Go](./3983%20Subsequence%20After%20One%20Replacement.go) · [Rust](./3983%20Subsequence%20After%20One%20Replacement.rs)

## 题目描述

<p>给你两个由小写英文字母组成的字符串 <code>s</code> 和 <code>t</code>。</p>

<p>你最多可以选择 <code>s</code> 中的一个下标，并将该下标处的字符<strong>&nbsp;替换</strong>&nbsp;为任意小写英文字母。</p>

<p>如果可以使 <code>s</code> 成为 <code>t</code> 的一个<strong>&nbsp;子序列</strong>，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><strong>子序列</strong>&nbsp;是指通过删除另一个字符串中的某些字符或不删除任何字符，并且不改变剩余字符相对顺序后得到的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "cat", t = "chat"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>s[1]</code> 从 <code>'a'</code> 替换为 <code>'h'</code>，得到字符串 <code>"cht"</code>。</li>
	<li><code>"cht"</code> 是 <code>"chat"</code> 的子序列，因为可以按顺序匹配 <code>'c'</code>、<code>'h'</code> 和 <code>'t'</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "plane", t = "apple"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>字符 <code>'p'</code>、<code>'l'</code> 和 <code>'e'</code> 可以在 <code>t</code> 中匹配，但其余字符无法在保持所需顺序的前提下匹配。</li>
	<li>即使替换 <code>s</code> 中的任意一个字符，也无法使 <code>s</code> 成为 <code>t</code> 的子序列。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length, t.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 和 <code>t</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 判断 $s$ 是否为 $t$ 的子序列，但允许 $s$ 中一个字符被替换。两串长达 $10^5$，不能枚举替换位置。
>
> 并行维护「零次替换已匹配到 $i_0$」与「至多一次替换已匹配到 $i_1$」。扫描 $t$ 时先尽量推进 $i_1$，再用 $i_0+1$ 抬高 $i_1$（把替换用在 $i_0$ 之后的那个字符），最后推进 $i_0$。
>
> $i_1$ 走到 $|s|$ 则成功。

题目等价于：在将 $s$ 作为 $t$ 的子序列进行贪心匹配时，是否最多允许 $s$ 中有一个字符不匹配（因为该字符可以被替换成任意字母）。

我们用两个指针 $i_0$、 $i_1$ 扫描 $s$，同时用指针 $j$ 扫描 $t$：

- $i_0$ 表示在不使用替换的前提下，当前已经匹配到的 $s$ 中的位置；
- $i_1$ 表示在最多使用一次替换的前提下，当前已经匹配到的 $s$ 中的位置。

对于 $t$ 中的每个字符 $t[j]$：

1. 若 $s[i_1] = t[j]$，则将 $i_1$ 右移一位；
2. 令 $i_1 = \max(i_1, i_0 + 1)$，保证替换位置始终不早于 $i_0$，也就是为那一次替换预留一个字符位置；
3. 若 $s[i_0] = t[j]$，则将 $i_0$ 右移一位；
4. 将 $j$ 右移一位。

遍历结束后，若 $i_1 = |s|$，说明在最多替换一个字符的情况下， $s$ 的全部字符都能按顺序匹配到 $t$ 中，返回 `true`；否则返回 `false`。

时间复杂度 $O(|s| + |t|)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $s$ should be a subsequence of $t$ after at most one substitution. Both strings are length $10^5$, so we cannot try every replacement index.
>
> Keep $i_0$ as the match without a substitution and $i_1$ as the match with at most one. Scanning $t$, advance $i_1$ on a hit, raise it to $i_0+1$ to spend the substitution just after $i_0$, then advance $i_0$.
>
> Success is $i_1=|s|$.

The problem is equivalent to asking whether we can greedily match $s$ as a subsequence of $t$ while allowing at most one character in $s$ to mismatch, since that character can be replaced with any letter.

We scan $s$ with two pointers $i_0$ and $i_1$, and scan $t$ with pointer $j$:

- $i_0$ is the current position in $s$ when matching without using the replacement.
- $i_1$ is the current position in $s$ when matching with at most one replacement available.

For each character $t[j]$:

1. If $s[i_1] = t[j]$, move $i_1$ forward by one.
2. Set $i_1 = \max(i_1, i_0 + 1)$ so the replacement position is never before $i_0$, reserving one character for the replacement.
3. If $s[i_0] = t[j]$, move $i_0$ forward by one.
4. Move $j$ forward by one.

After the scan, if $i_1 = |s|$, then all characters of $s$ can be matched in order within $t$ using at most one replacement, so return `true`; otherwise return `false`.

The time complexity is $O(|s| + |t|)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 t"]) --> A["双指针 i0 记零次替换匹配、i1 记一次替换匹配"]
    A --> B["指针 j 顺序扫描长串 t 的每个字符"]
    B --> C["若 s[i1] 等于 t[j] 则推进 i1"]
    C --> D["用 i0 + 1 抬高 i1 表示允许在 i0 后做一次替换"]
    D --> E["若 s[i0] 等于 t[j] 则推进 i0"]
    E --> B
    B -->|"扫描完毕"| Z(["判断 i1 是否等于 s.length 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3983 Subsequence After One Replacement.js](./3983%20Subsequence%20After%20One%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequence-after-one-replacement/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function canMakeSubsequence(s, t) {
    const m = s.length, n = t.length;
    let i0 = 0, i1 = 0, j = 0;
    while(i1 < m && j < n){
        if (s[i1] === t[j]) {
            i1++;
        }
        i1 = Math.max(i1, i0 + 1);
        if (s[i0] === t[j]) {
            i0++;
        }
        j++;
    }
    return i1 === m;
}
```

### Go

> 源码：[3983 Subsequence After One Replacement.go](./3983%20Subsequence%20After%20One%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/subsequence-after-one-replacement/description/

func canMakeSubsequence(s string, t string) bool {
	m, n := len(s), len(t)
	i0, i1, j := 0, 0, 0

	for i1 < m && j < n {
		if s[i1] == t[j] {
			i1++
		}

		if i1 < i0+1 {
			i1 = i0 + 1
		}

		if s[i0] == t[j] {
			i0++
		}

		j++
	}

	return i1 == m
}
```

### Rust

> 源码：[3983 Subsequence After One Replacement.rs](./3983%20Subsequence%20After%20One%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/subsequence-after-one-replacement/description/

impl Solution {
    pub fn can_make_subsequence(s: String, t: String) -> bool {
        let s = s.as_bytes();
        let t = t.as_bytes();
        let (m, n) = (s.len(), t.len());
        let (mut i0, mut i1, mut j) = (0usize, 0usize, 0usize);

        while i1 < m && j < n {
            if s[i1] == t[j] {
                i1 += 1;
            }
            if i1 < i0 + 1 {
                i1 = i0 + 1;
            }
            if s[i0] == t[j] {
                i0 += 1;
            }
            j += 1;
        }

        i1 == m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3983](https://leetcode.cn/problems/subsequence-after-one-replacement/description/) · [LeetCode #3983](https://leetcode.com/problems/subsequence-after-one-replacement/description/)。
