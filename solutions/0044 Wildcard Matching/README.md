# [44. 通配符匹配 (Wildcard Matching)](https://leetcode.cn/problems/wildcard-matching/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`递归`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/wildcard-matching/description/) · [LeetCode 英文题面](https://leetcode.com/problems/wildcard-matching/description/) | 源码：[JavaScript](./44%20Wildcard%20Matching.js) · [Go](./44%20Wildcard%20Matching.go) · [Rust](./44%20Wildcard%20Matching.rs)

## 题目描述

<div class="title__3Vvk">给你一个输入字符串 (<code>s</code>) 和一个字符模式 (<code>p</code>) ，请你实现一个支持 <code>'?'</code> 和 <code>'*'</code> 匹配规则的通配符匹配：</div>

<ul>
	<li class="title__3Vvk"><code>'?'</code> 可以匹配任何单个字符。</li>
	<li class="title__3Vvk"><code>'*'</code> 可以匹配任意字符序列（包括空字符序列）。</li>
</ul>

<div class="original__bRMd">
<div>
<p>判定匹配成功的充要条件是：字符模式必须能够 <strong>完全匹配</strong> 输入字符串（而不是部分匹配）。</p>
</div>
</div>
&nbsp;

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aa", p = "a"
<strong>输出：</strong>false
<strong>解释：</strong>"a" 无法匹配 "aa" 整个字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aa", p = "*"
<strong>输出：</strong>true
<strong>解释：</strong>'*' 可以匹配任意字符串。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "cb", p = "?a"
<strong>输出：</strong>false
<strong>解释：</strong>'?' 可以匹配 'c', 但第二个 'a' 无法匹配 'b'。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length, p.length &lt;= 2000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
	<li><code>p</code> 仅由小写英文字母、<code>'?'</code> 或 <code>'*'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 按字符递归匹配是自然的：普通字符与 `?` 一对一消耗，`*` 可以对应空串、一个字符或多个字符。若不记忆化，`*` 会在同一位置反复分叉。 $|s|, |p| \le 2000$，朴素递归容易超时。
>
> 同一对下标 $(i, j)$ 会被反复询问，而能否匹配只取决于「 $s$ 从 $i$ 起、 $p$ 从 $j$ 起」这一对后缀。子问题大量重叠。
>
> 因此用 $\textit{dfs}(i, j)$ 表示该后缀对是否匹配，并将结果记下。`*` 的三种走法（吞一个字符、同时推进、跳过 `*`）以及普通字符的一对一推进，都是这个状态上的转移。记忆化将搜索压成 $O(mn)$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示从字符串 $s$ 的第 $i$ 个字符开始和字符串 $p$ 的第 $j$ 个字符开始是否匹配。那么答案就是 $\textit{dfs}(0, 0)$。

函数 $\textit{dfs}(i, j)$ 的执行过程如下：

- 如果 $i \geq \textit{len}(s)$，那么只有当 $j \geq \textit{len}(p)$ 或者 $p[j] = '*'$ 且 $\textit{dfs}(i, j + 1)$ 为真时， $\textit{dfs}(i, j)$ 才为真。
- 如果 $j \geq \textit{len}(p)$，那么 $\textit{dfs}(i, j)$ 为假。
- 如果 $p[j] = '*'$，那么 $\textit{dfs}(i, j)$ 为真当且仅当 $\textit{dfs}(i + 1, j)$ 或 $\textit{dfs}(i + 1, j + 1)$ 或 $\textit{dfs}(i, j + 1)$ 中有一个为真。
- 否则 $\textit{dfs}(i, j)$ 为真当且仅当 $p[j] = '?'$ 或 $s[i] = p[j]$ 且 $\textit{dfs}(i + 1, j + 1)$ 为真。

为了避免重复计算，我们使用记忆化搜索的方法，将 $\textit{dfs}(i, j)$ 的结果存储在一个哈希表中。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是字符串 $s$ 和 $p$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The first idea is recurse character by character: literals and `?` match one, `*` eats empty or more. Correct, but without memo the `*` branches explode. $|s|, |p| \le 2000$ will time out.
>
> The bottleneck is asking the same suffix pair $(i, j)$ over and over. The state is only “does $s[i:]$ match $p[j:]$”; subproblems overlap heavily.
>
> Cache $\textit{dfs}(i, j)$. The three `*` moves (consume one, advance both, skip `*`) are transitions on that state. Memoization turns exponential search into $O(mn)$.

We design a function $\textit{dfs}(i, j)$, which represents whether the string $s$ starting from the $i$-th character matches the string $p$ starting from the $j$-th character. The answer is $\textit{dfs}(0, 0)$.

The execution process of the function $\textit{dfs}(i, j)$ is as follows:

- If $i \geq \textit{len}(s)$, then $\textit{dfs}(i, j)$ is true only when $j \geq \textit{len}(p)$ or $p[j] = '*'$ and $\textit{dfs}(i, j + 1)$ is true.
- If $j \geq \textit{len}(p)$, then $\textit{dfs}(i, j)$ is false.
- If $p[j] = '*'$, then $\textit{dfs}(i, j)$ is true if and only if $\textit{dfs}(i + 1, j)$ or $\textit{dfs}(i + 1, j + 1)$ or $\textit{dfs}(i, j + 1)$ is true.
- Otherwise, $\textit{dfs}(i, j)$ is true if and only if $p[j] = '?'$ or $s[i] = p[j]$ and $\textit{dfs}(i + 1, j + 1)$ is true.

To avoid repeated calculations, we use the method of memoization search and store the result of $\textit{dfs}(i, j)$ in a hash table.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of the strings $s$ and $p$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入文本 s 与模式 p"]) --> A["定义记忆化搜索 dfs(i, j)"]
    A --> B{"状态 (i, j) 已缓存或到达串尾?"}
    B -->|"是"| C["直接返回缓存结果或边界判定"]
    B -->|"否"| D{"p[j] 为 '*'?"}
    D -->|"是"| E["尝试匹配空串 dfs(i, j+1) 或吞字符 dfs(i+1, j)"]
    D -->|"否"| F["字符相等或为 '?' 时转移 dfs(i+1, j+1)"]
    E --> G["写入记忆化表并返回"]
    F --> G
```

## 代码实现 / Implementation

### JavaScript

> 源码：[44 Wildcard Matching.js](./44%20Wildcard%20Matching.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/wildcard-matching/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function (s, p) {
  let i = 0, j = 0, star = -1, mark = 0;
  while (i < s.length) {
    if (j < p.length && (p[j] === '?' || p[j] === s[i])) {
      i++;
      j++;
    } else if (j < p.length && p[j] === '*') {
      star = j++;
      mark = i;
    } else if (star !== -1) {
      j = star + 1;
      i = ++mark;
    } else return false;
  }
  while (j < p.length && p[j] === '*') j++;
  return j === p.length;
};
```

### Go

> 源码：[44 Wildcard Matching.go](./44%20Wildcard%20Matching.go)

```go
// @desc see:https://leetcode.com/problems/wildcard-matching/description/

func isMatch(s string, p string) bool {
	m, n := len(s), len(p)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	var dfs func(i, j int) bool
	dfs = func(i, j int) bool {
		if i >= m {
			return j >= n || p[j] == '*' && dfs(i, j+1)
		}
		if j >= n {
			return false
		}
		if f[i][j] != 0 {
			return f[i][j] == 1
		}
		f[i][j] = 2
		ok := false
		if p[j] == '*' {
			ok = dfs(i+1, j) || dfs(i+1, j+1) || dfs(i, j+1)
		} else {
			ok = (p[j] == '?' || s[i] == p[j]) && dfs(i+1, j+1)
		}
		if ok {
			f[i][j] = 1
		}
		return ok
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[44 Wildcard Matching.rs](./44%20Wildcard%20Matching.rs)

```rust
// @desc see:https://leetcode.com/problems/wildcard-matching/description/

impl Solution {
    fn is_segment_match(s: &[u8], p: &[u8]) -> bool {
        for (s_char, p_char) in s.iter().zip(p) {
            if s_char != p_char && *p_char != b'?' {
                return false;
            }
        }

        true
    }

    fn find_chunk<'a>(s: &'a [u8], p: &[u8]) -> Option<&'a [u8]> {
        if p.is_empty() {
            Some(s)
        } else {
            s.windows(p.len())
                .enumerate()
                .find_map(|(i, chunk)| Self::is_segment_match(chunk, p).then(|| &s[i + p.len()..]))
        }
    }

    pub fn is_match(s: String, p: String) -> bool {
        let mut patterns = p.as_bytes().split(|c| *c == b'*');
        let first_pattern = patterns.next().unwrap();

        if first_pattern.len() <= s.len() {
            let (first_str, s) = s.as_bytes().split_at(first_pattern.len());

            if Self::is_segment_match(first_str, first_pattern) {
                if let Some(last_pattern) = patterns.next_back() {
                    if let Some(rest_len) = s.len().checked_sub(last_pattern.len()) {
                        let (mut s, last_str) = s.split_at(rest_len);

                        if Self::is_segment_match(last_str, last_pattern) {
                            for pattern in patterns {
                                if let Some(new_rest_str) = Self::find_chunk(s, pattern) {
                                    s = new_rest_str;
                                } else {
                                    return false;
                                }
                            }

                            return true;
                        }
                    }
                } else {
                    return s.is_empty();
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #44](https://leetcode.cn/problems/wildcard-matching/description/) · [LeetCode #44](https://leetcode.com/problems/wildcard-matching/description/)。
