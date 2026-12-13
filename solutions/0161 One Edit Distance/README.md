# [161. 相隔为 1 的编辑距离 (One Edit Distance) 🔒](https://leetcode.cn/problems/one-edit-distance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/one-edit-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/one-edit-distance/description/) | 源码：[JavaScript](./161%20One%20Edit%20Distance.js) · [Go](./161%20One%20Edit%20Distance.go) · [Rust](./161%20One%20Edit%20Distance.rs)

## 题目描述

<p>给定两个字符串 <code>s</code> 和&nbsp;<code>t</code> ，如果它们的编辑距离为 <code>1</code> ，则返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>字符串 <code>s</code> 和字符串 <code>t</code> 之间满足编辑距离等于 1 有三种可能的情形：</p>

<ul>
	<li>往 <code>s</code>&nbsp;中插入 <strong>恰好一个</strong> 字符得到 <code>t</code></li>
	<li>从 <code>s</code>&nbsp;中删除 <strong>恰好一个</strong> 字符得到 <code>t</code></li>
	<li>在 <code>s</code>&nbsp;中用 <strong>一个不同的字符</strong> 替换 <strong>恰好一个</strong> 字符得到 <code>t</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong><strong><em>s</em></strong> = "ab", <strong><em>t</em></strong> = "acb"
<strong>输出: </strong>true
<strong>解释: </strong>可以将 'c' 插入字符串 <strong><em>s</em></strong>&nbsp;来得到 <em><strong>t</strong></em>。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong><strong><em>s</em></strong> = "cab", <strong><em>t</em></strong> = "ad"
<strong>输出: </strong>false
<strong>解释: </strong>无法通过 1 步操作使 <em><strong>s</strong></em> 变为 <em><strong>t</strong></em>。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>0 &lt;= s.length, t.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;由小写字母，大写字母和数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> 判断能否用恰好一次插入、删除或替换把 $s$ 变成 $t$。长度差超过 $1$ 则不可能。 $n\le 10^4$。先保证 $s$ 不短于 $t$，扫到第一处不同：等长则比较后面是否相同（替换），不等长则比较 $s$ 删掉该字符后是否等于 $t$ 剩余（删除）。全部相同则只能是 $s$ 恰好比 $t$ 多一个字符。

记 $m$ 表示字符串 $s$ 的长度， $n$ 表示字符串 $t$ 的长度。我们可以假定 $m$ 恒大于等于 $n$。

若 $m-n \gt 1$，直接返回 false；

否则，遍历 $s$ 和 $t$，若遇到 $s[i]$ 不等于 $t[i]$：

- 若 $m \neq n$，比较 $s[i+1:]$ 与 $t[i:]$，相等返回 true，否则返回 false；
- 若 $m = n$，比较 $s[i:]$ 与 $t[i:]$，相等返回 true，否则返回 false。

遍历结束，说明遍历过的 $s$ 跟 $t$ 所有字符相等，此时需要满足 $m=n+1$。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Discuss Different Cases

> **Thinking**
>
> Exactly one insert, delete, or replace should turn $s$ into $t$. A length gap above $1$ is impossible. $n\le 10^4$. Assume $s$ is at least as long as $t$. At the first mismatch: equal lengths compare the suffixes (replace); unequal lengths compare $s$ without that character to the rest of $t$ (delete). If they match throughout, $s$ must be exactly one character longer.

Let $m$ represent the length of string $s$, and $n$ represent the length of string $t$. We can assume that $m$ is always greater than or equal to $n$.

If $m-n > 1$, return false directly;

Otherwise, iterate through $s$ and $t$, if $s[i]$ is not equal to $t[i]$:

- If $m \neq n$, compare $s[i+1:]$ with $t[i:]$, return true if they are equal, otherwise return false;
- If $m = n$, compare $s[i:]$ with $t[i:]$, return true if they are equal, otherwise return false.

If the iteration ends, it means that all the characters of $s$ and $t$ that have been iterated are equal, at this time it needs to satisfy $m=n+1$.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s, t"]) --> A["保证 s 长度 m ≥ n, 若 m - n 大于 1 返回 false"]
    A --> B["从下标 0 遍历至 n - 1 比较 s[i] 与 t[i]"]
    B --> C{"发现 s[i] ≠ t[i]?"}
    C -->|"是"| D{"m 是否等于 n?"}
    D -->|"是"| E(["比较 s[i+1..] 是否等于 t[i+1..]"])
    D -->|"否"| F(["比较 s[i+1..] 是否等于 t[i..]"])
    C -->|"否"| G(["全前缀匹配, 返回 m 等于 n + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[161 One Edit Distance.js](./161%20One%20Edit%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/one-edit-distance/description/
 */

function isOneEditDistance(s, t) {
    const [m, n] = [
        s.length,
        t.length
    ];
    if (m < n) {
        return isOneEditDistance(t, s);
    }
    if (m - n > 1) {
        return false;
    }
    for(let i = 0; i < n; ++i){
        if (s[i] !== t[i]) {
            return s.slice(i + 1) === t.slice(i + (m === n ? 1 : 0));
        }
    }
    return m === n + 1;
}
```

### Go

> 源码：[161 One Edit Distance.go](./161%20One%20Edit%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/one-edit-distance/description/

func isOneEditDistance(s string, t string) bool {
	m, n := len(s), len(t)
	if m < n {
		return isOneEditDistance(t, s)
	}
	if m-n > 1 {
		return false
	}
	for i := range t {
		if s[i] != t[i] {
			if m == n {
				return s[i+1:] == t[i+1:]
			}
			return s[i+1:] == t[i:]
		}
	}
	return m == n+1
}
```

### Rust

> 源码：[161 One Edit Distance.rs](./161%20One%20Edit%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/one-edit-distance/description/

impl Solution {
    pub fn is_one_edit_distance(s: String, t: String) -> bool {
        let (short, long): (Vec<char>, Vec<char>) = if s.len() < t.len() {
            (s.chars().collect(), t.chars().collect())
        } else {
            (t.chars().collect(), s.chars().collect())
        };
        let n = short.len();
        let m = long.len();
        if m - n > 1 {
            return false;
        }
        let mut i = 0;
        while i < n {
            if short[i] == long[i] {
                i += 1;
            } else {
                if n == m {
                    return short[i + 1..n] == long[i + 1..m];
                } else {
                    return short[i..n] == long[i + 1..m];
                }
            }
        }
        n != m
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #161](https://leetcode.cn/problems/one-edit-distance/description/) · [LeetCode #161](https://leetcode.com/problems/one-edit-distance/description/)。
