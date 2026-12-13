# [678. 有效的括号字符串 (Valid Parenthesis String)](https://leetcode.cn/problems/valid-parenthesis-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`动态规划`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-parenthesis-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-parenthesis-string/description/) | 源码：[JavaScript](./678%20Valid%20Parenthesis%20String.js) · [Go](./678%20Valid%20Parenthesis%20String.go) · [Rust](./678%20Valid%20Parenthesis%20String.rs)

## 题目描述

<p>给你一个只包含三种字符的字符串，支持的字符类型分别是 <code>'('</code>、<code>')'</code> 和 <code>'*'</code>。请你检验这个字符串是否为有效字符串，如果是 <strong>有效</strong> 字符串返回 <code>true</code> 。</p>

<p><strong>有效</strong> 字符串符合如下规则：</p>

<ul>
	<li>任何左括号 <code>'('</code>&nbsp;必须有相应的右括号 <code>')'</code>。</li>
	<li>任何右括号 <code>')'</code>&nbsp;必须有相应的左括号 <code>'('</code>&nbsp;。</li>
	<li>左括号 <code>'('</code> 必须在对应的右括号之前 <code>')'</code>。</li>
	<li><code>'*'</code>&nbsp;可以被视为单个右括号 <code>')'</code>&nbsp;，或单个左括号 <code>'('</code>&nbsp;，或一个空字符串 <code>""</code>。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "()"
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "(*)"
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "(*))"
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s[i]</code> 为 <code>'('</code>、<code>')'</code> 或 <code>'*'</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> `*` 可当左、右或空，判断整串是否合法。回溯三种选择在长度 $100$ 时偏慢。
>
> 区间 DP： $dp[i][j]$ 表示 $s[i..j]$ 是否合法。长度为 $1$ 仅 `*` 为真；更长则「两端能配对且内部合法」或在某处拆成两段合法串。

定义 $dp[i][j]$ 表示字符串 $s$ 中下标范围 $[i..j]$ 内的子串是否为有效括号字符串。答案为 $dp[0][n - 1]$。

子串长度为 $1$ 时，如果字符 $s[i]$ 为 `*`，则 $dp[i][i]$ 为 `true`，否则为 `false`。

子串长度大于 $1$ 时，如果满足下面任意一种情况，则 $dp[i][j]$ 为 `true`：

- 子串 $s[i..j]$ 的左边界为 `(` 或 `*`，且右边界为 `*` 或 `)`，且 $s[i+1..j-1]$ 为有效括号字符串；
- 子串 $s[i..j]$ 中的任意下标 $k$，如果 $s[i..k]$ 为有效括号字符串，且 $s[k+1..j]$ 为有效括号字符串，则 $s[i..j]$ 为有效括号字符串。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> `*` can be a left, right, or empty token. Backtracking three choices is heavy for length $100$.
>
> Interval DP: $dp[i][j]$ is whether $s[i..j]$ is valid. A single `*` is valid; a longer span is a matching pair around a valid inside, or a split into two valid pieces.

Let `dp[i][j]` be true if and only if the interval `s[i], s[i+1], ..., s[j]` can be made valid. Then `dp[i][j]` is true only if:

- `s[i]` is `'*'`, and the interval `s[i+1], s[i+2], ..., s[j]` can be made valid;
- or, `s[i]` can be made to be `'('`, and there is some `k` in `[i+1, j]` such that `s[k]` can be made to be `')'`, plus the two intervals cut by `s[k]` (`s[i+1: k] and s[k+1: j+1]`) can be made valid;

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含括号与 * 的字符串 s"]) --> A["初始化区间 DP 表：单个 * 的 dp[i][i] = true"]
    A --> B["按长度 L 从 2 到 n 枚举子串 s[i..j]"]
    B --> C{"两端可配对且内部 dp[i+1][j-1] 为真?"}
    C -->|"是"| D["置 dp[i][j] = true"]
    C -->|"否"| E["枚举分割点 k 检查 dp[i][k] 与 dp[k+1][j] 同真"]
    D --> F{"全部区间计算完毕?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 dp[0][n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[678 Valid Parenthesis String.js](./678%20Valid%20Parenthesis%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-parenthesis-string/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function (s) {
    let x = 0;
    for (const c of s) {
        if (c === '(' || c === '*') {
            ++x;
        } else if (x) {
            --x;
        } else {
            return false;
        }
    }
    x = 0;
    for (let i = s.length - 1; i >= 0; --i) {
        const c = s[i];
        if (c === ')' || c === '*') {
            ++x;
        } else if (x) {
            --x;
        } else {
            return false;
        }
    }
    return true;
};
```

### Go

> 源码：[678 Valid Parenthesis String.go](./678%20Valid%20Parenthesis%20String.go)

```go
// @desc see:https://leetcode.com/problems/valid-parenthesis-string/description/

func checkValidString(s string) bool {
	n := len(s)
	dp := make([][]bool, n)
	for i := range dp {
		dp[i] = make([]bool, n)
		dp[i][i] = s[i] == '*'
	}
	for i := n - 2; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			a, b := s[i], s[j]
			dp[i][j] = (a == '(' || a == '*') && (b == '*' || b == ')') && (i+1 == j || dp[i+1][j-1])
			for k := i; k < j && !dp[i][j]; k++ {
				dp[i][j] = dp[i][k] && dp[k+1][j]
			}
		}
	}
	return dp[0][n-1]
}
```

### Rust

> 源码：[678 Valid Parenthesis String.rs](./678%20Valid%20Parenthesis%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-parenthesis-string/description/

impl Solution {
    pub fn check_valid_string(s: String) -> bool {
        let mut min = 0_u32;
        let mut max = 0_u32;

        for c in s.bytes() {
            match c {
                b'(' => {
                    min += 1;
                    max += 1;
                }
                b')' => {
                    if max == 0 {
                        return false;
                    }

                    min = min.saturating_sub(1);
                    max -= 1;
                }
                _ => {
                    min = min.saturating_sub(1);
                    max += 1;
                }
            }
        }

        min == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #678](https://leetcode.cn/problems/valid-parenthesis-string/description/) · [LeetCode #678](https://leetcode.com/problems/valid-parenthesis-string/description/)。
