# [1023. 驼峰式匹配 (Camelcase Matching)](https://leetcode.cn/problems/camelcase-matching/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`双指针`、`字符串`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/camelcase-matching/description/) · [LeetCode 英文题面](https://leetcode.com/problems/camelcase-matching/description/) | 源码：[JavaScript](./1023%20Camelcase%20Matching.js) · [Go](./1023%20Camelcase%20Matching.go) · [Rust](./1023%20Camelcase%20Matching.rs)

## 题目描述

<p>给你一个字符串数组 <code>queries</code>，和一个表示模式的字符串&nbsp;<code>pattern</code>，请你返回一个布尔数组 <code>answer</code> 。只有在待查项&nbsp;<code>queries[i]</code> 与模式串&nbsp;<code>pattern</code> 匹配时，&nbsp;<code>answer[i]</code>&nbsp;才为 <code>true</code>，否则为 <code>false</code>。</p>

<p>如果可以将&nbsp;<strong>小写字母&nbsp;</strong>插入模式串&nbsp;<code>pattern</code>&nbsp;得到待查询项&nbsp;<code>queries[i]</code>，那么待查询项与给定模式串匹配。您可以在模式串中的任何位置插入字符，也可以选择不插入任何字符。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>queries = ["FooBar","FooBarTest","FootBall","FrameBuffer","ForceFeedBack"], pattern = "FB"
<strong>输出：</strong>[true,false,true,true,false]
<strong>示例：</strong>
"FooBar" 可以这样生成："F" + "oo" + "B" + "ar"。
"FootBall" 可以这样生成："F" + "oot" + "B" + "all".
"FrameBuffer" 可以这样生成："F" + "rame" + "B" + "uffer".</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>queries = ["FooBar","FooBarTest","FootBall","FrameBuffer","ForceFeedBack"], pattern = "FoBa"
<strong>输出：</strong>[true,false,true,false,false]
<strong>解释：</strong>
"FooBar" 可以这样生成："Fo" + "o" + "Ba" + "r".
"FootBall" 可以这样生成："Fo" + "ot" + "Ba" + "ll".
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>queries = ["FooBar","FooBarTest","FootBall","FrameBuffer","ForceFeedBack"], pattern = "FoBaT"
<strong>输出：</strong>[false,true,false,false,false]
<strong>解释： </strong>
"FooBarTest" 可以这样生成："Fo" + "o" + "Ba" + "r" + "T" + "est".
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length, queries.length &lt;= 100</code></li>
	<li><code>1 &lt;= queries[i].length &lt;= 100</code></li>
	<li><code>queries[i]</code> 和 <code>pattern</code> 由英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 对每个查询用正则或逐字符状态机匹配模式， $q$ 与串长均不超过 $100$，线性检查足够。匹配规则是：模式中的字符必须按序出现，查询里多出来的只能是小写插入。
>
> 双指针沿查询与模式前进：查询指针在失配且当前为小写时跳过插入；若用尽或遇上无法跳过的大写，则不匹配。模式耗尽后，查询残余也必须全是小写。
>
> 对每个查询调用该检查，得到布尔数组。

我们可以遍历 `queries` 中的每个字符串，判断其是否与 `pattern` 匹配，若匹配则将 `true` 加入答案数组，否则加入 `false`。

接下来，我们实现一个 $\textit{check}(s, t)$ 函数，用于判断字符串 $s$ 和 $t$ 是否匹配。

我们可以使用双指针 $i$ 和 $j$，分别指向两个字符串的首字符，然后遍历两个字符串。如果指针 $i$ 和 $j$ 指向的字符不同，并且 $s[i]$ 为小写字母，则指针 $i$ 循环向后移动一位。

如果指针 $i$ 已经到达字符串 $s$ 的末尾，或者指针 $i$ 和 $j$ 指向的字符不同，则返回 `false`。否则，指针 $i$ 和 $j$ 同时向后移动一位。当指针 $j$ 到达字符串 $t$ 的末尾时，我们需要判断字符串 $s$ 中剩余的字符是否都为小写字母，若是则返回 `true`，否则返回 `false`。

时间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别为数组 $\textit{queries}$ 的长度和字符串 $\textit{pattern}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Each query can be matched against the pattern in linear time; both the number of queries and the lengths are at most $100$. Extra letters in a query may only be lowercase insertions, and every pattern character must appear in order.
>
> Two pointers walk the query and the pattern. The query pointer skips lowercase mismatches; running off the end or hitting a conflicting letter fails. After the pattern is consumed, the query suffix must be all lowercase.
>
> The check is applied to every query.

We can traverse every string in `queries` and check whether it matches `pattern` or not. If it matches, we add `true` to the answer array, otherwise we add `false`.

Next, we implement a function $\textit{check}(s, t)$ to check whether the string $s$ matches the string $t$.

We can use two pointers $i$ and $j$ to traverse the two strings. If the characters pointed to by $i$ and $j$ are not the same and $s[i]$ is a lowercase letter, then we move the pointer $i$ to the next position.

If the pointer $i$ has reached the end of the string $s$ or the characters pointed to by $i$ and $j$ are not the same, we return `false`. Otherwise, we move both pointers $i$ and $j$ to the next position. When the pointer $j$ reaches the end of the string $t$, we need to check if the remaining characters in the string $s$ are all lowercase letters. If so, we return `true`, otherwise we return `false`.

The time complexity is $O(nm)$, where $n$ and $m$ are the length of the array $\textit{queries}$ and the string $\textit{pattern}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 queries 与 pattern"]) --> A["对每个查询串 s 调用双指针检查 check(s, pattern)"]
    A --> B["模式指针 j 遍历 pattern, 跳过 s 中不匹配的小写字母"]
    B --> C{"s 越界或遇不匹配字符?"}
    C -->|"是"| D["判定 false"]
    C -->|"否"| E{"pattern 走完后 s 剩余全为小写?"}
    E -->|"是"| F["判定 true"]
    E -->|"否"| D
    D --> Z(["汇总所有查询布尔结果"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1023 Camelcase Matching.js](./1023%20Camelcase%20Matching.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/camelcase-matching/description/
 */

/**
 * @param {string[]} queries
 * @param {string} pattern
 * @return {boolean[]}
 */
function camelMatch(queries, pattern) {
    const check = (s, t)=>{
        const m = s.length;
        const n = t.length;
        let i = 0;
        let j = 0;
        for(; j < n; ++i, ++j){
            while(i < m && s[i] !== t[j] && s[i].codePointAt(0) >= 97){
                ++i;
            }
            if (i === m || s[i] !== t[j]) {
                return false;
            }
        }
        while(i < m && s[i].codePointAt(0) >= 97){
            ++i;
        }
        return i == m;
    };
    const ans = [];
    for (const q of queries){
        ans.push(check(q, pattern));
    }
    return ans;
}
```

### Go

> 源码：[1023 Camelcase Matching.go](./1023%20Camelcase%20Matching.go)

```go
// @desc see:https://leetcode.com/problems/camelcase-matching/description/

func camelMatch(queries []string, pattern string) (ans []bool) {
	check := func(s, t string) bool {
		m, n := len(s), len(t)
		i, j := 0, 0
		for ; j < n; i, j = i+1, j+1 {
			for i < m && s[i] != t[j] && (s[i] >= 'a' && s[i] <= 'z') {
				i++
			}
			if i == m || s[i] != t[j] {
				return false
			}
		}
		for i < m && s[i] >= 'a' && s[i] <= 'z' {
			i++
		}
		return i == m
	}
	for _, q := range queries {
		ans = append(ans, check(q, pattern))
	}
	return
}
```

### Rust

> 源码：[1023 Camelcase Matching.rs](./1023%20Camelcase%20Matching.rs)

```rust
// @desc see:https://leetcode.com/problems/camelcase-matching/description/

impl Solution {
    fn check(query: &str, pattern: &str) -> bool {
        let mut iter = query.bytes();

        for p in pattern.bytes() {
            loop {
                if let Some(c) = iter.next() {
                    if c == p {
                        break;
                    }

                    if c.is_ascii_uppercase() {
                        return false;
                    }
                } else {
                    return false;
                }
            }
        }

        iter.all(|c| c.is_ascii_lowercase())
    }

    pub fn camel_match(queries: Vec<String>, pattern: String) -> Vec<bool> {
        queries.iter().map(|query| Self::check(query, &pattern)).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1023](https://leetcode.cn/problems/camelcase-matching/description/) · [LeetCode #1023](https://leetcode.com/problems/camelcase-matching/description/)。
