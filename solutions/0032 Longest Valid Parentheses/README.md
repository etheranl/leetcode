# [32. 最长有效括号 (Longest Valid Parentheses)](https://leetcode.cn/problems/longest-valid-parentheses/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`动态规划`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-valid-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-valid-parentheses/description/) | 源码：[JavaScript](./32%20Longest%20Valid%20Parentheses.js) · [Go](./32%20Longest%20Valid%20Parentheses.go) · [Rust](./32%20Longest%20Valid%20Parentheses.rs)

## 题目描述

<p>给你一个只包含 <code>'('</code> 和 <code>')'</code> 的字符串，找出最长有效（格式正确且连续）括号 <span data-keyword="substring">子串</span> 的长度。</p>

<p>左右括号匹配，即每个左括号都有对应的右括号将其闭合的字符串是格式正确的，比如&nbsp;<code>"(()())"</code>。</p>

<p>&nbsp;</p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "(()"
<strong>输出：</strong>2
<strong>解释：</strong>最长有效括号子串是 "()"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = ")()())"
<strong>输出：</strong>4
<strong>解释：</strong>最长有效括号子串是 "()()"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = ""
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s[i]</code> 为 <code>'('</code> 或 <code>')'</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 枚举每个子串再用栈判定是否有效，时间复杂度为 $O(n^2)$ 乃至 $O(n^3)$。 $n \le 3 \times 10^4$，无法通过。
>
> 大量子串互相重叠：以某一位置结尾的最长有效括号，可以由更短的有效段拼接得到。因此可以按结尾位置递推。
>
> 有效括号串只能以右括号结尾。若 $s[i-1]$ 与前一位配成一对，长度即为再往前那段加上 $2$；若前一位也是右括号，则先跨过已经配好的一段，再判断这段之前是否还能配上一个左括号。我们可以定义 $f[i]$ 为以 $s[i-1]$ 结尾的最长有效长度，按上述两种配对方式转移，答案取 $\max f[i]$。

我们定义 $f[i]$ 表示以 $s[i-1]$ 结尾的最长有效括号的长度，那么答案就是 $\max\limits_{i=1}^n f[i]$。

- 如果 $s[i-1]$ 是左括号，那么以 $s[i-1]$ 结尾的最长有效括号的长度一定为 $0$，因此 $f[i] = 0$。
- 如果 $s[i-1]$ 是右括号，有以下两种情况：
    - 如果 $s[i-2]$ 是左括号，那么以 $s[i-1]$ 结尾的最长有效括号的长度为 $f[i-2] + 2$。
    - 如果 $s[i-2]$ 是右括号，那么以 $s[i-1]$ 结尾的最长有效括号的长度为 $f[i-1] + 2$，但是还需要考虑 $s[i-f[i-1]-2]$ 是否是左括号，如果是左括号，那么以 $s[i-1]$ 结尾的最长有效括号的长度为 $f[i-1] + 2 + f[i-f[i-1]-2]$。

因此，我们可以得到状态转移方程：

$$
\begin{cases}
f[i] = 0, & \text{if } s[i-1] = '(',\\
f[i] = f[i-2] + 2, & \text{if } s[i-1] = ')' \text{ and } s[i-2] = '(',\\
f[i] = f[i-1] + 2 + f[i-f[i-1]-2], & \text{if } s[i-1] = ')' \text{ and } s[i-2] = ')' \text{ and } s[i-f[i-1]-2] = '(',\\
\end{cases}
$$

最后返回 $\max\limits_{i=1}^n f[i]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The first idea is to test every substring with a stack. Correct, but $n \le 3 \times 10^4$ makes $O(n^2)$ or $O(n^3)$ too slow.
>
> The bottleneck is overlap: the longest valid run ending at a position can be built from shorter valid runs.
>
> A valid substring can only end with `)`. If it pairs with the previous character, the length is that of the prefix before this pair plus $2$. If the previous character is also `)`, we skip the already-valid chunk ending there and check whether a `(` sits just before that chunk.
>
> So we let $f[i]$ be the longest valid length ending at $s[i-1]$, transfer on those two pairing cases, and take $\max f[i]$.

We define $f[i]$ to be the length of the longest valid parentheses that ends with $s[i-1]$, and the answer is $\max(f[i])$.

When $i \lt 2$, the length of the string is less than $2$, and there is no valid parentheses, so $f[i] = 0$.

When $i \ge 2$, we consider the length of the longest valid parentheses that ends with $s[i-1]$, that is, $f[i]$:

- If $s[i-1]$ is a left parenthesis, then the length of the longest valid parentheses that ends with $s[i-1]$ must be $0$, so $f[i] = 0$.
- If $s[i-1]$ is a right parenthesis, there are the following two cases:
    - If $s[i-2]$ is a left parenthesis, then the length of the longest valid parentheses that ends with $s[i-1]$ is $f[i-2] + 2$.
    - If $s[i-2]$ is a right parenthesis, then the length of the longest valid parentheses that ends with $s[i-1]$ is $f[i-1] + 2$, but we also need to consider whether $s[i-f[i-1]-2]$ is a left parenthesis. If it is a left parenthesis, then the length of the longest valid parentheses that ends with $s[i-1]$ is $f[i-1] + 2 + f[i-f[i-1]-2]$.

Therefore, we can get the state transition equation:

$$
\begin{cases}
f[i] = 0, & \text{if } s[i-1] = '(',\\
f[i] = f[i-2] + 2, & \text{if } s[i-1] = ')' \text{ and } s[i-2] = '(',\\
f[i] = f[i-1] + 2 + f[i-f[i-1]-2], & \text{if } s[i-1] = ')' \text{ and } s[i-2] = ')' \text{ and } s[i-f[i-1]-2] = '(',\\
\end{cases}
$$

Finally, we only need to return $\max(f)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s"]) --> A["初始化 dp 数组全为 0, best = 0"]
    A --> B["遍历下标 i 从 1 到 n - 1"]
    B --> C{"s[i] 为右括号 ')'?"}
    C -->|"否"| B
    C -->|"是"| D{"前一位 s[i-1] 为 '('?"}
    D -->|"是"| E["转移 dp[i] = dp[i-2] + 2"]
    D -->|"否"| F["跨过 dp[i-1] 若前位匹配 '(' 则累加长度"]
    E --> G["更新最大值 best = max(best, dp[i])"]
    F --> G
    G --> B
    B -->|"遍历结束"| Z(["返回最长有效长度 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[32 Longest Valid Parentheses.js](./32%20Longest%20Valid%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-valid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function (s) {
  const stack = [-1];
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
      continue;
    }
    stack.pop();
    if (!stack.length) stack.push(i);
    else best = Math.max(best, i - stack[stack.length - 1]);
  }
  return best;
};
```

### Go

> 源码：[32 Longest Valid Parentheses.go](./32%20Longest%20Valid%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/longest-valid-parentheses/description/

func longestValidParentheses(s string) int {
	n := len(s)
	f := make([]int, n+1)
	for i := 2; i <= n; i++ {
		if s[i-1] == ')' {
			if s[i-2] == '(' {
				f[i] = f[i-2] + 2
			} else if j := i - f[i-1] - 1; j > 0 && s[j-1] == '(' {
				f[i] = f[i-1] + 2 + f[j-1]
			}
		}
	}
	return slices.Max(f)
}
```

### Rust

> 源码：[32 Longest Valid Parentheses.rs](./32%20Longest%20Valid%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-valid-parentheses/description/

impl Solution {
    pub fn longest_valid_parentheses(s: String) -> i32 {
        let mut ans = 0;
        let mut f = vec![0; s.len() + 1];
        let chars = s.as_bytes();
        for i in 2..=s.len() {
            if chars[i - 1] == b')' {
                if chars[i - 2] == b'(' {
                    f[i] = f[i - 2] + 2;
                } else if (i as i32) - f[i - 1] - 1 > 0
                    && chars[i - (f[i - 1] as usize) - 2] == b'('
                {
                    f[i] = f[i - 1] + 2 + f[i - (f[i - 1] as usize) - 2];
                }
                ans = ans.max(f[i]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #32](https://leetcode.cn/problems/longest-valid-parentheses/description/) · [LeetCode #32](https://leetcode.com/problems/longest-valid-parentheses/description/)。
