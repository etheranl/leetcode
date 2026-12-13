# [1021. 删除最外层的括号 (Remove Outermost Parentheses)](https://leetcode.cn/problems/remove-outermost-parentheses/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-outermost-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-outermost-parentheses/description/) | 源码：[JavaScript](./1021%20Remove%20Outermost%20Parentheses.js) · [Go](./1021%20Remove%20Outermost%20Parentheses.go) · [Rust](./1021%20Remove%20Outermost%20Parentheses.rs)

## 题目描述

<p>有效括号字符串为空 <code>""</code>、<code>"(" + A + ")"</code> 或 <code>A + B</code> ，其中 <code>A</code> 和 <code>B</code> 都是有效的括号字符串，<code>+</code> 代表字符串的连接。</p>

<ul>
	<li>例如，<code>""</code>，<code>"()"</code>，<code>"(())()"</code> 和 <code>"(()(()))"</code> 都是有效的括号字符串。</li>
</ul>

<p>如果有效字符串 <code>s</code> 非空，且不存在将其拆分为 <code>s = A + B</code> 的方法，我们称其为<strong>原语（primitive）</strong>，其中 <code>A</code> 和 <code>B</code> 都是非空有效括号字符串。</p>

<p>给出一个非空有效字符串 <code>s</code>，考虑将其进行原语化分解，使得：<code>s = P_1 + P_2 + ... + P_k</code>，其中 <code>P_i</code> 是有效括号字符串原语。</p>

<p>对 <code>s</code> 进行原语化分解，删除分解中每个原语字符串的最外层括号，返回 <code>s</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "(()())(())"
<strong>输出：</strong>"()()()"
<strong>解释：
</strong>输入字符串为 "(()())(())"，原语化分解得到 "(()())" + "(())"，
删除每个部分中的最外层括号后得到 "()()" + "()" = "()()()"。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "(()())(())(()(()))"
<strong>输出：</strong>"()()()()(())"
<strong>解释：</strong>
输入字符串为 "(()())(())(()(()))"，原语化分解得到 "(()())" + "(())" + "(()(()))"，
删除每个部分中的最外层括号后得到 "()()" + "()" + "()(())" = "()()()()(())"。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "()()"
<strong>输出：</strong>""
<strong>解释：</strong>
输入字符串为 "()()"，原语化分解得到 "()" + "()"，
删除每个部分中的最外层括号后得到 "" + "" = ""。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'('</code> 或 <code>')'</code></li>
	<li><code>s</code> 是一个有效括号字符串</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 先按原语拆分再去掉每段最外层括号可以得到答案， $n$ 通常为 $10^5$ 量级时多次切分没有必要。原语的最外层左右括号恰好出现在深度从 $0$ 进入 $1$、以及从 $1$ 回到 $0$ 之时。
>
> 因此用一个深度计数器扫描：遇到左括号先加一，仅当深度大于 $1$ 时保留；遇到右括号先减一，仅当减完后仍为正时保留。
>
> 一次遍历即可拼出结果，额外空间除答案外为常数。

遍历字符串，遇到左括号 `'('` 计数器加一，此时计数器不为 $1$ 时，说明当前括号不是最外层括号，将其加入结果字符串。遇到右括号 `')'` 计数器减一，此时计数器不为 $0$ 时，说明当前括号不是最外层括号，将其加入结果字符串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Splitting into primitives and stripping each pair of outer parentheses is correct, but a second pass is unnecessary. Those outer parentheses are exactly the steps where the depth leaves $0$ and later returns to $0$.
>
> A depth counter therefore keeps a character only when it is not that outer pair: increment first on `'('` and keep it if the depth exceeds $1$; decrement first on `')'` and keep it if the depth stays positive.
>
> One scan builds the answer with constant extra space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有效括号串 s"]) --> A["初始化深度 depth = 0 与结果 res"]
    A --> B["遍历字符 c: 若为左括号则 depth++"]
    B --> C{"depth 不等于 1?"}
    C -->|"是"| D["非最外层括号, 追加 c 到 res"]
    C -->|"否"| E["跳过最外层括号"]
    D --> F["若 c 为右括号则 depth--"]
    E --> F
    F --> B
    B -->|"遍历结束"| Z(["返回 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1021 Remove Outermost Parentheses.js](./1021%20Remove%20Outermost%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-outermost-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function removeOuterParentheses(s) {
    let res = '';
    let depth = 0;
    for (const c of s){
        if (c === '(') {
            depth++;
        }
        if (depth !== 1) {
            res += c;
        }
        if (c === ')') {
            depth--;
        }
    }
    return res;
}
```

### Go

> 源码：[1021 Remove Outermost Parentheses.go](./1021%20Remove%20Outermost%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/remove-outermost-parentheses/description/

func removeOuterParentheses(s string) string {
	ans := []rune{}
	cnt := 0
	for _, c := range s {
		if c == '(' {
			cnt++
			if cnt > 1 {
				ans = append(ans, c)
			}
		} else {
			cnt--
			if cnt > 0 {
				ans = append(ans, c)
			}
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1021 Remove Outermost Parentheses.rs](./1021%20Remove%20Outermost%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-outermost-parentheses/description/

impl Solution {
    pub fn remove_outer_parentheses(s: String) -> String {
        let mut res = String::new();
        let mut depth = 0;
        for c in s.chars() {
            if c == '(' {
                depth += 1;
            }
            if depth != 1 {
                res.push(c);
            }
            if c == ')' {
                depth -= 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1021](https://leetcode.cn/problems/remove-outermost-parentheses/description/) · [LeetCode #1021](https://leetcode.com/problems/remove-outermost-parentheses/description/)。
