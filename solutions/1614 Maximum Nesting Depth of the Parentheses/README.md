# [1614. 括号的最大嵌套深度 (Maximum Nesting Depth of the Parentheses)](https://leetcode.cn/problems/maximum-nesting-depth-of-the-parentheses/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-nesting-depth-of-the-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/) | 源码：[JavaScript](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.js) · [Go](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.go) · [Rust](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.rs)

## 题目描述

<p>给定 <strong>有效括号字符串</strong> <code>s</code>，返回 <code>s</code> 的 <strong>嵌套深度</strong>。嵌套深度是嵌套括号的 <strong>最大</strong> 数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>s = "(1+(2*3)+((<strong>8</strong>)/4))+1"</p>

<p><strong>输出：</strong>3</p>

<p><strong>解释：</strong>数字 8 在嵌套的 3 层括号中。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>s = "(1)+((2))+(((<strong>3</strong>)))"</p>

<p><strong>输出：</strong>3</p>

<p><strong>解释：</strong>数字 3 在嵌套的 3 层括号中。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "()(())((()()))"</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由数字 <code>0-9</code> 和字符 <code>'+'</code>、<code>'-'</code>、<code>'*'</code>、<code>'/'</code>、<code>'('</code>、<code>')'</code> 组成</li>
	<li>题目数据保证括号字符串&nbsp;<code>s</code> 是 <strong>有效的括号字符串</strong></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 字符串保证合法且长度不超过 $100$，嵌套深度就是扫描过程中未匹配左括号的个数的最大值。
>
> 数字与四则运算符不影响深度，只需处理括号。
>
> 用变量 $d$ 遇 `(` 加一并更新答案，遇 `)` 减一，一遍扫描即可。

我们用一个变量 $d$ 记录当前的深度，初始时 $d = 0$。

遍历字符串 $s$，当遇到左括号时，深度 $d$ 加一，同时更新答案为当前深度 $d$ 和答案的最大值。当遇到右括号时，深度 $d$ 减一。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> The string is valid and at most length $100$. Nesting depth is the maximum number of unmatched opening parentheses during a scan.
>
> Digits and operators do not affect depth; only parentheses matter.
>
> A counter $d$ increases on `(`, updates the answer, and decreases on `)`. One pass suffices.

We use a variable $d$ to record the current depth, initially $d = 0$.

Traverse the string $s$. When encountering a left parenthesis, increment the depth $d$ by one and update the answer to be the maximum of the current depth $d$ and the answer. When encountering a right parenthesis, decrement the depth $d$ by one.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入合法括号串 s"]) --> A["初始化当前深度 d = 0, 最大深度 ans = 0"]
    A --> B["逐字符扫描 c"]
    B --> C{"c 为左括号或右括号?"}
    C -->|"左括号"| D["d 加 1 并用 d 更新 ans"]
    C -->|"右括号"| E["d 减 1"]
    D --> F{"还有字符?"}
    E --> F
    C -->|"其他字符"| F
    F -->|"是"| B
    F -->|"否"| Z(["返回最大深度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1614 Maximum Nesting Depth of the Parentheses.js](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function (s) {
    let ans = 0;
    let d = 0;
    for (const c of s) {
        if (c === '(') {
            ans = Math.max(ans, ++d);
        } else if (c === ')') {
            --d;
        }
    }
    return ans;
};
```

### Go

> 源码：[1614 Maximum Nesting Depth of the Parentheses.go](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/

func maxDepth(s string) (ans int) {
	d := 0
	for _, c := range s {
		if c == '(' {
			d++
			ans = max(ans, d)
		} else if c == ')' {
			d--
		}
	}
	return
}
```

### Rust

> 源码：[1614 Maximum Nesting Depth of the Parentheses.rs](./1614%20Maximum%20Nesting%20Depth%20of%20the%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/

impl Solution {
    pub fn max_depth(s: String) -> i32 {
        let mut ans = 0;
        let mut d = 0;
        for c in s.chars() {
            if c == '(' {
                d += 1;
                ans = ans.max(d);
            } else if c == ')' {
                d -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1614](https://leetcode.cn/problems/maximum-nesting-depth-of-the-parentheses/description/) · [LeetCode #1614](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/)。
