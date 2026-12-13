# [3571. 最短超级串 II (Find the Shortest Superstring II) 🔒](https://leetcode.cn/problems/find-the-shortest-superstring-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-shortest-superstring-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-shortest-superstring-ii/description/) | 源码：[JavaScript](./3571%20Find%20the%20Shortest%20Superstring%20II.js) · [Go](./3571%20Find%20the%20Shortest%20Superstring%20II.go) · [Rust](./3571%20Find%20the%20Shortest%20Superstring%20II.rs)

## 题目描述

<p>给定 <strong>两</strong> 个字符串，<code>s1</code> 和&nbsp;<code>s2</code>。返回同时包含 <code>s1</code> 和&nbsp;<code>s2</code>&nbsp;作为子串的 <strong>最短</strong>&nbsp;字符串。如果有多个合法的答案，返回任意一个。</p>

<p><strong>子串</strong> 是字符串中连续的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s1 = "aba", s2 = "bab"</span></p>

<p><span class="example-io"><b>输出：</b>"abab"</span></p>

<p><strong>解释：</strong></p>

<p><code>"abab"</code>&nbsp;是同时包含 <code>"aba"</code> 和&nbsp;<code>"bab"</code>&nbsp;作为子串的最短字符串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s1 = "aa", s2 = "aaa"</span></p>

<p><span class="example-io"><b>输出：</b>"aaa"</span></p>

<p><strong>解释：</strong></p>

<p><code>"aa"</code>&nbsp;已经被包含在&nbsp;<code>"aaa"</code>&nbsp; 中，所以最短超级串是&nbsp;<code>"aaa"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="23" data-start="2"><code>1 &lt;= s1.length &lt;= 100</code></li>
	<li data-end="47" data-start="26"><code>1 &lt;= s2.length &lt;= 100</code></li>
	<li data-end="102" data-is-last-node="" data-start="50"><code>s1</code> 和&nbsp;<code>s2</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举重叠部分

> **思考**
>
> 最短超串要么是较长者（若已包含较短者），要么是一侧前缀与另一侧后缀的最大重叠拼接。 $|s_1|$、 $|s_2|$ 很小，枚举重叠长度即可。
>
> 先保证 $s_1$ 较短；若 $s_1$ 是 $s_2$ 的子串则返回 $s_2$。否则从大到小试 $s_1$ 的后缀是否为 $s_2$ 的前缀、前缀是否为 $s_2$ 的后缀，取能拼出的串；都失败则直接拼接。

我们可以通过枚举两个字符串的重叠部分，构造一个包含 `s1` 和 `s2` 的最短字符串。

我们希望构造一个最短的字符串，使得它同时包含 `s1` 和 `s2` 作为子串。由于子串要求是连续的，因此我们尝试让一个字符串的**后缀**和另一个字符串的**前缀**重叠，从而实现拼接时长度的压缩。

具体分为三种情况：

1. **包含关系**：如果 `s1` 是 `s2` 的子串，那么 `s2` 本身就满足条件，返回 `s2` 即可；反之亦然。
2. **s1 在前拼接 s2**：我们枚举 `s1` 的后缀是否是 `s2` 的前缀，找到最大重叠部分后拼接。
3. **s2 在前拼接 s1**：我们枚举 `s1` 的前缀是否是 `s2` 的后缀，找到最大重叠部分后拼接。
4. **无重叠**：若两者无任何前后缀重叠，直接返回 `s1 + s2`。

我们对这两种拼接方式都尝试一遍，取较短的那个（若长度相同可返回任意一个）。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{s1}$ 和 $\textit{s2}$ 的最大长度。

## Solution Explanation (English)

### Solution 1: Enumerate Overlapping Parts

> **Thinking**
>
> The shortest superstring is the longer string when it already contains the shorter one, or a concatenation that overlaps a prefix of one with a suffix of the other. The strings are short, so every overlap length can be tried.
>
> Assume $s_1$ is shorter. If it occurs inside $s_2$, return $s_2$. Otherwise test whether a suffix of $s_1$ is a prefix of $s_2$ or a prefix of $s_1$ is a suffix of $s_2$, and concatenate on the first hit; if none match, return $s_1+s_2$.

We can construct the shortest string containing both `s1` and `s2` as substrings by enumerating the overlapping parts of the two strings.

Our goal is to build the shortest string that contains both `s1` and `s2` as substrings. Since substrings must be contiguous, we try to overlap the **suffix** of one string with the **prefix** of the other, thereby reducing the total length when concatenating.

Specifically, there are several cases:

1. **Containment**: If `s1` is a substring of `s2`, then `s2` itself satisfies the condition, so just return `s2`; vice versa as well.
2. **s1 concatenated before s2**: Enumerate whether a suffix of `s1` matches a prefix of `s2`, and concatenate after finding the maximum overlap.
3. **s2 concatenated before s1**: Enumerate whether a prefix of `s1` matches a suffix of `s2`, and concatenate after finding the maximum overlap.
4. **No overlap**: If there is no overlap between the suffix/prefix of the two strings, simply return `s1 + s2`.

We try both concatenation orders and return the shorter one (if the lengths are equal, either is acceptable).

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the maximum length of $\textit{s1}$ and $\textit{s2}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s1, s2"]) --> A["若 len(s1) 大于 len(s2) 则交换"]
    A --> B{"s2 是否包含 s1?"}
    B -->|"是"| Z(["返回 s2"])
    B -->|"否"| C["从大到小枚举前后缀重叠长度"]
    C --> D{"找到匹配重叠?"}
    D -->|"是"| E(["返回重叠拼接后的较短串"])
    D -->|"否"| F(["返回直接拼接 s1 + s2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3571 Find the Shortest Superstring II.js](./3571%20Find%20the%20Shortest%20Superstring%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-shortest-superstring-ii/description/
 */

function shortestSuperstring(s1, s2) {
    const m = s1.length, n = s2.length;
    if (m > n) {
        return shortestSuperstring(s2, s1);
    }
    if (s2.includes(s1)) {
        return s2;
    }
    for(let i = 0; i < m; i++){
        if (s2.startsWith(s1.slice(i))) {
            return s1.slice(0, i) + s2;
        }
        if (s2.endsWith(s1.slice(0, m - i))) {
            return s2 + s1.slice(m - i);
        }
    }
    return s1 + s2;
}
```

### Go

> 源码：[3571 Find the Shortest Superstring II.go](./3571%20Find%20the%20Shortest%20Superstring%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-shortest-superstring-ii/description/

func shortestSuperstring(s1 string, s2 string) string {
	m, n := len(s1), len(s2)

	if m > n {
		return shortestSuperstring(s2, s1)
	}

	if strings.Contains(s2, s1) {
		return s2
	}

	for i := 0; i < m; i++ {
		if strings.HasPrefix(s2, s1[i:]) {
			return s1[:i] + s2
		}
		if strings.HasSuffix(s2, s1[:m-i]) {
			return s2 + s1[m-i:]
		}
	}

	return s1 + s2
}
```

### Rust

> 源码：[3571 Find the Shortest Superstring II.rs](./3571%20Find%20the%20Shortest%20Superstring%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-shortest-superstring-ii/description/

impl Solution {
    pub fn shortest_superstring(s1: String, s2: String) -> String {
        if s1.len() > s2.len() {
            return Self::shortest_superstring(s2, s1);
        }
        if s2.contains(&s1) {
            return s2;
        }
        let m = s1.len();
        for i in 0..m {
            if s2.starts_with(&s1[i..]) {
                return format!("{}{}", &s1[..i], s2);
            }
            if s2.ends_with(&s1[..m - i]) {
                return format!("{}{}", s2, &s1[m - i..]);
            }
        }
        format!("{}{}", s1, s2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3571](https://leetcode.cn/problems/find-the-shortest-superstring-ii/description/) · [LeetCode #3571](https://leetcode.com/problems/find-the-shortest-superstring-ii/description/)。
